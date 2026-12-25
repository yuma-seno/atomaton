/** The GitHub side of `merge-queue.ts`. A read or write that fails throws, except where a port says otherwise. */
import { dispatchPrValidation, dispatchReturnedPullRequest } from "../../../adapters/actions/dispatch-targets.ts";
import { commentOn } from "../../../adapters/github/comments.ts";
import { gh } from "../../../adapters/github/gh.ts";
import { openPullsOf, queueRecordBody, readQueueThread } from "../../../adapters/github/merge-queue-thread.ts";
import { executeMerge } from "../../../adapters/github/merge-execution.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import { HOLD_TAG, withLLMContext } from "../../../adapters/github/tags.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { handOffAfterMerge } from "../../../adapters/post-merge.ts";
import { agentResolver } from "../../../adapters/runner/agent-definitions.ts";
import { acceptedAddressee, addresseeName } from "../../../domain/work/addressee.ts";
import { mentionPrefix } from "../../../domain/work/mention.ts";
import { endingIdentity } from "../../tools/lib/turn-identity.ts";
import type { QueuePorts } from "../merge-queue.ts";
import { resumeWaiters } from "../resume-waiting-issue.ts";
import { applyTurnLabels } from "./turn-labels.ts";

const OPENED_BY = /_Opened by \[?`([^`\n]+)`/;

export function githubQueuePorts(repo: string): QueuePorts {
  const handToPerson = (number: number, why: string): void => {
    const body = turnCommentBody({
      ended: "done",
      audience: "person",
      body: `${mentionPrefix(resolveNotify(repo, number))}Atomaton: this pull request left the merge queue (${why}). It is yours to take up.`,
    });
    if (!commentOn(repo, number, body)) throw new Error(`could not hand #${number} to a person`);
    applyTurnLabels("with-person", repo, String(number));
  };

  return {
    openPulls: (base) => {
      const pulls = openPullsOf(repo, base);
      if (pulls === undefined) throw new Error(`could not list the open pull requests of ${base}`);
      return pulls;
    },
    thread: (number) => readQueueThread(repo, number),
    record: (number, record, note) => {
      if (!commentOn(repo, number, queueRecordBody(record, withLLMContext("exclude", note)))) {
        throw new Error(`could not record the queue mark on #${number}`);
      }
    },
    vouched: () => undefined,
    carryProvenance: () => "not implemented",
    merge: (number, head) => {
      const execution = executeMerge({
        repo,
        number,
        actor: "agent",
        expectedHead: head,
        throwOnFailure: (message) => {
          throw new Error(message);
        },
      });
      if (execution.stage === "merged") return { kind: "merged" };
      if (execution.headMoved) return { kind: "moved" };
      if (execution.stage === "refused") return { kind: "refused", detail: execution.detail };
      const { standing } = execution;
      const signals = standing.readable && standing.mergeSignals?.read === true ? standing.mergeSignals.signals : undefined;
      return {
        kind: "not-ready",
        blockers: execution.queueBlockers ?? execution.readiness.blockers,
        validationInFlight: signals?.validationInFlight === true,
      };
    },
    afterMerge: async (number) => {
      await handOffAfterMerge({ repo, number, ending: endingIdentity(), onClosed: (issue) => resumeWaiters(repo, issue) });
    },
    mergeBase: (branch, base) => {
      const result = gh("api", `repos/${repo}/merges`, "--method", "POST", "-f", `base=${branch}`, "-f", `head=${base}`);
      // Only GitHub's refusal of the request is the branch's problem; an outage is not.
      if (result.code && !/HTTP 4\d\d/.test(result.stderr)) throw new Error(`POST /merges failed: ${result.stderr || result.stdout}`);
      if (result.code) return { kind: "refused" };
      if (result.stdout.trim() === "") return { kind: "unchanged" };
      const commit = JSON.parse(result.stdout) as { sha: string; parents: { sha: string }[] };
      return { kind: "merged", sha: commit.sha, parents: commit.parents.map((p) => p.sha) };
    },
    validate: (number, head, branch) => {
      // The hold is what makes `validationInFlight` true until CI registers.
      const hold = withLLMContext("exclude", `${HOLD_TAG.write({ head })}\nAtomaton: the base branch was merged in and CI is running.`);
      if (!commentOn(repo, number, hold)) throw new Error(`could not leave the validation hold on #${number}`);
      if (!dispatchPrValidation(repo, number, branch)) {
        handToPerson(number, "validation could not be started");
        throw new Error(`validation of #${number} was not dispatched`);
      }
    },
    startAuthor: (pull, why) => {
      const agent = acceptedAddressee(agentResolver()(OPENED_BY.exec(pull.body)?.[1] ?? ""));
      if (agent === undefined) return "no-author";
      return dispatchReturnedPullRequest(repo, pull.number, addresseeName(agent), why);
    },
    handToPerson,
  };
}
