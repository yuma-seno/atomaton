#!/usr/bin/env bun
/**
 * notify-pr-rejected.ts — a pull request closed WITHOUT merging tells a person,
 * naming the agent that can resume the work.
 *
 * ## Why this exists as a job of its own
 *
 * `pull_request_target: closed` fires for a person's close as well as a
 * person's merge, and until #267 every job listening for it was gated on
 * `merged == true`: a close that merged nothing started nothing, and a rejected
 * pull request left its branch behind, its issue open, and nobody told. The
 * close is a person's decision, but whether it means "rejected" or "shipped
 * some other way" is not readable from the event.
 *
 * The judgement used to be returned to the origin agent as a re-invocation --
 * the machinery starting a run no call asked for, and one that raced the close
 * itself: the person closing and the agent waking read the same thread in
 * opposite directions. It is a mention now, naming the agent whose branch is
 * still there to resume, and the person decides. The machine closes nothing on
 * this path and starts nothing on it.
 *
 * ## Who is told
 *
 * The closer (`github.actor` of this run — a bot's close raises no cascade at
 * all, so the closer is always a person), with `resolveNotify` as the fallback
 * when the event carries no login. It is the person acting on this close, and
 * the same resolution every other notice uses when the actor is not the answer.
 *
 * The linked issue comes from `parse` -- which runs for BOTH outcomes of
 * `closed` now, and whose output the merge-side jobs share -- the origin agent
 * from the pull request body, and the issue's state from GitHub: the notice is
 * posted only when the issue is still open, because a closed issue is the
 * person saying it is finished. No origin agent tagged (a person's own pull
 * request) posts nothing too -- there is no agent to name for a pull request
 * no run of ours opened. `decideRejectionHandoff` holds that branch list.
 *
 * ## The turn the notice hands over (#1275)
 *
 * A notice that says "comment /<agent> to carry on" is giving the parent's turn to a
 * person, and the thread has to agree. A parent run that parked on work under it left
 * `waiting answers=<ask>`, and a park keeps its claim open (#208) — so the guard still
 * read a comment there as an interruption and removed the very command this notice
 * invited. The notice therefore ANSWERS the parked claim when there is one
 * (`parkedClaim`): its `ended=done` hands the turn over, and the person's next command
 * starts the next turn. It answers nothing on a thread that is not parked, or whose claim
 * names a run that is still going — an ending there would end somebody else's turn.
 * `rejectionCloseNotice` holds the body.
 *
 * ## Who can reach it
 *
 * The job's `if:` carries the second half of the gate, and it is the trust
 * boundary: the head branch living in this repository (`isOwnPullRequest`),
 * beside `merged == false`. A merge is the one outcome an outside contributor
 * cannot produce, so the merge-side jobs need no membership test; a close is
 * not -- a contributor can close their own pull request, and a maintainer
 * rejecting an outside contribution fires the same event with the same body.
 * Without the head-repository test, two forged tags in that body would write a
 * notice on a number the contributor chose. The rule is the one
 * `docs/concepts/security.md` states: an agent only starts when a repository
 * member triggered it -- and a notice that names one is written under the same
 * gate, so the fork's close writes nothing at all.
 *
 * The test is the HEAD REPOSITORY, not `author_association` — an agent's pull
 * request is authored by `github-actions[bot]`, association `NONE`, so an
 * association test would be false for every pull request the machinery opened
 * and the feature would never fire (the trap recorded on
 * `atomaton-sub-issue-closed.wac.ts`). The head repository holds both ways.
 *
 * ## What it does not write
 *
 * No `$GITHUB_OUTPUT`. The merge route reports `reinvoked=` so the aggregate
 * job can stand down; this route has no fallback to coordinate with. When the
 * notice does not go out the job FAILS (`exit 1`) instead — a silent close is
 * the defect #267 exists to remove, and a red job is the only way a close that
 * told nobody is visible at all.
 *
 * Env: PR_BODY, PR_NUMBER, ISSUE_NUMBER, OWNER, REPO, CLOSER
 */

import { commentFromView } from "../../adapters/github/ops/comment.ts";
import { ORIGIN_AGENT_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { claimLivenessOn } from "../../adapters/github/run-status.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import {
  decideRejectionHandoff,
  parkedClaim,
  rejectionNotice,
  type RejectionBranch,
} from "../../domain/work/handoff.ts";
import { resolvePrHeadBranch } from "./lib/pr-head-branch.ts";
import { restandThreadStanding } from "./lib/thread-standing.ts";
import { defineScript } from "./lib/script-ref.ts";
import { acceptedAddressee, type Addressee } from "../../domain/work/addressee.ts";
import { agentResolver } from "../../adapters/runner/agent-definitions.ts";

export const ref = defineScript(import.meta.url);

/** What the close notice is composed from. */
export interface RejectionCloseNotice {
  readonly notify: string;
  readonly prNumber: string | number;
  readonly agent: Addressee;
  readonly branch: RejectionBranch;
  /** The parked claim this notice answers, when the parent's thread has one (#1275). */
  readonly answers?: number;
}

/**
 * The close notice as it is posted, tags included.
 *
 * No ending when there is nothing to answer: the notice is then not a turn comment, and
 * an ending written over a thread that is not parked would end a turn that belongs to
 * somebody else — a run in flight, the machinery's own request, a chain's next agent.
 *
 * `llm-context=include` is what this notice has always been posted under — the origin
 * agent's next run reads it too — and `turnHeader` spells that as `audience: "model"`.
 */
export function rejectionCloseNotice(input: RejectionCloseNotice): string {
  const prose = rejectionNotice(input);
  return input.answers === undefined
    ? withLLMContext("include", prose)
    : [...turnHeader({ ended: "done", audience: "model", answers: input.answers }), prose].join("\n");
}

function main(): void {
  const body = process.env.PR_BODY ?? "";
  const prNumber = (process.env.PR_NUMBER ?? "").trim();
  const issueRaw = (process.env.ISSUE_NUMBER ?? "").trim();
  const repo = `${process.env.OWNER ?? ""}/${process.env.REPO ?? ""}`;
  const closer = (process.env.CLOSER ?? "").trim();

  const say = (message: string): void => console.error(message);

  // From `parse`, not read out of the body again: parse already read the tag
  // for the merge-side jobs, and a second reader of one tag is the shape this
  // repository keeps removing.
  const issueNumber = issueRaw === "" ? undefined : Number(issueRaw);
  // Read, not assumed (same as dispatch-post-merge.ts): an unread state is
  // treated as NOT closed, so the judgement is preferred over a silent
  // stand-down.
  const state = issueNumber === undefined ? undefined : readTargetState(issueNumber, repo);
  const issueAlreadyClosed = state?.known === true && state.state !== "open";
  // Resolved where the tag is read: the notice names an agent a person can ask for, so
  // a tag with no definition behind it is the same answer as no tag at all.
  const originAgent = acceptedAddressee(agentResolver()(ORIGIN_AGENT_TAG.readProse(body) ?? ""));

  const handoff = decideRejectionHandoff({
    parentIssue: issueNumber,
    parentAlreadyClosed: issueAlreadyClosed,
    originAgent,
  });

  switch (handoff.kind) {
    case "nothing":
      say(`PR #${prNumber} was closed without merging; nobody is told from here (${handoff.why}).`);
      return;
    case "notify-person": {
      // The closer acted on this thread, so they are the person the notice is
      // for. An event without a usable login falls back to the same resolution
      // every other notice takes.
      const notify = closer !== "" ? closer : resolveNotify(repo, handoff.parentIssue);
      // The branch is read HERE, where the sentence about it is written — not
      // assumed from the origin-agent tag (#1070). The refusal kinds map to what
      // was actually measured: `not-on-origin` is origin ANSWERING "not there",
      // so it is an absence and the notice says the branch is gone; every other
      // refusal measured nothing, and the notice says only that the resume path
      // is unconfirmed.
      const head = resolvePrHeadBranch(repo, Number(prNumber));
      const branch = head.refusal === null
        ? ({ read: "present", name: head.branch } as const)
        : head.refusal.kind === "not-on-origin"
        ? ({ read: "absent" } as const)
        : ({ read: "unreadable" } as const);
      // #1275: the notice hands the parent's turn to a person only when this comment
      // ANSWERS the claim the parent's park left open — otherwise the guard reads a
      // comment there as an interruption and takes down the command the notice invites.
      // Read at the act, like every other handover's judgment, and only on this branch:
      // the other outcomes conclude nothing on the parent. `nodeClosed: false` because
      // the issue's state was read above and decided open — this read is the thread's.
      const view = restandThreadStanding({ repo, number: handoff.parentIssue, nodeClosed: false });
      const { standing } = view;
      const claimRun =
        standing.readable && standing.openClaim !== undefined
          ? claimLivenessOn(repo, standing.openClaim.run).claim
          : undefined;
      const answers = parkedClaim(standing, claimRun);
      const notice = rejectionCloseNotice({
        notify,
        prNumber,
        agent: handoff.agent,
        branch,
        ...(answers === undefined ? {} : { answers }),
      });
      const posted = commentFromView(view, notice);
      if (!posted.ok) {
        say(`Could not post the close notice on #${handoff.parentIssue}: ${posted.stderr}`);
        process.exit(1);
      }
      say(`PR #${prNumber} was closed without merging; the close was told on #${handoff.parentIssue}.`);
      return;
    }
  }
}

if (import.meta.main) main();
