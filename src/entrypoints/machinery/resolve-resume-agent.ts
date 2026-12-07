#!/usr/bin/env bun
/**
 * resolve-resume-agent.ts — Decide which agent `/resume` means.
 *
 * `/resume` is `/<agent>` with the name filled in from what actually ran here, so a
 * person who wants to continue does not have to remember whether it was the engineer
 * or the reviewer. That is the only thing it does differently, which is why it takes
 * no instruction: `/<agent>` already resumes the same session AND carries one.
 *
 * The name is read from the thread rather than stored anywhere, the same choice
 * `dispatch-chain.ts` makes about handoffs. Every result comment already carries
 * `AGENT_TAG` -- `post-result-comment.ts` writes it so a later run can recognise its
 * own past output -- so the most recent one is the answer, and there is nothing extra
 * to keep in sync.
 *
 * Writes `agent` to $GITHUB_OUTPUT, empty when there is nothing to resume -- and when the
 * thread could not be read, which the log and a `::warning::` tell apart.
 *
 * Usage:
 *   resolve-resume-agent.ts --number N
 */
import { parseArgs } from "node:util";
import { commentOn } from "../../adapters/github/comments.ts";
import { withLLMContext } from "../../adapters/github/tags.ts";
import { mostRecentAgent, mostRecentAgentOn } from "../../adapters/github/agent-on-issue.ts";
import { commentBodies } from "../../adapters/github/thread.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface ResolveResumeAgentArgs {
  number: string | number;
}

export const ref = defineScript<ResolveResumeAgentArgs>(import.meta.url);

// `mostRecentAgent` and `mostRecentAgentOn` were defined here and are now in
// `adapters/github/agent-on-issue.ts`. The aggregation gate needed the same
// question answered -- "who was working on this node" -- and `adapters/` may not
// import from `entrypoints/`, so the reader moved into `adapters/`, where the
// gate and this script can both reach it. Re-exported
// because this module's own tests and `resume-subtree.ts` import them from here.
export { mostRecentAgent, mostRecentAgentOn };

/**
 * What `/resume` should continue, or that the thread could not be read at all.
 *
 * `mostRecentAgent`'s `""` is "nobody ran here", and the `catch` below used to answer the
 * same `""` for a read that never happened. This script POSTS the first answer on the
 * issue, so a thread nobody read was reported as a confirmed "no previous run" (#1047).
 * The shape is `work-tree.ts`'s `LastEnding`: a union rather than a value with a flag
 * beside it, so a caller cannot reach the answer without saying whether there was one to
 * read, and a failure carries the same `could not read the thread on #N` wording that
 * one grep finds in both.
 */
type ResumeTarget =
  | { readonly readable: true; readonly agent: string }
  | { readonly readable: false; readonly problem: string };

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { number: { type: "string" } } });
  if (!values.number) {
    console.error("usage: resolve-resume-agent.ts --number N");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  // The same read `/resume`'s sibling callers make, through `commentBodies` — the
  // pages past the first are split there, so a long thread names its agent instead of
  // throwing. This caller's policy differs from `mostRecentAgentOn`'s on purpose: it
  // logs the failure AND says so on the issue below, rather than answering "" silently.
  // That is why it reads the failure as itself instead of through `mostRecentAgentOn`,
  // which folds both into "nobody to start" for callers that must not fail a dispatch.
  const target = resumeTarget(repo, values.number);

  if (!target.readable) {
    // Not the comment below: "found no previous run" is a fact about the thread, and a
    // read that failed is not a fact about the thread. The warning is the visible half —
    // `!resume` produces no run either way, and a person seeing nothing happen needs to
    // know which of the two it was.
    console.error(
      `::warning::${target.problem}; whether there is a run here to continue is unknown, so nothing was resumed.`,
    );
  } else if (!target.agent) {
    // Said on the issue, not only in the log. `!resume` produces no run when it
    // resolves to nothing, and a command that silently does nothing is
    // indistinguishable from a broken workflow.
    commentOn(
      repo,
      values.number,
      withLLMContext("exclude", "Atomaton: `!resume` found no previous run on this issue to continue. Use `/<agent>` to start one."),
    );
  }

  writeStepOutput({ agent: target.readable ? target.agent : "" });
  if (!target.readable) console.error("Nothing to resume: the thread could not be read");
  else console.error(target.agent ? `Resuming ${target.agent}` : "Nothing to resume");
}

/** The read, with a failure kept as a failure rather than folded into `""`. */
function resumeTarget(repo: string, number: string): ResumeTarget {
  try {
    return { readable: true, agent: mostRecentAgent(commentBodies(repo, number)) };
  } catch (error) {
    const reason = error instanceof Error ? error.message : error;
    return { readable: false, problem: `could not read the thread on #${number}: ${reason}` };
  }
}

if (import.meta.main) main();
