/**
 * artifacts.ts — the repository's Actions artifacts: one listing page, one download.
 *
 * The patrol's collection reads the `gh-calls-<key>` artifacts of the jobs that could not
 * commit their record, through here; the metrics report reads only what it collected. A
 * page is a call and a download is a call, against the quota the records measure.
 *
 * ## What the listing says about each artifact
 *
 * The run that uploaded it, from GitHub (`workflow_run.id`) rather than from the name: a
 * name is whatever the job chose, and a job running a pull request's code chooses freely.
 * The collection refuses an artifact whose name says another run.
 *
 * ## When a page is the last
 *
 * When GitHub returned fewer than a full page, counted BEFORE expired artifacts are left
 * out. Counting after made a page that held one expired artifact look like the last, and
 * the listing stopped there with every older page unread.
 */
import type { ListedArtifact } from "../../domain/record/collect.ts";
import { ghBytes, ghJson } from "./gh.ts";

const PER_PAGE = 100;

export interface ArtifactPage {
  /** Unexpired artifacts, newest id first -- GitHub's order, which is not quite `createdAt`'s. */
  artifacts: ListedArtifact[];
  last: boolean;
}

/** Page `page` (from 1). Throws when the call fails. */
export function listArtifactPage(page: number): ArtifactPage {
  const read = ghJson<{ count: number; artifacts: ListedArtifact[] }>(
    "api",
    `repos/{owner}/{repo}/actions/artifacts?per_page=${PER_PAGE}&page=${page}`,
    "--jq",
    "{count: (.artifacts | length), artifacts: [.artifacts[] | select(.expired | not) | {id, name, createdAt: .created_at, runId: .workflow_run.id}]}",
  );
  return { artifacts: read?.artifacts ?? [], last: (read?.count ?? 0) < PER_PAGE };
}

/** The artifact's zip, or null when it could not be downloaded. */
export function downloadArtifact(id: number): Uint8Array | null {
  const { code, bytes } = ghBytes("api", `repos/{owner}/{repo}/actions/artifacts/${id}/zip`);
  return code === 0 ? bytes : null;
}
