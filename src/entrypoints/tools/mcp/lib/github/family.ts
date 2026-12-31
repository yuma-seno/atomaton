/**
 * family.ts — `get_issue_family`: the dashboard's data, fetched with git.
 *
 * Git and not the API on purpose: the point of the tool is to look around a tree without
 * spending the token's hourly request budget.
 */
import { dataRepo } from "../../../../../adapters/github/git-network.ts";
import { isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { renderIssueFamily } from "../../../../../domain/record/issue-family.ts";
import {
  DASHBOARD_BRANCH,
  DASHBOARD_DATA_PATH,
  DASHBOARD_DATA_SCHEMA_VERSION,
  type DashboardData,
} from "../../../../../domain/record/issue-tree-dashboard-data.ts";

/** The data, or the sentence that says why there is none. */
function readDashboardData(): DashboardData | string {
  const source = `${DASHBOARD_DATA_PATH} on the ${DASHBOARD_BRANCH} branch`;
  const tracking = `refs/remotes/origin/${DASHBOARD_BRANCH}`;
  // The full refspec, so that a single-branch clone gets the tracking ref too.
  const fetched = dataRepo().git(["fetch", "--depth=1", "origin", `+refs/heads/${DASHBOARD_BRANCH}:${tracking}`]);
  if (fetched.code !== 0) return `Could not fetch ${source}: ${fetched.stderr || fetched.stdout}`;
  const shown = dataRepo().git(["show", `${tracking}:${DASHBOARD_DATA_PATH}`]);
  if (shown.code !== 0) return `Could not read ${source}: ${shown.stderr || shown.stdout}`;
  let data: DashboardData;
  try {
    data = JSON.parse(shown.stdout) as DashboardData;
  } catch (error) {
    return `Could not parse ${source}: ${error instanceof Error ? error.message : String(error)}`;
  }
  if (data.schemaVersion !== DASHBOARD_DATA_SCHEMA_VERSION) {
    return `Cannot read ${source} (data as of ${data.generatedAt}): schemaVersion ${data.schemaVersion}, expected ${DASHBOARD_DATA_SCHEMA_VERSION}.`;
  }
  return data;
}

export function getIssueFamily(): string {
  const number = nodeNumber();
  if (number === undefined) return "This run has no issue or pull request number (NUMBER), so there is no tree to start from.";
  const data = readDashboardData();
  return typeof data === "string" ? data : renderIssueFamily(data, { number, isPr: isPrRun() });
}
