/**
 * link-history.ts — reads the history of an issue's parent links and the time its work
 * started, and replays it into who the issue is really under.
 *
 * GitHub's current parent link is not what decides (see `domain/work/effective-parent.ts`
 * for the rule, which lives there and nowhere else). This module is the wire half: it
 * reads the materials and hands them to that rule, so nothing outside it ever sees a raw
 * link.
 *
 * ## What is read, and where each piece comes from
 *
 *   - a child's own `ParentIssueAdded` / `ParentIssueRemoved` events decide its parent;
 *   - the parent-side `SubIssueAdded` / `SubIssueRemoved` events only name candidate
 *     children, so a child that a person has since taken out is still found and judged;
 *   - the first dispatch / agent comment the machinery wrote on a thread is when work
 *     started there.
 *
 * Both lists are read oldest first and followed past one page: the rule depends on the
 * order, and a replay that stopped at the first page would be a different answer, not a
 * shorter one.
 *
 * ## Times are checked before the rule sees them
 *
 * The rule compares with `Date.parse`, and an unparseable time is NaN, which makes every
 * comparison false — "has not started", the direction that trusts a person's edit. A time
 * that is not ISO-8601 therefore fails the read instead of travelling on.
 */
import { actorOfUserType } from "./actor.ts";
import { ghGraphqlRead, sharedMemo } from "./gh.ts";
import { AGENT_TAG, DISPATCH_TAG } from "./tags.ts";
import { effectiveParent, type ParentLinkEvent } from "../../domain/work/effective-parent.ts";

export type GraphqlRead = <T>(query: string, variables: Record<string, string | number>) => T;

/**
 * The actor every machinery-authored event is mapped to.
 *
 * Not a login: GitHub's login for the bot differs by token, and `actor.ts` says the
 * login's suffix is deliberately not read. The wire's own `__typename` says whether it
 * is the machinery; brackets cannot appear in a real login, so no person can collide
 * with this.
 */
export const MACHINERY_ACTOR = "[machinery]";

/** What an issue is, as read beside its history. Still the wire's words; `issue-links.ts` normalises them. */
export interface IssueFacts {
  number: number;
  title: string;
  state: string;
  stateReason?: string | null;
  labels: readonly string[];
}

export interface NodeHistory {
  facts: IssueFacts;
  /** This issue's own parent events, oldest first. */
  events: ParentLinkEvent[];
  /** Issues the parent-side events say were ever put under this one. */
  candidates: number[];
  /** ISO-8601 time of the first dispatch/agent comment the machinery wrote here. */
  startedAt?: string;
}

/** Most pages read for one list. Past it the read fails rather than replays a guess. */
const MAX_PAGES = 20;
/** Issues per request: one alias each, so this bounds the query's size. */
const BATCH = 25;
const PAGE = 50;
const LABEL_LIMIT = 20;

const LINK_EVENT_TYPES =
  "PARENT_ISSUE_ADDED_EVENT, PARENT_ISSUE_REMOVED_EVENT, SUB_ISSUE_ADDED_EVENT, SUB_ISSUE_REMOVED_EVENT";

const PAGE_INFO = "pageInfo { hasNextPage endCursor }";
const EVENT_NODES = `nodes {
  __typename
  ... on ParentIssueAddedEvent { id createdAt actor { __typename login } parent { number } }
  ... on ParentIssueRemovedEvent { id createdAt actor { __typename login } parent { number } }
  ... on SubIssueAddedEvent { createdAt actor { __typename login } subIssue { number } }
  ... on SubIssueRemovedEvent { createdAt actor { __typename login } subIssue { number } }
}`;
const COMMENT_NODES = "nodes { createdAt body author { __typename login } }";

const FIRST_PAGES = `
fragment History on IssueOrPullRequest {
  __typename
  ... on Issue {
    number title state stateReason
    labels(first: $labelLimit) { nodes { name } }
    linkEvents: timelineItems(first: $limit, itemTypes: [${LINK_EVENT_TYPES}]) { ${PAGE_INFO} ${EVENT_NODES} }
    comments(first: $limit) { ${PAGE_INFO} ${COMMENT_NODES} }
  }
}`;

const MORE_EVENTS = `
query($owner:String!, $name:String!, $number:Int!, $limit:Int!, $after:String!) {
  repository(owner:$owner, name:$name) {
    issue(number:$number) {
      linkEvents: timelineItems(first: $limit, after: $after, itemTypes: [${LINK_EVENT_TYPES}]) { ${PAGE_INFO} ${EVENT_NODES} }
    }
  }
}`;

const MORE_COMMENTS = `
query($owner:String!, $name:String!, $number:Int!, $limit:Int!, $after:String!) {
  repository(owner:$owner, name:$name) {
    issue(number:$number) { comments(first: $limit, after: $after) { ${PAGE_INFO} ${COMMENT_NODES} } }
  }
}`;

interface Page<T> {
  pageInfo: { hasNextPage: boolean; endCursor?: string | null };
  nodes: T[];
}

interface GqlActor {
  __typename?: string;
  login?: string;
}

interface GqlEvent {
  __typename: string;
  id?: string;
  createdAt?: string;
  actor?: GqlActor | null;
  parent?: { number: number } | null;
  subIssue?: { number: number } | null;
}

interface GqlComment {
  createdAt?: string;
  body?: string;
  author?: GqlActor | null;
}

interface GqlHistory {
  __typename: string;
  number: number;
  title: string;
  state: string;
  stateReason?: string | null;
  labels?: { nodes: { name: string }[] };
  linkEvents: Page<GqlEvent>;
  comments: Page<GqlComment>;
}

/** An ISO-8601 UTC time, or a thrown error naming what carried it. */
function checkedTime(raw: string | undefined, what: string): string {
  if (typeof raw !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(raw) || Number.isNaN(Date.parse(raw))) {
    throw new Error(`${what} has no valid time (${JSON.stringify(raw ?? null)})`);
  }
  return raw;
}

function actorName(actor: GqlActor | null | undefined): string {
  // A deleted account arrives as null. A person, in the direction `domain/work/actor.ts` argues.
  if (actorOfUserType(actor?.__typename) === "machinery") return MACHINERY_ACTOR;
  return actor?.login ?? "ghost";
}

/** Whether the machinery wrote this comment to start work: a dispatch or agent tag in its prose. */
function startsWork(comment: GqlComment): boolean {
  if (actorOfUserType(comment.author?.__typename) !== "machinery") return false;
  const body = comment.body ?? "";
  return DISPATCH_TAG.readProse(body) !== undefined || AGENT_TAG.readProse(body) !== undefined;
}

/** Every page of a list, oldest first, or until `stop` says enough. */
function allPages<T>(
  first: Page<T>,
  more: (after: string) => Page<T>,
  stop: (nodes: T[]) => boolean = () => false,
): T[] {
  const nodes = [...first.nodes];
  let page = first;
  for (let n = 1; page.pageInfo.hasNextPage && !stop(nodes); n++) {
    if (n >= MAX_PAGES || !page.pageInfo.endCursor) throw new Error(`a list is longer than ${MAX_PAGES} pages`);
    page = more(page.pageInfo.endCursor);
    nodes.push(...page.nodes);
  }
  return nodes;
}

function shape(raw: GqlHistory, events: GqlEvent[], comments: GqlComment[]): NodeHistory {
  const own: ParentLinkEvent[] = [];
  const candidates: number[] = [];
  for (const event of events) {
    const at = () => checkedTime(event.createdAt, `a ${event.__typename} on #${raw.number}`);
    if (event.__typename === "ParentIssueAddedEvent" || event.__typename === "ParentIssueRemovedEvent") {
      // The other end is nullable on the wire (a parent the reader cannot see): nothing to replay.
      if (!event.parent) continue;
      own.push({
        kind: event.__typename === "ParentIssueAddedEvent" ? "added" : "removed",
        child: raw.number,
        parent: event.parent.number,
        at: at(),
        actor: actorName(event.actor),
        id: event.id,
      });
    } else if (event.subIssue) {
      candidates.push(event.subIssue.number);
    }
  }
  const started = comments.find(startsWork);
  return {
    facts: {
      number: raw.number,
      title: raw.title,
      state: raw.state,
      stateReason: raw.stateReason,
      labels: (raw.labels?.nodes ?? []).map((label) => label.name),
    },
    events: own,
    candidates: [...new Set(candidates)],
    startedAt: started ? checkedTime(started.createdAt, `the comment that started #${raw.number}`) : undefined,
  };
}

/** What one replay has read so far. `asked` keeps a pull request, or an issue that is gone, from being asked again. */
interface Reading {
  repo: string;
  read: GraphqlRead;
  histories: Map<number, NodeHistory>;
  asked: Set<number>;
}

function readBatch(reading: Reading, numbers: readonly number[]): void {
  const { repo, read, histories } = reading;
  const [owner, name] = repo.split("/");
  if (!owner || !name) throw new Error(`"${repo}" is not an owner/name repository`);
  const aliases = numbers.map((n) => `n${n}: issueOrPullRequest(number: ${n}) { ...History }`).join("\n");
  const query = `
query($owner:String!, $name:String!, $limit:Int!, $labelLimit:Int!) {
  repository(owner:$owner, name:$name) {
    ${aliases}
  }
}${FIRST_PAGES}`;
  const data = read<{ repository?: Record<string, GqlHistory | null> | null }>(query, {
    owner,
    name,
    limit: PAGE,
    labelLimit: LABEL_LIMIT,
  });
  for (const n of numbers) {
    const raw = data.repository?.[`n${n}`];
    // Absent, or a pull request: neither has a parent history to replay.
    if (!raw || raw.__typename !== "Issue") continue;
    const more = (after: string) => ({ owner, name, number: n, limit: PAGE, after });
    const events = allPages(
      raw.linkEvents,
      (after) => read<{ repository: { issue: { linkEvents: Page<GqlEvent> } } }>(MORE_EVENTS, more(after)).repository.issue.linkEvents,
    );
    // Oldest first, so the first page that holds a starting comment is the answer.
    const comments = allPages(
      raw.comments,
      (after) => read<{ repository: { issue: { comments: Page<GqlComment> } } }>(MORE_COMMENTS, more(after)).repository.issue.comments,
      (nodes) => nodes.some(startsWork),
    );
    histories.set(n, shape(raw, events, comments));
  }
}

/** Reads the histories of every number not read yet. */
function readMissing(reading: Reading, numbers: Iterable<number>): void {
  // Inside `sharedReads` the unit is the node, not the query: the next hop of a walk asks
  // for the parent this hop already read, in a batch with other numbers.
  const memo = sharedMemo();
  const key = (n: number): string => `history ${reading.repo}#${n}`;
  const missing = [...new Set(numbers)].filter((n) => {
    if (reading.asked.has(n)) return false;
    if (!memo?.has(key(n))) return true;
    reading.asked.add(n);
    const history = memo.get(key(n)) as NodeHistory | undefined;
    if (history) reading.histories.set(n, history);
    return false;
  });
  for (let i = 0; i < missing.length; i += BATCH) {
    const chunk = missing.slice(i, i + BATCH);
    for (const n of chunk) reading.asked.add(n);
    readBatch(reading, chunk);
    for (const n of chunk) memo?.set(key(n), reading.histories.get(n));
  }
}

/** The result of replaying one issue's links. */
export interface Replay {
  /** The issue's parent after the replay: `undefined` when it is under nobody. */
  parent?: number;
  /** What the parent is, when it is an issue that could be read. */
  parentHistory?: NodeHistory;
  /** Its children after the replay, each judged by its own history. */
  children: NodeHistory[];
  /** The issue's own parent events, oldest first: what the replay was run over. */
  events: ParentLinkEvent[];
}

/**
 * Replay the parent links around `number`.
 *
 * `currentChildren` is GitHub's present list of sub-issues, which is only a candidate
 * list: a child a person took out is added back by the history, and one a person put in
 * after work started is dropped by the rule. `undefined` skips the children, for a
 * caller that wants the parent alone.
 *
 * Throws when anything could not be read; a caller that cannot tell "under nobody" from
 * "could not look" must not be handed the first.
 */
export function replayLinks(
  repo: string,
  number: number,
  currentChildren: readonly number[] | undefined,
  read: GraphqlRead = ghGraphqlRead,
): Replay {
  const reading: Reading = { repo, read, histories: new Map(), asked: new Set() };
  const { histories } = reading;
  readMissing(reading, [number]);
  const self = histories.get(number);
  if (!self) return { children: [], events: [] };

  const candidates = currentChildren === undefined ? [] : [...new Set([...currentChildren, ...self.candidates])];
  readMissing(reading, candidates);

  // Every issue a replayed event involves, for the time it started.
  const involved = [number, ...candidates].flatMap((n) => (histories.get(n)?.events ?? []).map((e) => e.parent));
  readMissing(reading, involved);

  const startedAt = new Map<number, string>();
  for (const [n, history] of histories) if (history.startedAt) startedAt.set(n, history.startedAt);

  const parent = effectiveParent(self.events, number, startedAt, MACHINERY_ACTOR);
  const children = candidates.flatMap((candidate) => {
    const history = histories.get(candidate);
    if (!history) return [];
    return effectiveParent(history.events, candidate, startedAt, MACHINERY_ACTOR) === number ? [history] : [];
  });
  return { parent, parentHistory: parent === undefined ? undefined : histories.get(parent), children, events: self.events };
}

/** Parent of `number` after the replay: `0` for none, matching `ParentIssue`'s root. Throws on a failed read. */
export function replayedParent(repo: string, number: number, read: GraphqlRead = ghGraphqlRead): number {
  return replayLinks(repo, number, undefined, read).parent ?? 0;
}

/** When work started on `number`, or `undefined` when it has not (or it is not an issue). Throws on a failed read. */
export function startedAtOf(repo: string, number: number, read: GraphqlRead = ghGraphqlRead): string | undefined {
  const reading: Reading = { repo, read, histories: new Map(), asked: new Set() };
  readMissing(reading, [number]);
  return reading.histories.get(number)?.startedAt;
}

/**
 * Parent of each of `numbers` after the replay, for a caller that lists many issues at once
 * (the dashboard): histories are read in batches, not one request chain per issue. An issue
 * under nobody, or one that is not an issue, is absent from the map. Throws on a failed read.
 */
export function replayedParents(
  repo: string,
  numbers: readonly number[],
  read: GraphqlRead = ghGraphqlRead,
): Map<number, number> {
  const reading: Reading = { repo, read, histories: new Map(), asked: new Set() };
  readMissing(reading, numbers);
  const { histories } = reading;
  readMissing(reading, [...histories.values()].flatMap((h) => h.events.map((e) => e.parent)));
  const startedAt = new Map<number, string>();
  for (const [n, history] of histories) if (history.startedAt) startedAt.set(n, history.startedAt);
  const parents = new Map<number, number>();
  for (const n of numbers) {
    const history = histories.get(n);
    if (!history) continue;
    const parent = effectiveParent(history.events, n, startedAt, MACHINERY_ACTOR);
    if (parent !== undefined) parents.set(n, parent);
  }
  return parents;
}
