/**
 * rebuild-budget.ts — which GitHub events a REBUILT conversation keeps.
 *
 * A conversation rebuilt from the thread (`/engineer recover`, or a first run) is the
 * thread and nothing else, so a long thread can exceed the model's window before the
 * agent says a word. This bounds that one input. A conversation that is continued is
 * never cut here: shrinking a saved one is atoma's compaction, not this.
 *
 * Kept whatever the size: the issue body, the current pull request's body, the newest
 * comments, and every pinned event. Dropped, oldest first, until the rest fits: every
 * other event. A diff goes last of those because it is the biggest and the one the agent
 * can re-read itself, but an old comment is worth less than the diff of the work in hand.
 */
import type { GithubEvent } from "../fetch-events.ts";

/** Comments always kept, newest first. */
const NEWEST_COMMENTS_KEPT = 5;

/** A rough rate for mixed English and Japanese; errs towards counting more tokens. */
export const CHARS_PER_TOKEN = 3;

/** A third of the window, as characters. */
export function budgetChars(contextLimitTokens: number): number {
  return Math.floor((contextLimitTokens / 3) * CHARS_PER_TOKEN);
}

const COMMENT_TYPES = new Set(["issue_comment", "pr_comment", "pr_review", "pr_review_comment"]);

const byAge = (a: GithubEvent, b: GithubEvent) => (a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0);

function mustKeep(events: GithubEvent[]): Set<GithubEvent> {
  const keep = new Set<GithubEvent>();
  if (events.length === 0) return keep;
  keep.add(events[0]!);
  for (const e of events.filter((e) => e.pinned)) keep.add(e);
  // On a pull request the thread opens with the current pull request; on an issue
  // it is the newest linked one.
  const prs = events.filter((e) => e.event_type === "pr_opened");
  const current = events[0]!.event_type === "pr_opened" ? events[0]! : [...prs].sort(byAge).at(-1);
  if (current) keep.add(current);
  for (const e of events.filter((e) => COMMENT_TYPES.has(e.event_type)).sort(byAge).slice(-NEWEST_COMMENTS_KEPT)) keep.add(e);
  return keep;
}

export function fitToBudget(
  events: GithubEvent[],
  budget: number,
): { kept: GithubEvent[]; omitted: GithubEvent[] } {
  let total = events.reduce((n, e) => n + e.content.length, 0);
  const keep = mustKeep(events);
  const droppable = events.filter((e) => !keep.has(e)).sort(byAge);
  const dropOrder = [...droppable.filter((e) => e.event_type !== "pr_diff"), ...droppable.filter((e) => e.event_type === "pr_diff")];
  const omitted = new Set<GithubEvent>();
  for (const e of dropOrder) {
    if (total <= budget) break;
    omitted.add(e);
    total -= e.content.length;
  }
  return { kept: events.filter((e) => !omitted.has(e)), omitted: events.filter((e) => omitted.has(e)) };
}

/** The line that replaces what was dropped, with where to read it. */
export function omissionNote(omitted: GithubEvent[], repo: string | undefined, threadNumber: number | undefined): string {
  const urls: string[] = [];
  if (repo && threadNumber) urls.push(`https://github.com/${repo}/issues/${threadNumber}`);
  const prs = new Set(omitted.map((e) => /^pr-(\d+)/.exec(String(e.id))?.[1]).filter((n): n is string => n !== undefined));
  if (repo) for (const n of prs) urls.push(`https://github.com/${repo}/pull/${n}`);
  const where = urls.length > 0 ? ` ${urls.join(" ")}` : "";
  return `[${omitted.length} older GitHub events omitted to fit the context budget. Read them with the github tools:${where}]`;
}
