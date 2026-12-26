p='entrypoints/machinery/guard-comment-during-run.ts'
s=open(p).read()

def cut(start, end, new):
    global s
    i=s.index(start); j=s.index(end)
    s=s[:i]+new+s[j:]

cut(" * guard-comment-during-run.ts", " * The notice is the only account", """ * guard-comment-during-run.ts — While the machinery holds the turn on this node, a new
 * human comment would sit unseen until the run finishes (or race a slash-command dispatch
 * against it). Instead: delete the comment immediately and notify its author via mention so
 * they know to wait and re-comment. The comment's text is read back BEFORE the delete and
 * folded into the notice inside a `<details>` block, so what somebody spent time writing
 * survives on the page -- tagged `atomaton:quotes`, so the machinery reads the notice as a
 * quotation rather than as its own speech.
 *
""")

cut(" * ## Why the thread rather than the label", " * Usage:", """ * ## The turn
 *
 * `standNode` answers whose turn it is (`domain/work/node-standing.ts`), judged on the
 * comments written before this one, so a command posted after it cannot take it down
 * (#206). The comment is removed when the turn is the machinery's and it is waiting for
 * something other than checks: a command given while only CI is awaited is taken up.
 * Labels are not read. A turn that cannot be read removes nothing and fails the step.
 *
""")

s=s.replace('''import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { commentWouldBeRemoved, type ThreadLock } from "../../adapters/github/thread.ts";
import type { ThreadHolder } from "../../domain/work/handover.ts";
import { lockAbandoned, runLivenessOn } from "../../adapters/github/node-lock.ts";
''','''import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { restand, type SnapshotOptions } from "../../adapters/github/node-snapshot.ts";
import type { Turn } from "../../domain/work/node-standing.ts";
''')

cut("/**\n * The turn a thread read answers", "/**\n * The notice's first sentence", '''function turnOn(repo: string, number: string | number, options: SnapshotOptions): Turn {
  const standing = restand(repo, Number(number), options);
  if (standing.kind === "unreadable") throw new Error(standing.why);
  return standing.turn;
}

/** The one rule: whether a person's comment arriving on this turn is taken down. */
function removes(turn: Turn): boolean {
  return turn.holder === "machine" && turn.on !== "checks";
}

/** The turn as it reads when the notice is written, or why that read failed. */
type AtPosting = { readonly known: true; readonly turn: Turn } | { readonly known: false; readonly why: string };

function heldNow(now: AtPosting): boolean {
  return now.known && removes(now.turn);
}

''')

s=s.replace(''' *   - the turn is held now: the reason is the hold, named as `#965` distinguishes its four
 *     waits. This is the only shape''',''' *   - the turn is held now: the reason is the wait it actually is. This is the only shape''')

cut("  return `${opts.mention}${what} ${holdReason", "/**\n * The second reason a comment can be taken away", '''  return `${opts.mention}${what} ${holdWait(opts.now.turn)} ${STOP_HINT}`;
}

/** The one way out a person has; `!stop` ends a run that is going or has been asked for. */
const STOP_HINT = "To take the turn back yourself, comment `!stop`.";

function holdWait(turn: Turn): string {
  return turn.holder === "machine" && turn.on === "start"
    ? "a run has been requested here and has not started yet. Please wait until it has finished, " +
        "then comment again."
    : "an agent is running here. Please wait for it to finish, then comment again.";
}

''')

cut("  // The second rule is `shapedThread`'s", "  const removed = arrived?.removed === true;", '''  // The second rule is the turn's, judged on the thread before this comment. Asked even
  // when the commands rule already decides, because a person about to split the comment in
  // two needs to know a run holds the turn as well.
  let arrived: Turn | undefined;
  try {
    arrived = turnOn(repo, values.number, { before: Number(values["comment-id"]) });
  } catch (e) {
    // "Could not tell" is not "nothing is running": the step fails, so the comment stays
    // and no agent is started. When the commands rule already removes the comment, the turn
    // does not have to be known.
    if (!several) {
      console.error(`Could not tell whose turn #${values.number} is: ${(e as Error).message}`);
      process.exit(1);
    }
    console.error(`Could not tell whose turn #${values.number} is (${(e as Error).message}); removing the comment for its commands`);
  }
''')

i=s.index("  const removed = arrived?.removed === true;")
j=s.index("  if (!removed && !several) {")
s=s[:i]+"  const removed = arrived !== undefined && removes(arrived);\n\n"+s[j:]

old=s[s.index("  // Everything above judged the thread as it stood"):s.index("  // Says which of the two actually happened.")]
new='''  // Everything above judged the thread as it stood when the comment ARRIVED. A run can
  // finish while the comment is being deleted, so the notice's present tense is read here,
  // over the whole thread but for the comment itself. A failed read is said as one.
  let now: AtPosting;
  try {
    now = { known: true, turn: turnOn(repo, values.number, { without: Number(values["comment-id"]) }) };
  } catch (e) {
    console.error(`Could not read the thread on #${values.number} again before writing the notice: ${e}`);
    now = { known: false, why: (e as Error).message };
  }

'''
s=s.replace(old,new)
open(p,'w').write(s)

p='adapters/github/node-snapshot.ts'
s=open(p).read()
s=s.replace('''  /** Judge only the comments written before this one. */
  readonly before?: number;
''','''  /** Judge only the comments written before this one. */
  readonly before?: number;
  /** Leave this comment out: one being taken down, which asks for nothing. */
  readonly without?: number;
''')
s=s.replace('''{ before }: SnapshotOptions): NodeSnapshot {''','''{ before, without }: SnapshotOptions): NodeSnapshot {''')
s=s.replace('''  const listed = before === undefined ? thread : thread.filter((comment) => comment.id < before);''','''  const listed = thread.filter((comment) => comment.id !== without && (before === undefined || comment.id < before));''')
open(p,'w').write(s)
