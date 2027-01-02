/**
 * opened-by.ts — the visible `Opened by` footnote on a pull request body.
 *
 * `create_pr`, `open_base_edit_pr`, and the update pull request writer emit this line,
 * `update_pr` preserves it when replacing prose, and the merge queue reads the agent name
 * back from it when returning a pull request. Keeping the format and its readers together
 * prevents writers and readers from drifting apart.
 */

/** The line `openedByFootnote` renders, capturing what sits between the underscores. */
export const OPENED_BY_LINE = /_Opened by ([^\n]+)_/;

/** The agent name inside an `Opened by` footnote, with or without a run link. */
const OPENED_BY_AGENT = /_Opened by \[?`([^`\n]+)`/;

/** What goes between `_Opened by ` and `_`: `` `agent` ``, or a link when `runUrl` is set. */
export function openedByValue(agent: string, runUrl = ""): string {
  const who = agent.trim();
  if (!who) return "";
  const url = runUrl.trim();
  return url ? `[\`${who}\`](${url})` : `\`${who}\``;
}

/** The footnote below a separator, after the body, or `""` when `who` is empty. */
export function openedByFootnote(who: string): string {
  return who ? `\n---\n_Opened by ${who}_\n` : "";
}

/** The agent name recorded in an `Opened by` footnote on `body`, or `""` when absent. */
export function openedByAgent(body: string): string {
  return OPENED_BY_AGENT.exec(body)?.[1] ?? "";
}
