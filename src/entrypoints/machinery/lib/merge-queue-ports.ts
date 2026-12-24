/** The GitHub side of `merge-queue.ts`. A read or write that fails throws, except where a port says otherwise. */
import { dispatchPrValidation, dispatchReturnedPullRequest } from "../../../adapters/actions/dispatch-targets.ts";
import { commentOn } from "../../../adapters/github/comments.ts";
import { gh, ghRead, splitConcatenatedJson } from "../../../adapters/github/gh.ts";
import { executeMerge } from "../../../adapters/github/merge-execution.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import { HOLD_TAG, TOOK_TAG, withLLMContext } from "../../../adapters/github/tags.ts";
import { listComments, shapeComment } from "../../../adapters/github/thread.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { handOffAfterMerge } from "../../../adapters/post-merge.ts";
import { agentResolver } from "../../../adapters/runner/agent-definitions.ts";
import { acceptedAddressee, addresseeName } from "../../../domain/work/addressee.ts";
import { mentionPrefix } from "../../../domain/work/mention.ts";
import { endingIdentity } from "../../tools/lib/turn-identity.ts";
import { APPROVAL_CONTEXT, approvalOn } from "../../../domain/delivery/merge-queue.ts";
import type { OpenPull, QueuePorts } from "../merge-queue.ts";
import { applyTurnLabels } from "./turn-labels.ts";

interface WirePull {
  number: number;
  state: string;
  body: string | null;
  head: { sha: string; ref: string };
  base: { ref: string };
}

const shape = (p: WirePull): OpenPull => ({
  number: p.number,
  state: p.state,
  head: p.head.sha,
  branch: p.head.ref,
  base: p.base.ref,
  body: p.body ?? "",
});

function call(...args: string[]): string {
  const result = gh(...args);
  if (result.code) throw new Error(`gh ${args.slice(0, 2).join(" ")} failed: ${result.stderr || result.stdout}`);
  return result.stdout;
}

/** Every page of a list endpoint, or undefined when it could not be read. */
function list<T>(path: string): T[] | undefined {
  const read = ghRead("api", path, "--paginate");
  if (read.code) return undefined;
  try {
    const pages = splitConcatenatedJson(read.stdout).map((page) => (typeof page === "string" ? (JSON.parse(page) as unknown) : page));
    return pages.every(Array.isArray) ? (pages.flat() as T[]) : undefined;
  } catch {
    return undefined;
  }
}

const OPENED_BY = /_Opened by \[?`([^`\n]+)`/;

export function githubQueuePorts(repo: string, context: string): QueuePorts {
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
      const pulls = list<WirePull>(`repos/${repo}/pulls?state=open&base=${encodeURIComponent(base)}&per_page=100`);
      if (pulls === undefined) throw new Error(`could not list the open pull requests of ${base}`);
      return pulls.map(shape);
    },
    statuses: (sha) =>
      list<{ context: string; state: string; description: string | null; creator: { login?: string } | null }>(
        `repos/${repo}/commits/${sha}/statuses?per_page=100`,
      )?.map((s) => ({ context: s.context, state: s.state, description: s.description ?? "", creator: s.creator?.login })),
    // A claim is the only way an agent, or a person through an agent, takes the turn; a
    // person's own push makes a head that carries no approval.
    turnTakenAt: (number) => {
      const claimed = listComments(repo, number)
        .map(shapeComment)
        .filter((c) => !c.isHuman && !c.quoted && TOOK_TAG.readProse(c.body) !== undefined)
        .map((c) => Math.floor(Date.parse(c.at ?? "") / 1000));
      if (claimed.some(Number.isNaN)) throw new Error(`a claim on #${number} carries no time`);
      return claimed.length === 0 ? undefined : Math.max(...claimed);
    },
    writeStatus: (sha, description) => {
      call("api", `repos/${repo}/statuses/${sha}`, "--method", "POST", "-f", "state=success", "-f", `context=${context}`, "-f", `description=${description}`);
    },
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
      if (execution.stage === "refused") throw new Error(execution.detail);
      const { standing } = execution;
      const signals = standing.readable && standing.mergeSignals?.read === true ? standing.mergeSignals.signals : undefined;
      return {
        kind: "not-ready",
        blockers: execution.readiness.blockers,
        validationInFlight: signals?.validationInFlight === true,
      };
    },
    afterMerge: async (number) => {
      await handOffAfterMerge({ repo, number, ending: endingIdentity() });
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

/**
 * Whether the queue holds `head`: an approval on it that still counts. False when that
 * cannot be read, so the caller carries on as it would without a queue.
 */
export function queueHolds(repo: string, number: number, base: string, head: string): boolean {
  const ports = githubQueuePorts(repo, APPROVAL_CONTEXT);
  try {
    const statuses = ports.statuses(head);
    if (statuses === undefined) return false;
    // The thread is only read for a head that carries an approval at all.
    if (approvalOn(statuses, { base, turnTakenAt: undefined }) === undefined) return false;
    return approvalOn(statuses, { base, turnTakenAt: ports.turnTakenAt(number) }) !== undefined;
  } catch (error) {
    console.error(`could not read the approval of #${number}: ${(error as Error).message}`);
    return false;
  }
}
