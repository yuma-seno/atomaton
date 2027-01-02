/** The GitHub side of `merge-queue.ts`. A read or write that fails throws, except where a port says otherwise. */
import { dispatchPrValidation, dispatchReturnedPullRequest } from "../../../adapters/actions/dispatch-targets.ts";
import { commentFromView } from "../../../adapters/github/ops/comment.ts";
import { leftFrozen } from "../../../adapters/github/freeze-gate.ts";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import { mergeIntoBranchFromView } from "../../../adapters/github/node-writes.ts";
import { ghRead } from "../../../adapters/github/gh.ts";
import { openPullsOf, queueRecordBody, readQueueThread } from "../../../adapters/github/merge-queue-thread.ts";
import { executeMerge, readProvenance, writeProvenance } from "../../../adapters/github/merge-execution.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import { restandPullRequest } from "../../../adapters/github/pull-request.ts";
import { AUTO_MERGE_TAG, HOLD_TAG, withLLMContext } from "../../../adapters/github/tags.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { updateTokenFromEnv, type UpdateToken } from "../../../adapters/github/update-token.ts";
import { handOffAfterMerge } from "../../../adapters/post-merge.ts";
import { agentResolver } from "../../../adapters/runner/agent-definitions.ts";
import { autoMergeEligibility, provenanceCarries } from "../../../domain/delivery/auto-merge.ts";
import { acceptedAddressee, addresseeName } from "../../../domain/work/addressee.ts";
import { mentionPrefix } from "../../../domain/work/mention.ts";
import { openedByAgent } from "../../../domain/work/opened-by.ts";
import { endingIdentity } from "../../tools/lib/turn-identity.ts";
import type { QueuePorts } from "../merge-queue.ts";
import { resumeWaiters } from "../resume-waiting-issue.ts";
import { applyTurnLabels } from "./turn-labels.ts";
import { restandWear } from "../../../adapters/github/node-snapshot.ts";

/** GitHub's compare lists this many files at most, so a list this long may be cut short. */
const COMPARE_FILES_MAX = 300;

/** The paths `from...to` changed, both names of a rename; undefined when not read in full. */
function changedBetween(repo: string, from: string, to: string): string[] | undefined {
  const read = ghRead(
    "api",
    `repos/${repo}/compare/${from}...${to}`,
    "--jq",
    "{count: (.files | length), paths: [.files[] | .filename, .previous_filename // empty]}",
  );
  if (read.code) return undefined;
  try {
    const { count, paths } = JSON.parse(read.stdout) as { count: number; paths: string[] };
    return count < COMPARE_FILES_MAX ? paths : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The eligibility the machinery's own status gives `head`, or undefined when it gives none.
 * Throws on statuses that could not be read: taken for "none", a release would be merged as
 * an agent's and lose the status on the next base merge.
 */
function vouchedHead(repo: string, body: string, authoredByBot: boolean, head: string) {
  const markerKind = AUTO_MERGE_TAG.readProse(body);
  if (markerKind === undefined) return undefined;
  const statuses = readProvenance(repo, head);
  if (statuses === undefined) throw new Error(`could not read the statuses on ${head}`);
  const eligibility = autoMergeEligibility({ markerKind, authoredByBot, headSha: head, statuses });
  return eligibility.ok ? eligibility : undefined;
}

export function githubQueuePorts(repo: string): QueuePorts {
  const handToPerson = (view: Fresh<NodeRef>, why: string): void => {
    const number = Number(view.number);
    const body = turnCommentBody({
      ended: "done",
      audience: "person",
      body: `${mentionPrefix(resolveNotify(repo, number))}Atomaton: this pull request left the merge queue (${why}). It is yours to take up.`,
    });
    if (!commentFromView(view, body).ok) throw new Error(`could not hand #${number} to a person`);
    applyTurnLabels("with-person", restandWear(repo, number));
  };

  return {
    openPulls: (base) => {
      const pulls = openPullsOf(repo, base);
      if (pulls === undefined) throw new Error(`could not list the open pull requests of ${base}`);
      return pulls;
    },
    frozen: (number) => leftFrozen(repo, number, "walking the queue over"),
    thread: (number) => readQueueThread(repo, number),
    record: (view, record, note) => {
      if (!commentFromView(view, queueRecordBody(record, withLLMContext("exclude", note))).ok) {
        throw new Error(`could not record the queue mark on #${view.number}`);
      }
    },
    vouched: (pull) => vouchedHead(repo, pull.body, pull.authoredByBot, pull.head)?.kind,
    carryProvenance: (pull, kind, head) => {
      const why = provenanceCarries({
        kind,
        intoDefaultBranch: pull.intoDefaultBranch,
        own: changedBetween(repo, pull.base, head),
        ...(kind === "update" ? { broughtIn: changedBetween(repo, pull.head, head) } : {}),
      });
      if (why !== undefined) return why;
      return writeProvenance(repo, head, "Carried by the merge queue") ? undefined : "the auto-merge status could not be written";
    },
    merge: (number, head) => {
      const asked = restandPullRequest<{ body?: string }>(repo, number, "body");
      const { read } = asked;
      if (!read.known) throw new Error(`could not read #${number}: ${read.why}`);
      // Whether a bot opened it is `executeMerge`'s to ask again, off what it reads itself.
      const vouched = vouchedHead(repo, read.value.body ?? "", true, head);
      let token: UpdateToken | undefined;
      if (vouched?.token === "update") {
        token = updateTokenFromEnv() ?? undefined;
        if (token === undefined) {
          return { kind: "refused", view: asked, detail: "an update merges with `ATOMATON_UPDATE_TOKEN`, and this repository has not set it" };
        }
      }
      const execution = executeMerge({
        repo,
        number,
        actor: vouched === undefined ? "agent" : "machinery",
        ...(token === undefined ? {} : { token }),
        expectedHead: head,
        throwOnFailure: (message) => {
          throw new Error(message);
        },
      });
      const { view } = execution;
      if (execution.stage === "merged") return { kind: "merged", view };
      if (execution.headMoved) return { kind: "moved", view };
      if (execution.stage === "frozen") return { kind: "frozen", view };
      if (execution.stage === "refused") return { kind: "refused", view, detail: execution.detail };
      const { standing } = execution;
      const signals = standing.readable && standing.mergeSignals?.read === true ? standing.mergeSignals.signals : undefined;
      return {
        kind: "not-ready",
        view,
        blockers: execution.queueBlockers ?? execution.readiness.blockers,
        validationInFlight: signals?.validationInFlight === true,
      };
    },
    afterMerge: async (number) => {
      await handOffAfterMerge({ repo, number, ending: endingIdentity(), onClosed: (issue) => resumeWaiters(repo, issue) });
    },
    mergeBase: (view, branch, base) => {
      const result = mergeIntoBranchFromView(view, branch, base);
      // Only GitHub's refusal of the request is the branch's problem; an outage is not.
      if (result.code && !/HTTP 4\d\d/.test(result.stderr)) throw new Error(`POST /merges failed: ${result.stderr || result.stdout}`);
      if (result.code) return { kind: "refused" };
      if (result.stdout.trim() === "") return { kind: "unchanged" };
      const commit = JSON.parse(result.stdout) as { sha: string; parents: { sha: string }[] };
      return { kind: "merged", sha: commit.sha, parents: commit.parents.map((p) => p.sha) };
    },
    validate: (view, head, branch) => {
      const number = Number(view.number);
      // The hold is what makes `validationInFlight` true until CI registers.
      const hold = withLLMContext("exclude", `${HOLD_TAG.write({ head })}\nAtomaton: the base branch was merged in and CI is running.`);
      if (!commentFromView(view, hold).ok) throw new Error(`could not leave the validation hold on #${number}`);
      if (!dispatchPrValidation(repo, number, branch)) {
        handToPerson(view, "validation could not be started");
        throw new Error(`validation of #${number} was not dispatched`);
      }
    },
    startAuthor: (pull, why) => {
      const agent = acceptedAddressee(agentResolver()(openedByAgent(pull.body)));
      if (agent === undefined) return "no-author";
      return dispatchReturnedPullRequest(repo, pull.number, addresseeName(agent), why);
    },
    handToPerson,
  };
}
