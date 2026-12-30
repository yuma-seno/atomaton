import re,sys
p='entrypoints/machinery/request-stop.ts'
s=open(p).read()
# StopNoticeExtra gone
a=s.index('/**\n * What the receipt says about the rest of a comment that began with `/stop`.')
b=s.index('/**\n * The command lines after the `/stop`, as the receipt names them.')
s=s[:a]+s[b:]
a=s.index('export function stopRequestedNotice(')
a=s.rfind('/**',0,a)
b=s.index('/**\n * The follow-up receipt naming what the stop released')
notice='''/**
 * The receipt on the typed issue: what was closed, what was not, and how to go on.
 *
 * `commands` are the other command lines the comment carried: nothing else reads them.
 */
export function stopRequestedNotice(commenter: string, facts: StopFacts, commands: readonly string[]): string {
  const list = (numbers: readonly number[]) => numbers.map((n) => `#${n}`).join(", ");
  const lines = [LLM_CONTEXT_TAG.write("exclude"), STOP_TAG.write("requested"), STOP_REQUEST_NOTICE];
  if (commands.length > 0) {
    const named = commands.map((line) => `\\`${line}\\``).join(", ");
    lines.push(
      "",
      `${commenter ? `${commenter}'s` : "The"} comment also carried ${named}, which was not acted on. Atomaton acts on ` +
        `one command per comment, so comment ${commands.length > 1 ? "each of them" : "it"} on its own` +
        // The advice is about the in-progress guard, which a run holds up: with no run
        // there is nothing to wait for, and with an unreadable thread nobody knows.
        `${facts.holding === "run" ? " once the run has reported" : ""}.`,
    );
  }
  lines.push(
    "",
    // The lag is real: a stop is taken at the agent's next turn, so it can finish a tool
    // call after the request. Without this line that reads as the command doing nothing.
    stopLagNotice(facts.holding),
  );
  if (facts.reached.length > 0) lines.push("", `The runs on ${list(facts.reached)} were also asked to stop.`);
  if (facts.closed.length > 0) {
    lines.push(
      "",
      `Closed under this issue, with every branch kept: ${list(facts.closed)}. This issue stays open.`,
      "",
      "`!resume` here lifts the stop on this issue only; it opens nothing. To go on with a closed sub-issue, " +
        "reopen it and comment a command on it, or tell the agent here to launch it again with `reopen_note`.",
    );
  }
  if (facts.unclosed.length > 0) {
    lines.push("", `Could not close ${list(facts.unclosed)}. Nothing starts there while the stop stands.`);
  }
  if (facts.unreached.length > 0) {
    lines.push(
      "",
      `The stop could not be written on ${list(facts.unreached)}, so nothing there was asked to stop or closed. ` +
        "Comment `!stop` here again.",
    );
  }
  if (facts.problems.length > 0) {
    lines.push("", "Not everything under this issue could be read, so something may still be open:", ...facts.problems.map((p) => `- ${p}`));
  }
  return lines.join("\\n");
}

'''
s=s[:a]+notice+s[b:]
# kept notice -> unconfirmed notice
a=s.index('/**\n * The correction for a stop whose comment could not be removed.')
b=s.index('/**\n * What a node\'s thread says the machinery is waiting on.')
s=s[:a]+'''/** Said when the stop mark did not read back: nothing was closed on the strength of it. */
export function stopUnconfirmedNotice(): string {
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    "The stop could not be confirmed on this thread, so nothing was closed. Comment `!stop` again.",
  ].join("\\n");
}

'''+s[b:]
a=s.index('function main(): void {')
b=s.index('if (import.meta.main) main();')
s=s[:a]+'''function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      commenter: { type: "string" },
    },
  });

  if (!values.number) {
    console.error("usage: request-stop.ts --number N --commenter LOGIN");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = String(values.number);
  const root = Number(number);
  const commenter = values.commenter ?? "";
  // Absent in a direct call, which names no other command.
  const commands = commandsAfterStop(process.env.ATOMATON_COMMENT_BODY ?? "");

  // Every run listing this stop needs, read at most once, and only when a node asks.
  let listing: LiveRunListing | undefined;
  const liveRuns = () => (listing ??= listLiveRuns(repo));

  // Read before this run writes anything on the node.
  const rootWaits = readWaits(repo, root, liveRuns);

  const result = stopAndClose(repo, root, {
    actor: commenter,
    receipt: (facts) => stopRequestedNotice(commenter, facts, commands),
    // A receipt that says what became of other commands is posted whoever reads it (#297).
    receiptOnlyRepeats: commands.length === 0,
    // Read at the write, not from the tree: the receipt's sentence about a run is about now (#1051).
    runHoldingRoot: () => runHoldingOn({ repo, number: root }),
    release: (node) => releaseNode(repo, node, readWaits(repo, node, liveRuns), liveRuns),
  });
  for (const problem of result.problems) console.error(`::warning::${problem}`);

  if (result.mark !== "posted") {
    console.error(`::error::the stop mark on #${root} did not land, so nothing was closed`);
    if (result.mark === "unverified") commentOn(repo, number, stopUnconfirmedNotice());
    process.exit(1);
  }

  let failed = !result.released;
  if (!releaseNode(repo, root, rootWaits, liveRuns)) failed = true;
  if (result.root === "failed" || result.root === "unverified") {
    console.error(`::error::the receipt on #${root} did not land`);
    failed = true;
  }
  if (result.unclosed.length > 0 || result.unreached.length > 0) failed = true;

  console.error(
    `Stop requested across #${root}: closed ${result.closed.map((n) => `#${n}`).join(", ") || "nothing"}`,
  );
  // A red step is the point: every write above that did not land has left the thread
  // saying less than the machine did.
  if (failed) process.exit(1);
}

'''+s[b:]
s=s.replace('import { commentOn, commentOnDetailed, deleteComment }','import { commentOn, commentOnDetailed }')
s=s.replace('ENDED_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, STOP_REQUEST_NOTICE','ENDED_TAG, LLM_CONTEXT_TAG, STOP_REQUEST_NOTICE')
s=s.replace('import { requestStopAcross } from "../../adapters/github/work-tree.ts";','import { stopAndClose, type StopFacts } from "./lib/stop-close.ts";')
s=s.replace('import { preservedCommentBlock } from "../../adapters/github/removed-comment.ts";\n','')
s=s.replace('  "comment-id": string | number;\n','')
open(p,'w').write(s)
p='entrypoints/machinery/lib/stop-close.ts'
s=open(p).read()
s=s.replace('import { commentOn } from','import { commentOn, commentOnVerified } from').replace('import { commentOnVerified } from "./posted-comment.ts";\n','')
open(p,'w').write(s)
