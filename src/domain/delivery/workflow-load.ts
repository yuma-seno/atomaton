/**
 * workflow-load.ts — would GitHub load this release's workflow files?
 *
 * CI on a take pull request runs the base branch's workflows, so the incoming ones are
 * first read by GitHub after the merge; v0.45.21's refused files stopped every adopter that
 * took it, including the job that would have taken the fix (#2030).
 *
 * Not actionlint: it would catch more, and it would make the gate depend on a download.
 */
import { workflowContextProblems } from "./workflow-contexts.ts";
import { workflowExpressionProblems } from "./workflow-expressions.ts";

const WORKFLOW_PATH = /^\.github\/workflows\/[^/]+\.ya?ml$/;

/** What GitHub would refuse in the workflows among `files`, one line per finding. */
export function workflowLoadProblems(files: readonly { path: string; content: string }[]): string[] {
  return files.filter(({ path }) => WORKFLOW_PATH.test(path)).flatMap(({ path, content }) => problemsIn(path, content));
}

function problemsIn(path: string, content: string): string[] {
  let workflow: unknown;
  try {
    workflow = Bun.YAML.parse(content);
  } catch (error) {
    return [`${path}: not valid YAML: ${(error as Error).message}`];
  }
  // The context check walks `jobs.<id>` as mappings and would throw on anything else.
  const jobs = isMapping(workflow) ? workflow.jobs : undefined;
  if (!isMapping(jobs) || !Object.values(jobs).every(isMapping)) {
    return [`${path}: not a workflow: \`jobs\` must be a mapping of job ids to mappings`];
  }
  return [...workflowContextProblems(path, workflow), ...workflowExpressionProblems(path, content)];
}

function isMapping(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
