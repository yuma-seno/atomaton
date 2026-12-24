/**
 * log-rate-limit.ts — print the token's `core` and `graphql` quotas at the start or end of a job,
 * and keep what each quota had left in the job's record.
 *
 * `gh api rate_limit` does not spend any of the quota, so reading it at both ends of a
 * job gives that job's consumption as the difference. Exits 0 whatever happens: a
 * measurement that fails must not fail the job it measures.
 *
 * Usage:
 *
 *   log-rate-limit.ts --phase start|end
 */
import { parseArgs } from "node:util";
import { ghJson } from "../../adapters/github/gh.ts";
import { appendGhCallLine } from "../../adapters/github/gh-call-file.ts";
import { parseCoreRateLimit, parseGraphqlRateLimit, rateLimitLine, parseRateBuckets } from "../../domain/delivery/api-usage.ts";
import { ghCallLine, limitReadings } from "../../domain/record/gh-calls.ts";
import { defineScript } from "./lib/script-ref.ts";

/** CLI contract for this script, used by the `*.wac.ts` workflows to build a typed argv. */
export interface LogRateLimitArgs {
  phase: "start" | "end";
}

export const ref = defineScript<LogRateLimitArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { phase: { type: "string" } } });
  const phase = values.phase ?? "start";
  try {
    const response = ghJson("api", "rate_limit");
    const core = parseCoreRateLimit(response);
    const graphql = parseGraphqlRateLimit(response);
    const side = phase === "end" ? "end" : "start";
    const limits = limitReadings(parseRateBuckets(response), "github.token", new Date().toISOString());
    if (core !== null || graphql !== null || limits.length > 0) {
      appendGhCallLine(ghCallLine({
        ...(core !== null ? { coreUsed: { [side]: core.used } } : {}),
        ...(graphql !== null ? { graphqlUsed: { [side]: graphql.used } } : {}),
        ...(limits.length > 0 ? { limits } : {}),
      }));
    }
    console.log(core === null ? `[rate-limit] ${phase} core is missing from the response` : rateLimitLine(phase, core, (seconds) => new Date(seconds * 1000).toISOString(), graphql));
  } catch (error) {
    console.log(`[rate-limit] ${phase} could not be read: ${(error as Error).message.split("\n")[0]}`);
  }
}

if (import.meta.main) main();
