/**
 * label.ts — the label component: the one place a label is defined, or put on or taken
 * off an issue or a pull request. `tests/contract/label-write-sites.test.ts` holds that.
 * A label named while an issue is being created (`gh issue create --label`) is part of
 * that create, not of this module.
 *
 * ## The road a label write takes (#1154)
 *
 * `addLabel` and `removeLabel` go through the REST issues endpoints, which answer for a
 * pull request number too, and never `gh issue edit`, whose GraphQL mutations
 * (`addLabelsToLabelable` / `removeLabelsFromLabelable`) are typed by the labelable and so
 * need `pull-requests: write` for a pull request.
 *
 * The endpoint is not what makes a pull request's labels writable: with `issues: write` and
 * `pull-requests: read`, real closes refused these REST calls with `Resource not accessible
 * by integration` (403), exactly as they had refused the GraphQL ones. A pull request's
 * labels need `pull-requests: write` (`src/workflows/actions/permissions.ts`). The REST road
 * is kept because it is one road for both node kinds.
 *
 * With no repository named, the path keeps `{owner}/{repo}`, which `gh` fills in from the
 * checkout this runs in.
 */
import { gh, type RunResult } from "../gh.ts";

/**
 * How `gh api` reports a request GitHub refused: `gh: Not Found (HTTP 404)`.
 *
 * The status, not the words around it: those are the far end's message and gh's choice of
 * wording, and only the status is what the request meant. Bounded so `4040` cannot be
 * read as a 404, the way `looksTransient` bounds its statuses.
 */
const NOT_FOUND = /HTTP 404(?![0-9])/;

function labelsPath(repo: string | undefined, number: number | string): string {
  return `repos/${repo || "{owner}/{repo}"}/issues/${number}/labels`;
}

/** Define the label, or overwrite its colour and description if it already exists. */
export function ensureLabel(repo: string | undefined, name: string, color: string, description: string): RunResult {
  return gh("label", "create", name, "--force", "-c", color, "-d", description, ...(repo ? ["--repo", repo] : []));
}

export function addLabel(repo: string | undefined, number: number | string, label: string): RunResult {
  return gh("api", "--method", "POST", labelsPath(repo, number), "-f", `labels[]=${label}`);
}

/**
 * Take `label` off. Finding it already off is success: `DELETE .../labels/<name>` answers
 * 404 for a label the node is not wearing, which is the state the caller asked for.
 *
 * A 404 for any other reason — a number that names nothing, a token that cannot see the
 * node — reads as success too, so a caller that has to know reads the labels back.
 */
export function removeLabel(repo: string | undefined, number: number | string, label: string): RunResult {
  const result = gh("api", "--method", "DELETE", `${labelsPath(repo, number)}/${encodeURIComponent(label)}`);
  return NOT_FOUND.test(result.stderr) ? { ...result, code: 0 } : result;
}

/**
 * The same add to an issue through `gh issue edit`, on the repository `gh` resolves from the
 * environment. Kept beside `addLabel` because the sub-issue launch has always made it this way.
 */
export function addIssueLabelByEdit(number: number | string, label: string): RunResult {
  return gh("issue", "edit", String(number), "--add-label", label);
}
