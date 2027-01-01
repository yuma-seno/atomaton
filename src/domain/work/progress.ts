/**
 * progress.ts — stopping a chain that is not getting anywhere, rather than one
 * that is merely long.
 *
 * # Why neither a count of runs nor a count of unchanged runs
 *
 * A count of runs cuts a large legitimate job and lets a small useless loop run. A count
 * of runs that pushed nothing cuts ordinary work too: a consultation or a rebuttal is a
 * hand-off to another agent that pushes nothing. So handing the node to another agent
 * counts as progress, and only two shapes of going round are stopped: an agent calling
 * itself, and two agents calling each other. A loop through three or more agents is not
 * caught.
 *
 * # Counted from the comments, not stored
 *
 * A counter kept in the session could not reach 1: every run posts a comment, so the
 * next run saw a new event and reset it. Each result comment carries what its run did,
 * and this walks backwards over them.
 *
 * # What ends the walk
 *
 * Anything that is not a result comment handing the node on without a commit: a person's
 * comment, a run that pushed, a run that named nobody, a park on child work, a comment
 * from the machinery that is not a record of a run being started. Under-firing is the
 * right direction: a missed loop costs some runs, and interrupting real work costs the
 * work. An issue and a pull request count separately, since their comments are on
 * different objects.
 */

/** The subset of a GitHub comment this decision reads: the tags are in the body. */
export interface ChainComment {
  body?: string;
}

/** A run that named an agent as its successor and pushed no commit. */
export interface Handoff {
  from: string;
  to: string;
}

/**
 * Hand-offs to the agent that just ran, in a row, that the chain allows. One is a
 * legitimate continuation; the run after the second is the one refused.
 */
export const SELF_HANDOFF_LIMIT = 2;

/**
 * Hand-offs back and forth between the same two agents, in a row, that the chain allows:
 * two round trips. The fourth is the one withheld, so asking, answering and deciding all
 * go through.
 */
export const PAIR_HANDOFF_LIMIT = 4;

/**
 * The hand-offs at the end of the thread, newest first.
 *
 * `comments` oldest first, as the API returns them. The readers are passed in so the tag
 * format stays in `adapters/github/tags.ts` and this stays a pure function of its inputs.
 * A comment `isSkipped` accepts neither counts nor ends the walk.
 */
export function trailingHandoffs(
  comments: readonly ChainComment[],
  handoffOf: (body: string, newer?: Handoff) => Handoff | undefined,
  isSkipped: (body: string) => boolean,
): Handoff[] {
  const handoffs: Handoff[] = [];
  for (let i = comments.length - 1; i >= 0; i--) {
    const body = comments[i]?.body ?? "";
    if (isSkipped(body)) continue;
    const handoff = handoffOf(body, handoffs.at(-1));
    if (!handoff) break;
    handoffs.push(handoff);
  }
  return handoffs;
}

export interface StopDecision {
  stop: boolean;
  /** The sentence a person reads, naming the limit that stopped it. */
  reason?: string;
}

/** How many of `handoffs`, from the newest, keep satisfying `holds`. */
function leading(handoffs: readonly Handoff[], holds: (handoff: Handoff, newer?: Handoff) => boolean): number {
  const end = handoffs.findIndex((handoff, i) => !holds(handoff, handoffs[i - 1]));
  return end === -1 ? handoffs.length : end;
}

/**
 * Whether the chain has to stop, and what to tell the person.
 *
 * One function rather than a condition in the workflow, because the message and the
 * decision have to agree. The escalation comment carries this sentence as `stop_reason`
 * instead of building one.
 */
export function stopReason(handoffs: readonly Handoff[]): StopDecision {
  const self = leading(handoffs, ({ from, to }) => from === to);
  if (self >= SELF_HANDOFF_LIMIT) {
    return {
      stop: true,
      reason:
        `The last ${self} agent runs each handed this node back to the same agent ` +
        `and pushed nothing, with no person's comment between them, so the next automatic handoff has been withheld. ` +
        `Calling the same agent again is unlikely to change what it concludes.`,
    };
  }
  const pair = leading(
    handoffs,
    ({ from, to }, newer) => from !== to && (!newer || (from === newer.to && to === newer.from)),
  );
  if (pair >= PAIR_HANDOFF_LIMIT) {
    const { from, to } = handoffs[0]!;
    return {
      stop: true,
      reason:
        `\`${to}\` and \`${from}\` handed this node back and forth ${pair} times in a row ` +
        `and pushed nothing, with no person's comment between them, so the next automatic handoff has been withheld. ` +
        `The two of them are unlikely to settle it on their own.`,
    };
  }
  return { stop: false };
}
