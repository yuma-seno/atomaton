/**
 * duplicate-issue.ts — the open issue that already reports what an agent is about to
 * file.
 *
 * `create_root_issue` used to file whatever it was given. Two agents that found the
 * same defect in the same hour opened two issues, and each of them started a run once
 * this feature existed — two runs on one defect, and a person reading two threads to
 * find out whether either was finished.
 *
 * The read is a search and then an exact comparison. The search is the index's
 * question — `in:title`, the words the title has — and the comparison is
 * `duplicateIssueOf`'s: normalised, whole-title equality. Neither half is enough
 * alone: a search is fuzzy enough to return a report about something else, and an
 * enumeration of every open issue to compare against is a request per hundred issues
 * on every filing.
 *
 * ## A failed search is not "no duplicate"
 *
 * `findOpenNotice` answers `0` for none and `null` for a read that failed, and the
 * same distinction is kept here for the opposite reason. An unreadable search must
 * not turn into a refusal, because refusing loses the defect report an agent found
 * during a run — the very case `create_root_issue` was added for. So the caller files
 * the issue anyway and says the check did not run, and `0` is reserved for an answer
 * GitHub actually gave.
 */
import { ghRead } from "./gh.ts";
import { duplicateIssueOf, type OpenIssueTitle } from "../../domain/work/filed-issue.ts";
import { DEFECT_TAG } from "./tags.ts";
import type { Fresh, NodeRef } from "./fresh.ts";

/**
 * The open issue whose title is this one, `0` for none, or `null` when the search
 * could not be read.
 *
 * The quoted phrase is the search engine's syntax for "these words, in this order";
 * a quote inside the title is dropped rather than escaped, because a title carrying
 * one is rare and a malformed query is a search that answers nothing.
 */
export function findOpenIssueWithTitle(repo: string, title: string): number | null {
  const phrase = title.replace(/"/g, " ").replace(/\s+/g, " ").trim();
  if (phrase === "") return 0;
  // A page of candidates, not a listing: the comparison below is exact, so this bound
  // only decides how deep into the search's ranking an exact match may sit. A title
  // common enough to fill it is a title with company already.
  const result = ghRead(
    "issue", "list", "--repo", repo, "--state", "open",
    "--search", `"${phrase}" in:title`,
    "--json", "number,title",
    "--limit", "50",
  );
  if (result.code !== 0) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(result.stdout || "[]");
  } catch {
    return null;
  }
  if (!Array.isArray(parsed)) return null;

  const open: OpenIssueTitle[] = [];
  for (const entry of parsed) {
    const issue = entry as { number?: unknown; title?: unknown };
    if (typeof issue.number === "number" && typeof issue.title === "string") {
      open.push({ number: issue.number, title: issue.title });
    }
  }
  return duplicateIssueOf(title, open);
}

/**
 * The oldest open issue whose body carries this defect key, `0` for none, or `null`
 * when the listing could not be read.
 *
 * A listing rather than `--search`: two runs can report one defect seconds apart, and
 * the search index may not hold the first yet. Two filings at the same instant still
 * both file; nothing here locks.
 *
 * Only the first line is read, where `create_root_issue` writes the tag, so a body that
 * quotes the wire form is not taken for a report carrying it.
 */
export function findOpenIssueWithDefect(repo: string, key: string): number | null {
  const result = ghRead(
    "issue", "list", "--repo", repo, "--state", "open",
    "--json", "number,body",
    "--limit", "1000",
  );
  if (result.code !== 0) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(result.stdout || "[]");
  } catch {
    return null;
  }
  if (!Array.isArray(parsed)) return null;

  const matches = (parsed as { number?: unknown; body?: unknown }[]).flatMap(({ number, body }) =>
    typeof number === "number" && typeof body === "string" && DEFECT_TAG.readProse(body.split("\n")[0]!) === key
      ? [number]
      : [],
  );
  return matches.length === 0 ? 0 : Math.min(...matches);
}

/** What a search above answered, with an issue it found as a view the report onto it is written from. */
function viewOfFound(repo: string, found: number | null): Fresh<NodeRef> | 0 | null {
  return found === null || found === 0 ? found : { repo, number: String(found), fresh: true };
}

export function restandOpenIssueWithTitle(repo: string, title: string): Fresh<NodeRef> | 0 | null {
  return viewOfFound(repo, findOpenIssueWithTitle(repo, title));
}

export function restandOpenIssueWithDefect(repo: string, key: string): Fresh<NodeRef> | 0 | null {
  return viewOfFound(repo, findOpenIssueWithDefect(repo, key));
}
