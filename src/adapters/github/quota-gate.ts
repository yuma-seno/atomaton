/**
 * quota-gate.ts — whether deferrable work should wait because the token's quota is low.
 *
 * `rate_limit` does not spend any of the quota. A reading that fails or is malformed
 * answers "not low": the gate exists to save quota, and a gate that stops work because
 * it could not look would turn a monitoring fault into an outage.
 */
import { ghJson } from "./gh.ts";
import { getDeferBelow } from "../runner/config.ts";
import { parseCoreRateLimit, parseGraphqlRateLimit, quotaLow } from "../../domain/delivery/api-usage.ts";

/** The reason to skip `what`, or undefined when it should run. */
export function deferReason(what: string): string | undefined {
  const threshold = getDeferBelow();
  if (threshold === 0) return undefined;
  let response: unknown;
  try {
    response = ghJson("api", "rate_limit");
  } catch {
    return undefined;
  }
  for (const [name, bucket] of [["core", parseCoreRateLimit(response)], ["graphql", parseGraphqlRateLimit(response)]] as const) {
    if (bucket !== null && quotaLow(bucket, threshold)) {
      return `${what} skipped: ${name}.remaining=${bucket.remaining} is below api_quota.defer_below=${threshold} (resets ${new Date(bucket.reset * 1000).toISOString()})`;
    }
  }
  return undefined;
}
