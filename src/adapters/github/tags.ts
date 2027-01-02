/**
 * tags.ts — canonical encode/decode for every `<!-- atomaton:xxx=... -->`
 * HTML-comment marker Atomaton embeds in issue/PR bodies and comments to carry
 * state across otherwise-stateless GitHub Actions workflow runs.
 *
 * This is the ONE place each tag's
 * wire format is defined; every reader/writer imports from here instead of
 * re-deriving its own regex.
 */
import { AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import type { QueueRecord } from "../../domain/delivery/merge-queue.ts";
import type { WrappedUpHandover } from "../../domain/work/handover.ts";
import type { DispatchedRequest } from "../../domain/work/thread.ts";
import type { LaunchGateDoneFields, LaunchGateRecordFields } from "../../domain/work/launch-gate.ts";
import { LOGIN_PATTERN } from "../../domain/work/mention.ts";
import { fenceSegments } from "../../shared/fence.ts";

/**
 * The prefix every tag carries, written once.
 *
 * It was written twice -- once in the regex and once in the renderer -- and the
 * two agreed, so a rename that moved every literal `atoma:<key>` in the codebase
 * left both of these behind: `atoma:${key}` has a `$` after the colon, not a
 * letter, so a pattern written for the literals could not see them. The readers
 * then expected one prefix and the writer produced the other.
 */
const TAG_PREFIX = `atomaton:`;

export interface AtomatonTag<T> {
  /**
   * The tag's name with the prefix but no value or wrapper, e.g. `atomaton:dispatch`.
   *
   * A workflow `if:` that only asks whether a comment carries the tag cannot call
   * `has` — it is a GitHub expression, not TypeScript — so it writes
   * `contains(body, 'atomaton:dispatch')` by hand. That literal is the one place a
   * rename of the key would not follow, so the workflow builds it from here.
   */
  readonly marker: string;
  /** Render this tag's HTML-comment form, ready to prepend/embed in a body or comment. */
  write(value: T): string;
  /**
   * Extract this tag's value from anywhere in `text`, or undefined if absent.
   *
   * Raw: it sees a tag inside a fenced code block as readily as one in prose. Right
   * for text this machinery assembled itself — a string `write` just built, a test
   * fixture — and wrong for anything GitHub handed over, where the fence makes the
   * tag a sample rather than a record. Those go through `readProse`.
   */
  read(text: string): T | undefined;
  /**
   * Extract this tag's value from a GitHub body or comment, or undefined if absent.
   *
   * The ONE way a tag is read out of text GitHub wrote back: through `proseOnly`
   * first, so a tag inside a fenced code block is not read. The machinery writes
   * tags in prose — every `write` call site prepends one to a body or comment — so
   * nothing it wrote is lost, and a person quoting the format in a fence (this
   * issue tracker does it constantly) is not taken for the machinery speaking (#304).
   */
  readProse(text: string): T | undefined;
  /** True if `text` contains this tag at all, regardless of its value. */
  has(text: string): boolean;
  /** True if a GitHub body or comment carries this tag at all, outside fenced code. See `readProse`. */
  hasProse(text: string): boolean;
  /**
   * What to put in a GitHub search to find bodies carrying this tag with this value.
   *
   * The tag's own text without the comment wrapper, because GitHub's search does not
   * match `<!-- ... -->` — measured: a tree walk searching for `write()`'s output found
   * none of its children, on a repository where every one of them carried the tag.
   *
   * Never the predicate. GitHub tokenizes, so a search for `atomaton:parent-issue=5`
   * also returns the pull requests of #50; every hit is confirmed with `read`
   * afterwards.
   */
  search(value: T): string;
}

/**
 * The wire form of every tag defined below, collected as each one is made.
 *
 * `withoutTags` reads this rather than a second list, so a tag added later is
 * stripped from the moment it exists. A list written by hand would be the same
 * fact in two places, and the half that falls behind is the half that leaks.
 */
const EVERY_TAG_PATTERN: string[] = [];

function makeTag<T>(key: string, valuePattern: string, parse: (raw: string) => T, render: (value: T) => string): AtomatonTag<T> {
  const pattern = `<!--\\s*${TAG_PREFIX}${key}=(?:${valuePattern})\\s*-->`;
  EVERY_TAG_PATTERN.push(pattern);
  const re = new RegExp(`<!--\\s*${TAG_PREFIX}${key}=(${valuePattern})\\s*-->`);
  const read = (text: string): T | undefined => {
    const m = re.exec(text);
    return m ? parse(m[1]!) : undefined;
  };
  return {
    marker: `${TAG_PREFIX}${key}`,
    write: (value) => `<!-- ${TAG_PREFIX}${key}=${render(value)} -->`,
    read,
    readProse: (text) => read(proseOnly(text)),
    has: (text) => re.test(text),
    hasProse: (text) => re.test(proseOnly(text)),
    search: (value) => `${TAG_PREFIX}${key}=${render(value)}`,
  };
}

/** Numeric-valued tag, e.g. `atomaton:foo=42`. */
function numericTag(key: string): AtomatonTag<number> {
  return makeTag(key, "\\d+", Number, String);
}

/** String-valued tag, e.g. `atomaton:foo=bar-baz`. */
function stringTag(key: string, valuePattern: string): AtomatonTag<string> {
  return makeTag(key, valuePattern, (raw) => raw, (value) => value);
}

/**
 * A tag whose value is several named fields on one line, e.g.
 * `atomaton:ended=done answers=12 run=34`.
 *
 * The wire form is still one comment line and still registered in
 * `EVERY_TAG_PATTERN`, so `withoutTags` strips it like any other tag; what the
 * compound maker adds is that the fields are parsed and rendered as one record,
 * because the turn-identity tags (#285) carry an ask id and a run id TOGETHER —
 * a reader that got them from two tags could not tell which run a lone ask
 * belonged to, which is the ambiguity this identity exists to end.
 *
 * `parse` receives the full match so it can re-read the value string field by
 * field; returning `undefined` makes the comment unreadable, which for these tags
 * is the honest answer — an ending whose ask and run are not both on it is not an
 * ending this machinery can reason about.
 */
function makeCompoundTag<T>(
  key: string,
  valuePattern: string,
  parse: (match: RegExpExecArray) => T | undefined,
  render: (value: T) => string,
  searchValue: (value: T) => string,
): AtomatonTag<T> {
  const pattern = `<!--\\s*${TAG_PREFIX}${key}=(?:${valuePattern})\\s*-->`;
  EVERY_TAG_PATTERN.push(pattern);
  // The whole value is NOT captured — the value pattern's own groups are the fields,
  // and a wrapping capture would shift every one of them by one. `parse` reads the
  // field groups straight off the match.
  const re = new RegExp(`<!--\\s*${TAG_PREFIX}${key}=(?:${valuePattern})\\s*-->`);
  const read = (text: string): T | undefined => {
    const m = re.exec(text);
    return m ? parse(m) : undefined;
  };
  return {
    marker: `${TAG_PREFIX}${key}`,
    write: (value) => `<!-- ${TAG_PREFIX}${key}=${render(value)} -->`,
    read,
    readProse: (text) => read(proseOnly(text)),
    has: (text) => re.test(text),
    hasProse: (text) => re.test(proseOnly(text)),
    search: searchValue,
  };
}

/**
 * A human asked the run on this issue/PR to stop.
 *
 * Written by `request-stop.ts` on the comment it posts, and polled for by the running
 * job itself -- which is the whole reason it is a comment and not a label or a file.
 * Nothing outside a job can reach into that job's filesystem, so the signal has to be
 * somewhere both sides can see, and a comment is also the record of who asked and
 * when.
 *
 * The reader must ignore requests older than its own run. A stop from last week is
 * not a stop of this run, and a job that read one would refuse to start work.
 */
export const STOP_TAG = stringTag("stop", "requested");

/**
 * On a comment the machinery writes when it accepts a person's request: when that person
 * made it, in epoch milliseconds. It is what lifts a `!stop` (`domain/work/tree-hold.ts`).
 */
export const PERSON_ASKED_TAG = numericTag("person-asked");

/** Beside `STOP_TAG` on a descendant: the node the stop was typed on. */
export const STOP_FROM_TAG = numericTag("stop-from");

/** Beside `STOP_TAG` when a merge asked the run to stop: it ends the run and holds nothing. */
export const STOP_BY_MERGE_TAG = stringTag("stop-by", "merged");

/** A freeze, and its lifting, accepted on this node. */
export const FREEZE_TAG = stringTag("freeze", "requested");
export const UNFREEZE_TAG = stringTag("unfreeze", "requested");

/**
 * A run on this node was stopped, or had its start taken back, by the freeze whose comment
 * id this carries; `agent` is who `!unfreeze` starts again. Not a `STOP_TAG`: a stop would
 * end the freeze and outlive it.
 */
export const FREEZE_STOP_TAG = makeCompoundTag<{ freeze: number; agent: string }>(
  "freeze-stop",
  String.raw`(\d+) agent=([A-Za-z0-9_-]+)`,
  (match) => {
    const freeze = match[1];
    const agent = match[2];
    return freeze === undefined || agent === undefined ? undefined : { freeze: Number(freeze), agent };
  },
  ({ freeze, agent }) => `${freeze} agent=${agent}`,
  () => "atomaton:freeze-stop",
);

/**
 * The `/<agent>` comment with this id was typed during a freeze, so it is no request: the
 * one the thread held before it still stands (`requestOf`).
 */
export const FROZEN_COMMAND_TAG = numericTag("frozen-command");

/**
 * The kind of merge the machinery's own job declares on the pull request it opens. A claim,
 * not proof: whether it is merged is `autoMergeEligibility`'s. A tag so that it is read
 * outside fences like every other, and a release script quoted in a body is not a marker.
 */
export const AUTO_MERGE_TAG = stringTag("auto-merge", "[A-Za-z0-9_-]+");

/**
 * How a run ended, written on its own result comment — with what the run was
 * answering and which run wrote it (#285).
 *
 * Asked by `/resume` over a work tree: "which nodes under this one were stopped?" is
 * a question about the thread, and without this it could only be guessed from the
 * presence of a session — which almost every node that ever ran has. The thread
 * already carries `AGENT_TAG` for the same kind of question (`resolve-resume-agent.ts`
 * reads it to name the agent), so the ending goes beside it rather than into a store
 * that would have to be kept in sync.
 *
 * `stopped` is a person's stop or a closed issue's; `limit` is a spent iteration or
 * time budget; `done` is every ordinary ending. Only the first is resumed
 * automatically, because only it was interrupted rather than finished.
 *
 * `handoff` is the one ending that leaves the node with an agent rather than giving
 * it back, and it is what `domain/work/thread.ts` reads to answer "is a comment
 * arriving mid-turn". It is a fourth value rather than a second tag because it is the
 * same fact -- how this turn ended -- and a reader that wants only the three older
 * answers still gets them: `/resume` looks for `stopped` and nothing else.
 *
 * `waiting` is the same fact for the OTHER way a run leaves work behind: not the next
 * agent on this node (`handoff`), but a child started under it (`launch_sub_agent`,
 * `create_pr`). The run ends inside that call, so no result comment of the usual kind
 * follows -- this is how that ending reaches the thread. `thread.ts` reads it to keep
 * the node off the `asked` that started the run, which the aggregation gate would
 * otherwise read as a request nobody had taken up.
 *
 * `refused` is the ending a REFUSED dispatch writes (#194): a run ended `handoff`,
 * promising a successor, and the dispatch of that successor did not happen. The
 * promise is the only thing keeping the thread's newest word "a hand-off" -- the state
 * every reader after that treats as "a run is working or coming" -- so the refusal
 * writes the ending itself and gives the node back. Written by the dispatch step of
 * the run that made the promise, never by the run's own report: the report said
 * "handed off" and was true when it was written.
 *
 * ## `answers` and `run`
 *
 * The ending is an ANSWER: `answers` names the ask comment id it answers, and `run`
 * names the run that wrote it. Both are comparisons' inputs, not prose — the run
 * watch asks "does an ending with MY run id exist", and the thread fold asks "does
 * an ending answering THIS claim's ask exist", and neither can be answered from a
 * verb alone. `answers=0` means the run was answering no comment — the body of a
 * new issue is the ask there, and the body is not a comment — and matches no real
 * comment id, which is the honest encoding of "answered nothing".
 *
 * An ending without both fields does not parse, and a comment that does not parse as
 * an ending is not an ending: the machinery reads its own wire format strictly, so a
 * partially-written ending is silence rather than a half-truth.
 */
export const ENDED_TAG = makeCompoundTag<{
  verb: string;
  answers: number;
  run: number;
  /** Who the request this ending makes is addressed to. Absent on endings written before `to=` existed. */
  to?: "agent" | "person";
  /** The head sha of a `when=checks@<sha>` condition: the request is for after that commit's checks. `unread` when the head could not be read. */
  checksSha?: string;
}>(
  "ended",
  String.raw`(stopped|limit|done|handoff|launched|waiting|refused) answers=(\d+) run=(\d+)(?: to=(agent|person|subtree))?(?: when=checks@([0-9a-f]{7,64}|unread))?`,
  (match) => {
    const verb = match[1];
    const answers = match[2];
    const run = match[3];
    if (verb === undefined || answers === undefined || run === undefined) return undefined;
    // `subtree`, and the verb `waiting`, are read off old threads only: nothing writes them.
    const to = match[4] === "subtree" ? undefined : (match[4] as "agent" | "person" | undefined);
    const checksSha = match[5];
    return {
      verb,
      answers: Number(answers),
      run: Number(run),
      ...(to === undefined ? {} : { to }),
      ...(checksSha === undefined ? {} : { checksSha }),
    };
  },
  ({ verb, answers, run, to, checksSha }) =>
    `${verb} answers=${answers} run=${run}${to === undefined ? "" : ` to=${to}`}${checksSha === undefined ? "" : ` when=checks@${checksSha}`}`,
  ({ verb }) => `atomaton:ended=${verb}`,
);

/**
 * The claim of a turn: which run took up which ask, written when the run STARTS (#285).
 *
 * This is the identity the ending (`ENDED_TAG`) answers: `ask` is the comment id of
 * the ask the run took up — a person's command, a dispatch marker, or the ending
 * another run left as its directive — and `run` is the run id of the taker, the same
 * value the run watch receives as `github.event.workflow_run.id`, so "did THIS run
 * take a turn" and "does THIS run have an ending" are both reads of the thread and
 * never a guess from times or titles.
 *
 * The claim is written by the runner at start, so the window between a comment
 * landing and a run claiming it is visible as exactly that — unclaimed — rather
 * than being folded into "some run is working". Two runs reaching for one ask are
 * separated by the ids themselves: the claim comment with the smaller id holds the
 * turn, and the other run backs off. `ask=0` is never written — a run with no ask
 * comment (a new issue's body) mints one: it posts the dispatch marker its own
 * agent would have had and claims that, so every claim on the thread names a
 * comment a later ending can answer (#636).
 *
 * `head` is optional: on a pull request the claim names the commit the run started on, so
 * a validation can tell "this ask already ran on this commit" from "this ask is new here".
 * Claims written before it existed, and claims on issues, carry none and still parse.
 */
export const TOOK_TAG = makeCompoundTag<{ ask: number; run: number; head?: string }>(
  "took",
  String.raw`(\d+) run=(\d+)(?: head=([0-9a-f]{7,64}))?`,
  (match) => {
    const ask = match[1];
    const run = match[2];
    if (ask === undefined || run === undefined) return undefined;
    const head = match[3];
    return { ask: Number(ask), run: Number(run), ...(head === undefined ? {} : { head }) };
  },
  ({ ask, run, head }) => `${ask} run=${run}${head === undefined ? "" : ` head=${head}`}`,
  ({ ask }) => `atomaton:took=${ask}`,
);

/**
 * The result comment of a run that leaves its unanswered ask for the patrol to resume: which
 * ask, and which run claimed it. Deliberately not an `ENDED_TAG` verb: an ending answers
 * the ask, and an answered ask is never restarted.
 */
export const LEFT_FOR_PATROL_TAG = makeCompoundTag<{ answers: number; run: number }>(
  "left-for-patrol answers",
  String.raw`(\d+) run=(\d+)`,
  (match) => ({ answers: Number(match[1]), run: Number(match[2]) }),
  ({ answers, run }) => `${answers} run=${run}`,
  () => "atomaton:left-for-patrol",
);

/**
 * A pull request entering or leaving the merge queue (#2190). Read only off the first line of
 * the machinery's own comment (`merge-queue-thread.ts`): no text an agent writes can be there.
 */
export const QUEUE_TAG = makeCompoundTag<QueueRecord>(
  "queue",
  String.raw`left|entered at=(\d+) head=([0-9a-f]{40}) base=(\S+)`,
  (match) => {
    const [, at, head, base] = match;
    if (at === undefined || head === undefined || base === undefined) return { kind: "left" };
    return { kind: "entered", approvedAt: Number(at), head, base };
  },
  (r) => (r.kind === "left" ? "left" : `entered at=${r.approvedAt} head=${r.head} base=${r.base}`),
  () => "atomaton:queue=",
);

/**
 * A handover that never completed: the ask the machinery put down and the run that was
 * to claim it and did not (`domain/work/handover.ts`).
 *
 * Deliberately NOT an `atomaton:ended`. The turn's ending says how a TURN ended, and a
 * run that never claimed took none — writing `ended=done` for it said a turn had ended
 * under a run that took no turn, and the readers that fold endings agreed with that by
 * accident: the event readers saw a return and a spent request,
 * `shapedThread.holder` read a person, all of it one fact (this run claimed nothing)
 * dressed as another (an agent finished). The label and the thread then told the same
 * story for the wrong reason.
 *
 * Unlike `refused` (#194), which is the machinery's word that a dispatch NEVER HAPPENED,
 * this records a dispatch that happened and a taker that died before completing it. Both
 * leave the node with a person; only this one leaves a run behind.
 *
 * `ask` and `run` together, the way `TOOK_TAG` carries them: the pair is what a reader
 * compares, and neither is prose. `ask=0` means the run had no ask it could name — a run
 * started by a new issue's body mints one only at claim (#636), which this run never
 * reached — and `0` matches no real comment id, the same honest encoding `answers=0`
 * uses. A record without both fields does not parse, and one that does not parse is not
 * a settlement.
 *
 * Written by the run that died before claiming, as its job comes down
 * (`report-pre-claim-failure.ts`), and read by every writer and reader that must not say
 * the same thing twice: `endingLeftBy` (the run watch's "this run already settled" gate),
 * `handoverOf` and the `handoverOfRun` beside it (the settlement itself — by ask, and, for
 * the `ask=0` record a body-started run posts, by the only key that record has),
 * `wrapUpHandover` (the writers' gate, through those two), and `TurnReaders.wrappedUp`
 * (the thread's event fold).
 */
export const HANDOVER_TAG = makeCompoundTag<WrappedUpHandover>(
  "handover",
  String.raw`(wrapped-up) ask=(\d+) run=(\d+)`,
  (match) => {
    const state = match[1];
    const ask = match[2];
    const run = match[3];
    if (state !== "wrapped-up" || ask === undefined || run === undefined) return undefined;
    return { state, ask: Number(ask), run: Number(run) };
  },
  ({ state, ask, run }) => `${state} ask=${ask} run=${run}`,
  ({ state }) => `atomaton:handover=${state}`,
);

/**
 * The record that a notice CLOSED an ask because a newer command took the turn
 * (#827, #1289).
 *
 * `supersede` is the ask that was closed. `by` and `run` are the claim that replaced
 * it — the same identity `TOOK_TAG` carries — where a claim is what replaced it: the
 * claim sweep knows both. The dispatch that refuses an ask because a newer command is
 * the thread's live request knows neither yet, and writes the ask alone, which is the
 * whole record `askStanding` reads.
 *
 * ## Why this is a write, and why on the notice
 *
 * `took` and `answers` are the two records an ask's life used to leave; both are
 * written by the run that owned the ask. An ask a run never took up had no such
 * writer, so "a newer request took the turn" lived only in the read-time re-derivation
 * (`askStanding`'s `newer-ask`/`moved-past`) — and a re-derivation cannot tell the
 * next reader whether anything was ever done about it. The notice that tells the
 * author their command will not be run is where that closing is written down.
 *
 * It rides on the notice rather than a comment of its own because the notice is
 * already the thread's word on this ask: one closing, one comment.
 *
 * ## What the record is for now
 *
 * The command's comment used to come down with it, so the derivation had nothing left
 * to read and the record only had to outlive the comment. A REPLACEMENT now leaves the
 * comment where its author wrote it (#1289), and the record is what keeps it from
 * reading as a live request: `askStanding` answers `superseded` for it instead of
 * deriving `newer-ask` from the newer command still on the page, so the next site to
 * reach the same ask closes nothing and posts nothing.
 *
 * Read by `askStanding`, which returns `superseded` for it — before the re-derivation,
 * because this is a record rather than a guess. A notice of the other kind also
 * carries `QUOTES_TAG` (the preserved text of the command it removed), so a reader
 * collecting this must do so before it skips quotations; `readProse` keeps a tag
 * inside that fence from counting either way.
 */
export const SUPERSEDE_TAG = makeCompoundTag<{ supersede: number; by?: number; run?: number }>(
  "supersede",
  String.raw`(\d+)(?: by=(\d+) run=(\d+))?`,
  (match) => {
    const supersede = match[1];
    if (supersede === undefined) return undefined;
    const by = match[2];
    const run = match[3];
    return by === undefined || run === undefined
      ? { supersede: Number(supersede) }
      : { supersede: Number(supersede), by: Number(by), run: Number(run) };
  },
  ({ supersede, by, run }) =>
    by === undefined || run === undefined ? `${supersede}` : `${supersede} by=${by} run=${run}`,
  ({ supersede }) => `atomaton:supersede=${supersede}`,
);

// `PARENT_TAG` (`atomaton:parent`, sub-issue -> parent issue) was here. GitHub's own
// sub-issue link answers the same question and a person can change it, while this was
// written once at creation and never rewritten -- so re-parenting in the web UI left
// two answers in the system with nothing to say they differed. `adapters/github/parent-issue.ts`
// carries the argument.

/**
 * PR -> the issue it was created to deliver (set via `create_pr`).
 *
 * ## Why this one stays when the issue-to-issue tag went
 *
 * Not symmetry, and not habit: GitHub's own PR-to-issue link does not survive in this
 * design, and that was measured rather than assumed. Of the nine pull requests this
 * repository had tagged, SEVEN carried a correct `Closes #N` line and only TWO
 * appeared in `closingIssuesReferences`.
 *
 * GitHub drops the link once the issue is closed by anything other than that pull
 * request's merge, and two things here do exactly that:
 *
 *   - A sub-issue's pull request merges into its PARENT's branch, not the default
 *     one, so GitHub's auto-close never fires for it at all. That is the stacking
 *     design in `branch-placement.ts`, chosen so sub-issues can see each other's work.
 *   - After a merge, `dispatchPostMergeAgent` re-invokes the agent to confirm and
 *     close the sub-issue. By the time it does, the link is gone.
 *
 * So the edge exists and GitHub will not keep it. Making it keepable means giving up
 * stacking or giving up the post-merge confirmation, which is a larger question than
 * where a number is written down.
 */
export const PARENT_ISSUE_TAG = numericTag("parent-issue");
/**
 * On an environment issue filed by `create_root_issue`: the issue that is waiting for it.
 * In the body, or on the first line of the machinery's comment when a later filing was
 * added to an issue that already existed. Read when the environment issue closes, to resume the waiting one.
 */
export const WAITING_ISSUE_TAG = numericTag("waiting-issue");
/** On a waiting issue's thread: the environment issue its turn is parked on (`awaited-issues.ts`). */
export const AWAITS_TAG = numericTag("awaits");
/** On a sub-issue's thread: it was returned to its parent unfinished, needing that issue (`unfinished.ts`). */
export const UNFINISHED_TAG = numericTag("unfinished");
/** After `UNFINISHED_TAG` on the same thread: that return no longer stands. */
export const UNFINISHED_LIFTED_TAG = stringTag("unfinished-lifted", "reopened|withdrawn");
/**
 * On the first line of a defect report's body: its key, `<source>/<kind>`
 * (`domain/work/filed-issue.ts`). A later report with the same key is added to this issue.
 */
export const DEFECT_TAG = stringTag("defect", "[A-Za-z0-9_.-]+/[a-z_]+");
/**
 * On the comment that resumes a waiting issue: the environment issue whose close wrote it.
 * Its presence on the thread is what keeps a second close of the same issue from
 * resuming the waiter twice.
 */
export const RESUMED_BY_TAG = numericTag("resumed-by");
/** Who to `@mention` on completion/escalation. */
export const NOTIFY_TAG = stringTag("notify", LOGIN_PATTERN);
/** Which agent originally created a PR (for post-merge/rejection re-invocation). */
export const ORIGIN_AGENT_TAG = stringTag("origin-agent", AGENT_NAME_PATTERN);
/**
 * On the comment that starts the engineer on a red update pull request: its presence is
 * what keeps the automatic repair to one per pull request.
 */
export const UPDATE_REPAIR_TAG = stringTag("update-repair", "requested");
/**
 * On the comment that starts the engineer to take a release's changes to the agent
 * instructions in. Apart from the repair's mark, so that asking for this leaves a later
 * red its one repair.
 */
export const UPDATE_ADOPT_TAG = stringTag("update-adopt", "requested");
/** Slash-command-equivalent dispatch marker on a bot-authored comment. */
export const DISPATCH_TAG = stringTag("dispatch", AGENT_NAME_PATTERN);

/**
 * The agent that started the run a dispatch marker records (#1283).
 *
 * `atomaton:dispatch` says a run was started here and names the agent being started;
 * it never said WHO started it, so the thread could not tell a child its parent launched
 * from one a person started by hand. What manages a child through its parent — the
 * sibling count that wakes the parent, the park that keeps the parent's turn — reads
 * the CHILD's thread, so the distinction had to be written there or not exist.
 *
 * Written beside the dispatch tag, on the same comment, only when an agent started the
 * run: `dispatchRunner` carries `dispatchedBy` for a run started by another agent
 * (`launch_sub_agent` is the path that starts a child), and leaves it empty for a run a
 * person or the machinery started. A marker with no such tag therefore reads as
 * person-started, which is also what every marker written before this tag existed reads
 * as — the cost that rewrite pays, and the reason it is a fact rather than a fallback.
 */
export const DISPATCHED_BY_TAG = stringTag("dispatched-by", AGENT_NAME_PATTERN);

/**
 * The request a dispatch marker went out for (#1299).
 *
 * A marker says "a run was started here"; it did not say WHICH request that run was
 * started for. The run claims the marker (`atomaton:took=<marker>`) and its ending
 * answers the marker, so the request that named the agent — a hand-off comment, a
 * person's command, the node's own body — kept no record of having been served, and
 * readers inferred it from "a newer marker for the same agent", which was wrong
 * whenever two requests for one agent stood on one thread.
 *
 * Three values, one per way a dispatch is made:
 *
 *   - a comment id — the request lives on that comment, OLDER than the marker.
 *   - `0` — there is no request comment: the node's body asked, and the run minted its
 *     own marker at claim time (`claim-turn.ts`, #636).
 *   - `self` — the marker's comment IS the request: the caller wrote the directive and
 *     handed its id over as the marker (`markerCommentId`), so one comment carries
 *     both halves.
 *
 * Read by `domain/work/thread.ts`'s `latestRequest`, which believes the link only where
 * the thread bears it out. Absent on every marker written before this field existed:
 * those spend nothing, and the request they dispatched can read as standing again —
 * the cost accepted in #1299. The `0` form spends the node's own `/<agent>` line, once
 * and for the agent that line names (#1402): a call is made once, so the second green
 * verdict on a pull request routes only what a comment asks for (see `latestRequest`).
 */
export const DISPATCHES_TAG = makeTag<DispatchedRequest>(
  "dispatches",
  String.raw`\d+|self`,
  (raw) => (raw === "self" ? { kind: "self" } : Number(raw) === 0 ? { kind: "body" } : { kind: "comment", id: Number(raw) }),
  (value) => (value.kind === "self" ? "self" : value.kind === "body" ? "0" : String(value.id)),
);

/**
 * The agent a run's ENDING handed this node to (#1122).
 *
 * Written by `post-result-comment.ts`, on the result comment itself, when the ending it
 * decided is a hand-off — and read by `decide-turn-ending.ts` off that comment, so "who
 * runs next" is a fact on the thread rather than a step output passed between two steps
 * that read the same inputs at different moments. The closing message's `/agent` line is
 * still where the name comes from; what changed is that the thread carries the answer the
 * comment acted on, instead of the runner's memory of a file that was never posted.
 *
 * Deliberately NOT `atomaton:dispatch`: that marker is an ASK — a request a later run
 * claims — and the readers of it (the claim, the supersede take-down, the dispatch hold)
 * would take this comment for one. This says only what the ending said.
 */
export const NEXT_TAG = stringTag("next", AGENT_NAME_PATTERN);
/**
 * The agent a request starts when its commit's checks are red, beside `next` for green.
 * A request without it starts `next` on either.
 */
export const NEXT_ON_RED_TAG = stringTag("next-on-red", AGENT_NAME_PATTERN);
/** Tags a posted result comment with which agent generated it (used by reconcile-github-session.ts to exclude an agent's own past comments from its future shared context). */
export const AGENT_TAG = stringTag("agent", AGENT_NAME_PATTERN);
/**
 * The head commit an expiry notice was posted for (#961).
 *
 * The one identity the expiry's notice carries, so a later expiry of a different wait
 * on the SAME head can see that the person was already told and stand down — hisho PR
 * #52 posted five expiry notices on one pull request, two of them 28 seconds apart,
 * because each successive wait's expiry could only see its own ask. A push changes the
 * head, and a wait on the new head is a question the person has not been asked about:
 * the value is the SHA, so a notice for an older commit never stands a newer one down.
 */
export const EXPIRY_HEAD_TAG = stringTag("expiry-head", "[0-9a-f]{7,40}");

/**
 * Which head a validation's report comment was written for (#995).
 *
 * Validation reports on a pull request — the failure brief, and the notice that the tree
 * is waiting for its conflict markers to be resolved — and every one of them used to be
 * a new comment. A head is validated more than once (`create_pr`, `commit_and_push`, a
 * person's `/agent`, a re-validation after a token blip), so one
 * head could carry the same failing brief several times over, and the marker notice —
 * which had no duplicate check at all — was re-posted in full on every re-validation of
 * an unresolved tree.
 *
 * The value is the head commit, which is the identity a report is about: what a reader
 * wants on the thread is the verdict on the commit the pull request carries now. A later
 * validation of the SAME head edits that one comment; a new head posts a new one, and the
 * old one stays as the record of what that commit was told.
 *
 * Read only on a comment the machinery wrote — a person quoting the tag in their own
 * comment is prose about the format, and editing their words is not this marker's to do.
 *
 * The value pattern is `EXPIRY_HEAD_TAG`'s rather than the full 40 hex: the two carry the
 * same thing, and a reader that silently stopped recognising its own report would re-post
 * it on every validation — the duplicate this tag exists to stop — with nothing to show
 * for it. The narrower form buys nothing, because the author check above is what keeps a
 * stray tag out.
 */
export const REPORT_HEAD_TAG = stringTag("report-head", "[0-9a-f]{7,40}");

/**
 * Whether the run that posted this comment changed anything.
 *
 * `yes` when it pushed a commit, opened a pull request or merged one; `no` when it
 * ran and left the repository as it found it. Read by `domain/work/progress.ts`, which
 * counts consecutive `no`s rather than keeping a counter -- see that file for why a
 * counter in the session could not work.
 */
export const CHANGED_TAG = stringTag("changed", "yes|no");
/** Marks a GitHub comment as human-visible operational audit only; excluded from future LLM context reconciliation. */
export const LLM_CONTEXT_TAG = stringTag("llm-context", "include|exclude");
/** Idempotency marker: atomaton dispatch was already triggered for a given closed sub-issue's completion (see adapters/aggregation.ts). Fresh tag with no pre-existing data, written as plain `N`. */
export const AGGREGATED_TAG = numericTag("aggregated");
/**
 * Idempotency marker on the comment a child gets when its GitHub link is put back to what the
 * replay says (`link-cleanup.ts`). The value is the id of the link event that was invalidated, so
 * the same event is never explained twice.
 */
export const LINK_INVALIDATED_TAG = stringTag("link-invalidated", "[A-Za-z0-9_:@.+-]+");
/** Progress marker: which sub-issue's completion a progress comment reports on. Write-only (nothing parses it back); written as plain `N`. */
export const SUB_RESULT_TAG = numericTag("sub-result");

/**
 * What a hold marker names besides being one (#1318): the head the validation is for, and
 * the turn that wrote the marker. Every field is optional, and a field left out is a check
 * a reader skips — a hold written outside a run names no turn, and one written before this
 * identity existed names nothing at all.
 */
export interface MachineryHold {
  /** The head commit the validation is for, when the writer named one. */
  readonly head?: string;
  /** The ask of the turn that wrote the hold, when it was written inside a run. */
  readonly ask?: number;
  /** The run that wrote the hold, when it was written inside a run. */
  readonly run?: number;
  /**
   * Read only, from a hold written before the request moved to its own tags: the reviewer
   * `create_pr` named. Nothing writes it (`request-fields.ts` says when it can go).
   */
  readonly next?: string;
  /** Read only, beside `next`: the agent that opened the pull request. */
  readonly from?: string;
}

/**
 * The machinery holds this node's turn for a validation it started (#965).
 *
 * A validation runs on a pull request while nothing has claimed anything ON that pull
 * request: `create_pr` posts its `waiting` ending on the ISSUE, and the run it dispatches
 * claims that comment — so the pull request's own thread was empty for the whole check,
 * and a person's comment there was read as a person's turn and kept. A verdict then
 * landed minutes later on a thread that had moved under it.
 *
 * `atomaton:hold=validation` is the missing fact: the machinery has asked for a run here
 * and it has not taken the turn up yet. Read by `TurnReaders.isMachineryHold` — and read
 * NARROWLY, deliberately. It is not a dispatch marker and it names no agent, so the
 * questions a dispatch asks (`askSuperseded`'s run-coming branch, the outstanding-request
 * ordering check) do not see it, and a push ask keeps exactly the identity it had.
 *
 * Written by the sites that start a validation on a pull request's own thread:
 *
 *   - `commit_and_push`'s push comment, which is also the ask the re-validated run
 *     claims — the claim closes the hold the way a claim closes an ask, and the tag
 *     comes off if the dispatch it was posted for did not happen.
 *   - `create_pr`, on the pull request, AFTER the dispatch succeeded. Posted before, a
 *     refused dispatch would leave a hold nothing will ever take up, and the guard
 *     would remove every person's comment on that pull request for good.
 *
 * The other end of its life is `validate-pull-request.ts`: a verdict that dispatches
 * nobody deletes the unclaimed hold markers, because nothing is coming to take them.
 *
 * ## The identity on the marker (#1318)
 *
 * A hold is written from INSIDE the run that started the validation, so it lands after
 * that run's claim and is a turn event newer than the run's own last word. Read as the
 * thread having moved, it stood the run's own ending down: nothing posted the result
 * comment, and the wait that comment arms was never armed — the `not-armed` expiry
 * then told a person nothing was running while the validation it had just dispatched
 * was running. So the marker carries the turn that wrote it, `head=<sha> ask=<n>
 * run=<n>`, and `domain/work/handback.ts` steps over a hold of the handover's OWN turn
 * the way it steps over the dispatch marker that started it. A hold the thread cannot
 * tie to the handover still stands it down, and a hold with no identity at all — every
 * one written before this tag carried one — is that second case: somebody else's word.
 *
 * `head` is the commit the validation is for, and it is what makes a dispatch idempotent
 * (`dispatchPrValidation`): a validation run already live for this marker's head is
 * reused instead of starting a second one that cancels the first.
 */
export const HOLD_TAG = makeCompoundTag<MachineryHold>(
  "hold",
  // `\S+` rather than a sha's shape on purpose: a pattern that only accepts a full
  // hex commit would make a marker carrying a short or odd head parse as NO hold at all,
  // and a hold that does not parse is a hold the guard (#965) stops seeing. The tag
  // around it is the identity; the head is data.
  String.raw`validation(?: head=(\S+))?(?: ask=(\d+) run=(\d+))?(?: next=([\w.-]+)(?: from=([\w.-]+))?)?`,
  // A bare hold parses, and it parses as a hold that names nobody rather than as a body
  // that is not one: every marker written before this identity existed is that shape, and
  // the guard (#965) still reads it as the machinery's turn. Each field is independent, so
  // a writer that knows only the head writes only the head — the fields left out are
  // checks the readers skip, the same contract `HandoverAnchor` keeps.
  (match) => {
    const head = match[1];
    const ask = match[2];
    const run = match[3];
    const next = match[4];
    const from = match[5];
    return {
      ...(head !== undefined ? { head } : {}),
      ...(ask !== undefined ? { ask: Number(ask) } : {}),
      ...(run !== undefined ? { run: Number(run) } : {}),
      ...(next !== undefined ? { next } : {}),
      ...(from !== undefined ? { from } : {}),
    };
  },
  (hold) =>
    [
      "validation",
      hold.head !== undefined ? `head=${hold.head}` : "",
      hold.ask !== undefined && hold.run !== undefined ? `ask=${hold.ask} run=${hold.run}` : "",
      hold.next !== undefined ? `next=${hold.next}` : "",
      hold.next !== undefined && hold.from !== undefined ? `from=${hold.from}` : "",
    ]
      .filter((part) => part !== "")
      .join(" "),
  () => "atomaton:hold=validation",
);

/**
 * A launch the parent asked for and CI has not yet cleared: `launch_sub_agent` writes it on
 * the parent issue instead of dispatching, and the last job of any `atomaton-check` run of
 * that commit settles it (`entrypoints/machinery/launch-gate.ts`).
 *
 * Its own tag key rather than `hold=…`: `HOLD_TAG` is read by the turn guard as the machinery
 * holding the node's turn, and this record must not look like that to it.
 *
 * `by` is the agent that asked, which a red result starts again; `reds` how many reds this
 * request has had. `tasks` is `issue:agent` pairs. Only a record the machinery wrote counts
 * (see `domain/work/launch-gate.ts`), because anyone may comment on a public repository.
 */
export const LAUNCH_GATE_TAG = makeCompoundTag<LaunchGateRecordFields>(
  "launch-gate",
  String.raw`([A-Za-z0-9]+) sha=([0-9a-f]{7,64}) by=([a-z0-9_-]+) reds=(\d+) tasks=(\d+:[a-z0-9_-]+(?::[A-Za-z0-9_-]+)?(?:,\d+:[a-z0-9_-]+(?::[A-Za-z0-9_-]+)?)*)`,
  (m) => ({
    id: m[1]!,
    sha: m[2]!,
    by: m[3]!,
    reds: Number(m[4]),
    tasks: m[5]!.split(",").map((pair) => {
      const [issue, agent, note] = pair.split(":");
      return {
        issue: Number(issue),
        agent: agent!,
        ...(note !== undefined ? { reopenNote: Buffer.from(note, "base64url").toString("utf8") } : {}),
      };
    }),
  }),
  (r) => `${r.id} sha=${r.sha} by=${r.by} reds=${r.reds} tasks=${r.tasks
    // The note is free text, so it is encoded to stay inside the tag.
    .map((t) => `${t.issue}:${t.agent}${t.reopenNote === undefined ? "" : `:${Buffer.from(t.reopenNote, "utf8").toString("base64url")}`}`)
    .join(",")}`,
  () => "atomaton:launch-gate=",
);

/** How a launch-gate record ended; the one writer is the settling machinery. */
export const LAUNCH_GATE_DONE_TAG = makeCompoundTag<LaunchGateDoneFields>(
  "launch-gate-done",
  String.raw`([A-Za-z0-9]+) outcome=(launched|red|escalated|refused|no-conclusion|stopped) reds=(\d+)`,
  (m) => ({ id: m[1]!, outcome: m[2] as LaunchGateDoneFields["outcome"], reds: Number(m[3]) }),
  (d) => `${d.id} outcome=${d.outcome} reds=${d.reds}`,
  () => "atomaton:launch-gate-done=",
);

/**
 * The notice saying a pull request edits `.github/workflows/`, and so that those edits
 * are not in effect yet (#896).
 *
 * A pull request's checks run the workflow definitions the BASE branch holds — that is
 * the whole reason the entry point is `pull_request_target` rather than `pull_request`
 * (`src/workflows/atomaton-pr-entry.wac.ts`). Somebody who fixed a workflow and saw the
 * same failure again has nothing on the page telling them which definitions ran, so
 * `adapters/actions/workflow-change-notice.ts` says it there.
 *
 * It doubles as the record that the notice was posted. A pull request enters validation
 * more than once — a push, a person's command, a re-validation after a token blip — and
 * each entrance is a separate process, so "has this been said" has to live somewhere
 * that outlasts one. A comment on the thread is the only such place. The MARKER is read
 * rather than the prose, so rewording the notice does not post a second copy.
 */
export const WORKFLOW_NOTICE_TAG = stringTag("workflow-notice", "posted");

/**
 * Why a pull request's head commit got no validation; the value is the head's sha.
 *
 * Written by `dispatchPrValidation` when GitHub refused to start the validation, and by
 * `lib/validation-failure.ts` when a validation ran and failed before any verdict, so the
 * reason (a rate limit, a permission) is on the thread where a person or the patrol can read
 * it — a job's log and the ops log are gone or unread.
 *
 * The tag itself is no turn event. A comment from `dispatchPrValidation` carries no other
 * marker, so the thread fold reads it as nothing. A validation's failure report may also end
 * the turn (`ENDED_TAG`), which is what hands the pull request to a person.
 */
export const VALIDATION_REFUSED_TAG = stringTag("validation-refused", "[0-9a-f]{7,64}");

/**
 * The record that a declined release was reported on a thread (#1227).
 *
 * Written by `lib/declined-update.ts` on the notice it posts when a person closes an
 * update pull request without merging, and read back by the next run of either half of
 * the update lane to keep that news to one comment per release per thread — the state
 * does not change between two runs, so without the record the thread collects the same
 * sentence every hour. The value is the release, so a later release's decline is its
 * own news on the same thread.
 *
 * Registered here rather than spelled where it is written, because a tag means nothing
 * until `proseOnly` and `withoutTags` know it. Unregistered, it had to be read with
 * `body.includes(...)` off the raw body, and then a person QUOTING the marker — in
 * their prose or fenced as a sample of the format, which this issue tracker does
 * constantly — stood in for the machinery's own notice and the decline was never
 * reported (#1262).
 *
 * It says nothing to an agent, so the sentence it marks is posted under
 * `llm-context=exclude`.
 */
export const DECLINED_UPDATE_TAG = stringTag("update-declined", "[A-Za-z0-9][A-Za-z0-9._+-]*");

/**
 * A pull request comment that carries one continuation of the definitions' diff; the value
 * is its place among them, from 1. The update reads it back so a second run posts no part
 * twice, and the context rebuild never drops a comment that has it.
 */
export const DEFINITION_DIFF_PART_TAG = numericTag("definition-diff-part");

/**
 * On an update pull request's BODY: the definitions' diff is not all on the pull request,
 * or nothing has confirmed that it is. A reader hands such a pull request to a person.
 */
export const DEFINITION_DIFF_TAG = stringTag("definition-diff", "incomplete");

/**
 * The notice saying a run's session could not be saved — so the store still holds
 * whatever an earlier run left there, and the next run here continues from that.
 *
 * The session store is the one place a run's own history lives, and a failed save used
 * to be a `::warning::` in a log nobody reads after the fact. The thread is what the
 * next run — and the person deciding whether to resume — actually reads, so the loss is
 * recorded there. `save-agent-session.ts` posts it and reads it back; the tag is what
 * that read-back looks for, and what tells a later reader this comment is the
 * machinery's record rather than a remark about one.
 */
export const SESSION_UNSAVED_TAG = stringTag("session", "unsaved");

/**
 * What the patrol did about a stranded turn, recorded on the node's thread.
 *
 * Two values, one record per act:
 *
 *   - `redispatched` — the patrol started the agent the thread was asking for, because
 *     nothing else was going to. Written after the dispatch, so a patrol that could not
 *     post it does not count an attempt it never made.
 *   - `escalated` — the patrol has stopped trying and told a person. It carries the
 *     notice itself, so the record and the sentence a person reads are one comment.
 *
 * ## Why the record is on the thread
 *
 * "How many times has the patrol already tried this" is a question that outlives one
 * run. Each pass of the patrol is its own process with no memory of the last, and a
 * counter in a session or an environment variable would be gone by the next pass — so
 * the thread is the only place it can live, the same reason `atomaton:workflow-notice`
 * doubles as its own receipt.
 *
 * The count is the RECORDS, not a number written on them: the argument in
 * `domain/work/progress.ts` is that a count nobody can recompute goes stale, and here the
 * comments are the count. A pass reads how many `redispatched` records stand since the
 * last thing that made progress — a person's comment, a claim, or an ending — because
 * that is what "the patrol keeps trying and nothing starts" means. Every re-dispatch
 * posts a fresh dispatch marker, which is a new ask rather than progress, so without a
 * reset point further up the record list the attempts would accumulate for the life of
 * the issue.
 *
 * ## Why it must not be a turn event
 *
 * The patrol's own comment sits in the thread it judges, so anything a reader takes for
 * a turn event would be the patrol answering its own question: a marker-shaped record
 * would be a new ask the next pass found stranded, and an ending-shaped one would move
 * the turn. `domain/work/thread.ts`'s `eventOf` folds exactly four shapes — a quoted
 * comment, an ending, a wrapped-up handover, and a request (a `/agent` line or a
 * dispatch marker) — so a tag-only record with no command line on it is not one. The
 * patrol's tests hold that, because the failure is silent: the patrol would re-dispatch
 * itself forever.
 */
export const PATROL_TAG = stringTag("patrol", "redispatched|escalated");

/** The two values [`PATROL_TAG`] carries, read by name where the patrol writes one. */
export const PATROL_REDISPATCHED = "redispatched";
export const PATROL_ESCALATED = "escalated";

/**
 * The machinery's notice that preserves a removed person's comment, and the id of the
 * comment it quotes.
 *
 * Written by the three notices that take a person's comment off the page. The mid-run guard
 * (`guard-comment-during-run.ts`) replaces a deleted comment with one that reads its body
 * back before the delete and folds it in inside a `<details>` block, so what somebody
 * spent time writing survives on the page. The stop receipt (`request-stop.ts`) does the
 * same with the rest of a comment that began with `/stop`, and a take-down
 * (`removed-comment.ts`) does it once its DELETE has landed. The value is the deleted
 * comment's id -- the record of what the notice is quoting, though the comment it names
 * is gone.
 *
 * Read by `adapters/github/thread.ts` when it builds a thread entry: a comment carrying
 * this tag is a QUOTATION of a person's words, and the fold must not take what is
 * inside it for the machinery speaking. See `domain/work/thread.ts`'s `quoted`, which
 * is what this tag becomes -- a `/agent` line in the quoted text must not name an agent
 * and a tag the quoted text carries must not end the turn, or the notice hands the
 * deleted comment back the power the guard removed it to take away.
 */
export const QUOTES_TAG = numericTag("quotes");

/**
 * Whether this body is the machinery's notice that preserves a removed person's
 * comment.
 *
 * The thread fold reads the same fact as `ThreadEntry.quoted`, decided by the one
 * shaping (`adapters/github/thread.ts`'s `shapeComment`). Readers that fold over raw
 * bodies ask here instead -- the stop poll and the ending walks over
 * `run-report.ts`'s `EndingWalkReaders` -- because the quoted text is verbatim: a
 * `/agent` line or a tag inside it would be taken for this repository's own speech,
 * handing the deleted comment back the power the guard removed it to take away.
 *
 * Stepping over the WHOLE body is right for a reader asking whose words a tag is: the
 * quoted text is the deleted author's, and a notice writes no such tag in its own
 * prose. It is wrong where the notice's own prose IS the signal -- a stop receipt
 * quotes the removed comment and carries the stop tag in its prose -- so that reader
 * asks about prose instead (#297).
 *
 * ## Read raw, deliberately (#304's boundary)
 *
 * The tag is written only by the machinery, in prose, so the fence rule buys nothing on
 * the notices -- and the failure directions are not symmetric. A quotation notice whose
 * tag line sat inside a fence would stop being a quotation, and the deleted comment
 * preserved inside it would speak again. A person quoting the tag in a fence of their
 * own comment is skipped by these readers, which is the safer loss -- one ask to
 * re-post, not a deleted comment back in the machinery's mouth. For that reason a
 * POSITION rule cannot replace this one either ("the marker is in the body's first
 * prose, before its first fence"): it would take a notice's marker away the moment that
 * line arrived inside a fenced block.
 *
 * ## What keeps a REPORT from reading as a quotation (#1192)
 *
 * A result comment may quote the marker while explaining the format, usually inside a
 * code block -- and read as a quotation it took the report's own ending and agent tag
 * with it: the report ended no turn and named no agent, in every reader that walked
 * bodies instead of shaped entries.
 *
 * The two are told apart by what the body IS, not by where the marker sits: a body that
 * ends a turn is the run's own record, never somebody else's words. No writer gives one
 * comment both tags -- `turn-comment.ts`, `post-result-comment.ts` and
 * `post-loop-limit-notice.ts` write the ending; the guard, the stop receipt and the
 * take-down write the quotation -- so the two cannot be true together, and the ending is
 * the stronger claim about what a body is. That is the order `claimOf`
 * (`adapters/github/thread.ts`) already applies to a quoted `took` (#972).
 *
 * The ending is read with `readProse`, which is #304's boundary again from this side: a
 * notice that quotes somebody's ending in a fenced block is still a quotation, because
 * the quoted ending is inside the fence and the notice's own prose has none.
 */
export function isQuotation(body: string): boolean {
  return QUOTES_TAG.has(body) && ENDED_TAG.readProse(body) === undefined;
}

/**
 * Whether a body is an agent's RESULT comment — the thing the hand-off count walks.
 *
 * `atomaton:agent` says which agent wrote a body, and that is no longer the same
 * question (#354). Since a turn comment that PARKS the node carries the tag too, the
 * tag alone no longer distinguishes the two shapes a reader here has to tell apart:
 *
 *   - a RESULT comment — the run ended and reported, which `post-result-comment` writes
 *     with `atomaton:changed` beside the tag, and which the tallies count
 *   - a `launched` ending — the run ended inside a child-starting tool, so the node's
 *     turn is PARKED and its work is under it, not handed to the next agent on it
 *     (`domain/work/thread.ts`)
 *
 * The hand-off count asks which runs passed the node on. A parked turn is not one of
 * those: it is a decomposition progressing, and counted as one it could reach a limit
 * with an escalation about an agent loop that was not happening.
 *
 * A quotation is not a result comment either, for the reason `isQuotation` gives.
 *
 * A `launched` ending (and an old `waiting` one) is a run handing the node to the work under
 * it. An old `waiting` one with `atomaton:changed` beside it is the exception:
 * `post-result-comment` wrote it, as the report of a turn waiting for checks.
 * `create_pr`'s request for a reviewer is no run's report either, and names a successor, so
 * counting it would read as a hand-off.
 */
export function isResultComment(body: string): boolean {
  if (isQuotation(body)) return false;
  if (!AGENT_TAG.hasProse(body) || HOLD_TAG.hasProse(body)) return false;
  const verb = ENDED_TAG.readProse(body)?.verb;
  return (verb !== "launched" && verb !== "waiting") || CHANGED_TAG.hasProse(body);
}

/**
 * How the post-merge directive opens. Named because the thread is read for it: it is what
 * says the pull request `create_pr` recorded has been collected.
 */
export const MERGED_DIRECTIVE_OPENING = "Atomaton: the pull request for this issue merged.";

/**
 * Whether this ending leaves the node waiting on something that will move it: children it
 * launched, a commit's checks, or an awaited issue. An old `waiting` alone says only that
 * the run ended.
 */
export function parksTurn(body: string): boolean {
  const ended = ENDED_TAG.readProse(body);
  if (ended === undefined) return false;
  if (ended.verb === "launched") return true;
  return (ended.verb === "done" || ended.verb === "waiting") && (ended.checksSha !== undefined || AWAITS_TAG.hasProse(body));
}

/**
 * `body` with the tag saying how the model's next context should treat it, on its own line
 * above the body.
 *
 * Its own line above the body is the shape every writer of this tag uses, and composing it
 * here is what keeps the tag's spelling and its position from being re-decided at each of
 * them. The position is convention rather than contract: `readProse` finds the tag anywhere
 * in a body, so a reader would follow one that drifted — which is exactly why nothing should
 * be able to drift.
 *
 * For a body built as ONE string. A site that builds a LINES array some other code composes
 * with — `turn-comment.ts`'s `turnHeader`, and the notices that splice a conditional
 * `quotes` line under the first one — keeps `LLM_CONTEXT_TAG.write` as its first element:
 * the caller owns that list's length and order, and a whole-body helper cannot express it.
 */
export function withLLMContext(value: "include" | "exclude", body: string): string {
  return `${LLM_CONTEXT_TAG.write(value)}\n${body}`;
}

/**
 * The line a person reads under the stop tags.
 *
 * GitHub renders neither tag, so a body of tags alone reaches the page as a comment
 * somebody posted and left blank (#1110) — the same reason the claim marker carries
 * one (`claim-turn.ts`, #349). It is the sentence the full receipt opens with, spelled
 * once here so the two cannot drift; `request-stop.ts` reads it from here.
 */
export const STOP_REQUEST_NOTICE = "Atomaton: stop requested.";

/**
 * The stop request with no receipt around it: the tag a running job polls for, and the
 * one line that keeps the comment from reading as empty.
 *
 * The comment is the channel — a run learns of a stop only by polling its own thread
 * for `STOP_TAG` — so a receipt that would only repeat the run's own report still posts
 * this. What the suppression leaves off is the receipt's prose, not the comment: the
 * notification happens either way, and this line says only what the tag already says,
 * so it adds no news. `domain/work/stop-receipt.ts` decides when that happens.
 */
export function stopRequestTagsOnly(from?: number): string {
  const copied = from === undefined ? [] : [STOP_FROM_TAG.write(from)];
  return withLLMContext("exclude", [STOP_TAG.write("requested"), ...copied, STOP_REQUEST_NOTICE].join("\n"));
}

// `readAnyParentTag` was here: `PARENT_TAG.read(text) ?? PARENT_ISSUE_TAG.read(text)`,
// for a walk that did not know whether it held an issue or a pull request. With one
// tag left there is nothing to choose between, and the one caller that walks upward
// asks GitHub which kind it is looking at -- see `adapters/github/notify.ts`.

/**
 * `text` with every Atomaton tag removed.
 *
 * These markers exist to carry state between workflow runs through GitHub, which
 * means they live in issue bodies, pull request bodies and comments -- exactly the
 * text that becomes an agent's context. Nothing removed them on the way in, so an
 * agent read its own delivery machinery's bookkeeping as part of the conversation:
 * who to mention, whether the last run changed anything, and -- the one that gives
 * the shape away -- `llm-context=exclude`, a note saying this must not reach the
 * model, reaching the model.
 *
 * A tag on a line of its own takes the whole line with it, line ending included.
 * `
` as well as `
`: the machinery writes its comments through `gh --body` and gets
 * `
`, but an issue or pull request body a person edited in the browser comes back
 * with `
`, and those are the bodies `parent`, `notify` and `origin-agent` live in.
 * Matching only `
` left a stray carriage return and a blank line at the top of exactly
 * the text a person had touched.
 *
 * A tag inside a line takes the spacing on its right, so removing it reads as removing
 * a word rather than leaving a gap where one was.
 *
 * The line ending may also arrive written rather than typed. A tool server hands a
 * pull request body back inside a JSON document, where the newline after a tag is
 * the two characters `\` and `n`; matching only a real one left those behind as
 * escapes, so the body read as starting with blank lines.
 *
 * Only a tag with a real value is removed. Prose about the tags -- an issue
 * discussing `<!-- atomaton:parent=N -->` -- does not match the value patterns and
 * survives, which is what keeps this from quietly editing a conversation about
 * itself.
 *
 * A fenced code block is left alone. A tag-shaped literal inside one is a code
 * sample -- the text is about the machinery, not the machinery speaking -- and the
 * same argument holds for a diff, where the literal is part of a change under
 * review. Stripping those made a reviewer read `commandsIn("")` where the
 * committed line was `commandsIn("<!-- atomaton:dispatch=reviewer -->")`: a diff
 * that was not the diff (#293). The machinery only writes tags in prose, so
 * nothing is lost by stepping over fences.
 */
export function withoutTags(text: string): string {
  return fenceSegments(text)
    .map((segment) => (segment.code ? segment.text : stripTags(segment.text)))
    .join("");
}

function stripTags(text: string): string {
  const tags = EVERY_TAG_PATTERN.join("|");
  const lineEnd = String.raw`(?:\r?\n|(?:\\r)?\\n)?`;
  return text.replace(new RegExp(String.raw`(?:^[ \t]*)?(?:${tags})[ \t]*${lineEnd}`, "gm"), "");
}

/**
 * `text` with every fenced code block blanked out, for the tag readers.
 *
 * `read` scans anywhere in its argument, so a fenced sample carrying
 * `<!-- atomaton:llm-context=exclude -->` would drop the comment that quotes it
 * from an agent's context, and one carrying `agent=engineer` would mark it as
 * that agent's own result. The readers ask this first and see only prose.
 */
export function proseOnly(text: string): string {
  return fenceSegments(text)
    .map((segment) => (segment.code ? "\n" : segment.text))
    .join("");
}
