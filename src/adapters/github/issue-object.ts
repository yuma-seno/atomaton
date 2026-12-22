/**
 * The one REST read of an issue's (or pull request's) own object: title, body, state,
 * labels and author.
 *
 * One argv for every reader, so that inside `sharedReads` the readers who each want a
 * different field share one request, and so that there is one place to make it conditional.
 */
import { ghRead, type RunResult } from "./gh.ts";

/** The whole object, as `gh api` answered it. `repo` absent means the checkout's. */
export function readIssueObject(repo: string | undefined, number: number | string): RunResult {
  return ghRead("api", `repos/${repo ?? "{owner}/{repo}"}/issues/${number}`);
}

/** One string field of the object in `stdout`, empty when GitHub has none. */
export function readIssueField(repo: string | undefined, number: number | string, field: "body" | "state"): RunResult {
  const read = readIssueObject(repo, number);
  if (read.code !== 0) return read;
  try {
    const value = (JSON.parse(read.stdout) as Partial<Record<typeof field, string | null>>)[field];
    return { ...read, stdout: value ?? "" };
  } catch {
    return { code: 1, stdout: "", stderr: `the response for #${number} was not JSON` };
  }
}
