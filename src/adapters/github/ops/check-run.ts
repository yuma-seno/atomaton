/** ops/check-run.ts — the check run component. One attempt: the caller owns the backoff. */
import { gh, type RunResult } from "../gh.ts";

/** Create (`POST`) or update (`PATCH`) the check run at `path`. */
export function saveCheckRun(verb: "POST" | "PATCH", path: string, fields: object): RunResult {
  return gh("api", "--method", verb, path, ...Object.entries(fields).flatMap(([key, value]) => ["-f", `${key}=${value}`]));
}
