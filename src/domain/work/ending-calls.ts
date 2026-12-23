/**
 * ending-calls.ts — what a run's closing message calls, and whether that is allowed.
 *
 * # The rule
 *
 * People and agents are the same kind of thing here: whoever a run hands the work
 * to holds the ball next, and exactly one of them does. A closing message therefore
 * ends by calling **at most one** thing —
 *
 *   - one agent, as a line holding nothing but `/name`;
 *   - one person, as a single `@login` mention of somebody who can act;
 *   - or nobody at all, in which case the machinery tells the person this work
 *     belongs to.
 *
 * Two calls is not "a hand-off plus a notification": it is two people who both
 * believe they were asked, and work that happens twice or not at all. The prompt
 * states the rule; this is the part that can see whether it was kept.
 *
 * # Why a count of invocations and not a reading of intent
 *
 * A directive line and an `@login` in prose are exactly the two ways a run can make
 * something happen to another participant, and both are already read by the
 * machinery for other purposes (`entrypoints/machinery/lib/directive.ts` dispatches on the first,
 * `post-result-comment.ts` notifies on the second). Counting what those two readers
 * recognise keeps the check honest: a line that neither would act on is not a call,
 * and telling an agent it made a call that dispatched nothing would be a lie.
 *
 * # Why a call no reader can read is a defect too
 *
 * A closing message can write a line that LOOKS like a call and is not one: the
 * request on the call's own line (`/engineer issue #63 を実装してください`), the resume
 * form (`/engineer recover`), or a name no roster holds (`/enginer`). No reader acts
 * on any of them — `extract-directive.ts` starts only a name alone on its line — so
 * such a message has the shape of a hand-off and starts nobody. palm #63 is the case:
 * one closing message carried `/engineer <the request>` beside a bare `/atomaton`,
 * only the second line was read, and the second turn broke the rule the same way, so
 * the run ended with no dispatch AND no mention. Nothing was called and nothing looked
 * miscalled, which is the one ending no other check catches.
 *
 * Counting it as a defect is wrong whenever the line was prose that happened to
 * resemble a call, and that costs one re-ask. Missing it costs the turn: nobody holds
 * the ball. One re-ask against a dropped turn is not a close call, and the asymmetry
 * is why this is a defect rather than a warning. The alternative — dispatching on
 * `/name <request>` — was considered and rejected: it would put a fourth reading on a
 * syntax `domain/work/comment-command.ts` defines once, and `lineForms` strips a
 * leading bullet, so a report line like "`` - `/engineer` の PR が… ``" would start a run
 * from a sentence that was never a request.
 *
 * # Why the machinery's mention is what catches it
 *
 * The result comment stays silent only when something else holds the turn, and every
 * one of those says WHO holds it by name:
 *
 *   - `chainContinues` names the run a tool call already started;
 *   - `next` names the agent this message addressed;
 *   - `awaiting-checks` names a validation the run already armed;
 *   - `parked` names the children running under this node.
 *
 * A call no reader could start is the one ending that names nobody and is named by
 * nobody, so it falls through every one of them — and the mention, which is the
 * machinery's own single call, is what has to catch it. `check-ending.ts` hands this
 * answer to the runner; the run is asked once to write the message again; an ending
 * still unreadable after that is posted with nothing it named started or notified,
 * under the machinery's mention.
 *
 * Pure: the caller supplies what counts as a callable agent and a callable person.
 */
import { addresseeName, addresseeOf, type Addressee, type AddresseeResolver } from "./addressee.ts";
import { AGENT_NAME_PATTERN } from "./agent-name.ts";
import { callOnLine } from "./comment-command.ts";
import { mentionsIn } from "./mention.ts";

/**
 * A call glued to the end of a sentence: `…volume./atomaton`.
 *
 * The runner can join the text before a tool call to the closing message with no
 * newline, so the call stops being a line of its own (#2052). Nothing is dispatched
 * from it; it is only sent back to be written again.
 *
 * Only the ASCII `.` can be part of a path, so only it is restricted, to keep `./name`
 * and `../name` paths. A quote or backtick before it is let through when it closes
 * something (`` `main`./name ``), not when it opens a path (`` `./name ``).
 */
const GLUED_CALL = new RegExp(
  `(?:(?:[^\\s./\\\\(\\[{"'\`=:]|[^\\s(\\[{=:]["'\`])\\.|[。!?！？])/(${AGENT_NAME_PATTERN})$`,
);

/** An ASCII URL, ending before whatever closes a link, a quote or a code span around it. */
const URL_IN_PROSE = /https?:\/\/(?:(?![)>"`])[!-~])+/g;

export interface EndingCalls {
  /** Agents called, in the order they were named, without repeats. */
  agents: Addressee[];
  /** People called, by the login as written, without repeats. */
  humans: string[];
  /**
   * Call-shaped lines no reader will start, as they were written, without repeats.
   *
   * A name alone that the roster holds is the only line `extract-directive.ts`
   * dispatches on, so everything else call-shaped lands here: instructions after the
   * name, the resume form, and a name the roster does not hold. So does a line ending
   * in a glued call, unless a later line makes the call properly.
   */
  unreadable: string[];
}

export interface CallableSet {
  /** The roster, which is what makes a line dispatch: a name it does not hold calls nobody. */
  resolveAgent: AddresseeResolver;
  /** Logins that are somebody this run may call: a participant, or the work's owner. */
  humans: Iterable<string>;
}

/**
 * Everything the closing message calls, in prose order, agent lines first.
 *
 * Agent lines are read the way `entrypoints/machinery/lib/directive.ts` reads them — the same
 * `lineForms` tolerance for a markdown-backticked `/name`, and the same roster — so a
 * count here and a dispatch there cannot disagree about what a line is. The roster is
 * injected as the resolver rather than as a yes/no question, so the agent this counts
 * is the destination the reader would start, not a name that resembles it.
 *
 * A line that is call-shaped but resolves to nobody goes to `unreadable` rather than
 * being dropped: a name the roster does not hold dispatches nothing, and a run that
 * wrote one believes it handed the work on.
 */
export function endingCalls(output: string, callable: CallableSet): EndingCalls {
  const agents: Addressee[] = [];
  const unreadable: string[] = [];
  const unreadableOnce = (line: string) => {
    const written = line.trim();
    if (written !== "" && !unreadable.includes(written)) unreadable.push(written);
  };

  const glued: string[] = [];

  for (const rawLine of output.split("\n")) {
    const line = callOnLine(rawLine);
    if (line === undefined) {
      // URLs are blanked first: a path inside one is not a call.
      const name = GLUED_CALL.exec(rawLine.trim().replace(URL_IN_PROSE, "URL"))?.[1];
      if (name && addresseeOf(callable.resolveAgent(name))) glued.push(rawLine);
      continue;
    }
    if (line.kind === "unreadable") {
      unreadableOnce(rawLine);
      continue;
    }
    const agent = addresseeOf(callable.resolveAgent(line.name));
    if (!agent) {
      unreadableOnce(rawLine);
      continue;
    }
    // A call that reads makes an earlier glued one stale: the run did hand over.
    glued.length = 0;
    if (!agents.some((seen) => addresseeName(seen) === addresseeName(agent))) agents.push(agent);
  }

  glued.forEach(unreadableOnce);

  return { agents, humans: calledHumans(output, callable.humans), unreadable };
}

/**
 * The people the text calls, by login, without repeats.
 *
 * A mention is a call only when its login is one of `humans`. An unknown `@name` is
 * not a call: `domain/work/mention.ts` escapes it before the comment is posted, so
 * nobody is reached by it, and counting it would reject a message that reaches no one
 * twice.
 *
 * Exported for the result comment, which asks the same question of the text it is
 * about to post — it has already read the participants on its own token, and it must
 * not decide "was this a call" a second, differently-spelled way.
 */
export function calledHumans(text: string, humans: Iterable<string>): string[] {
  const allowed = new Set([...humans].map((login) => login.trim().toLowerCase()).filter(Boolean));
  const called: string[] = [];
  for (const login of mentionsIn(text)) {
    if (!allowed.has(login.toLowerCase())) continue;
    if (called.some((seen) => seen.toLowerCase() === login.toLowerCase())) continue;
    called.push(login);
  }
  return called;
}

/** How many things this message calls. */
export function callCount(calls: EndingCalls): number {
  return calls.agents.length + calls.humans.length;
}

/** The calls, as the reader would write them: `` `/engineer`, `@alice` ``. */
function namedCalls(calls: EndingCalls): string {
  return [
    ...calls.agents.map((agent) => `\`/${addresseeName(agent)}\``),
    ...calls.humans.map((login) => `\`@${login}\``),
  ].join(", ");
}

/**
 * The words for a closing message the machinery will not act on, wherever it says so.
 *
 * One fact in two shapes: more than one call, or a call-shaped line no reader would
 * start. The flag (`--ending-invalid`), the warnings that announce it, and the comment
 * that carries it all name the same thing; a second wording for one flag is how a log
 * line and the comment it produced end up describing different runs.
 */
export const NOT_ONE_CALL = "calls more than one thing, or has a call-shaped line no reader would start";

/**
 * How a closing message came to be refused, in the words the warning prints. The same
 * refusal arrives by three roads, and the reader of the comment cannot tell them apart
 * from the text alone.
 */
export const ENDING_ROUTES = {
  "no-time": "no time was left to ask for it again",
  "asked-again-still-invalid": "it was asked for again and the second message still broke the rule",
  "asked-again-failed": "it was asked for again and the second attempt died or wrote nothing, so the first message stands",
} as const;
export type EndingRoute = keyof typeof ENDING_ROUTES;

/** The call-shaped lines, as written, and the one sentence that fixes them. */
function unreadableProblem(lines: readonly string[]): string {
  const quoted = lines.map((line) => `"${line}"`).join(", ");
  const what = lines.length === 1 ? "a call-shaped line" : `${lines.length} call-shaped lines`;
  return (
    `has ${what} no reader would start: ${quoted}. ` +
    "A call is the name alone on its line, with the request on the line after it"
  );
}

/**
 * The sentence naming what is wrong with the message, or `undefined` when it is fine.
 *
 * Written for the agent as much as for the log: it is what the run is handed when it
 * is asked to write the message again, and naming the calls it did make is the only
 * way it can see which of them to keep.
 *
 * The unreadable lines are quoted exactly as they were written, because the agent has
 * to find them in its own text to fix them.
 */
export function endingCallProblem(calls: EndingCalls): string | undefined {
  const problems: string[] = [];
  const count = callCount(calls);
  if (count > 1) problems.push(`calls ${count} things: ${namedCalls(calls)}`);
  if (calls.unreadable.length > 0) problems.push(unreadableProblem(calls.unreadable));
  return problems.length === 0 ? undefined : problems.join(". It also ");
}

/**
 * The message handed back to a run whose closing message broke the rule.
 *
 * A user turn rather than an error: the run is being asked to write the same message
 * again, with the reason. It is injected into the saved session — see
 * `inject-ending-rejection.ts` — so the model reads its own rejected text first and
 * then this, which is why it can say "write it again, whole" and mean it.
 *
 * The last paragraph says what happens if it breaks the rule again, because that is
 * not a threat but a fact: the fallback posts the text with the calls left as marks,
 * and the machinery makes the one call it can still make. A run that knows
 * this can choose the person to notify by simply naming nobody.
 */
export function rejectionMessage(problem: string): string {
  return `Your closing message was not posted, and nothing it named was started or notified.

Your closing message ${problem}. A closing message calls at most one thing. Every call in the text counts, wherever it stands: a \`@login\` inside a sentence, a line inside a quotation or a code block, and a bullet such as "- \`/name\` ..." are all read, so write a name you do not mean to call without the \`@\` or the leading slash.

- one agent, as a line holding nothing but \`/name\`, taken from the colleagues named in your instructions, with the request on the lines after it;
- or one person, as a single \`@login\` mention of somebody who is a collaborator or has taken part in this thread;
- or nobody, in which case the machinery tells the person this work belongs to.

Write the closing message again, whole: it is the comment that will be posted. End it by calling one thing, or none. If it still does not make one clear call, the comment is posted with its calls left as text, none of them made, and the machinery notifies the person itself.`;
}
