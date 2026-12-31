/**
 * pause.ts — the wait between a retry and the next attempt.
 *
 * One place, so a test run can shorten every such wait with one variable and the number
 * of attempts stays what production makes. Not for a wait that IS the behaviour (a
 * timeout, a kill grace), and not for the random back-off between pushes to the data
 * branch: shortening that one lets the writers collide until the attempts run out.
 */
export const PAUSE_CAP_VAR = "ATOMATON_PAUSE_CAP_MS";

/** `ms`, held to the cap when one is set. Unset, empty or not a number >= 0 is no cap. */
export function capped(ms: number): number {
  const raw = (process.env[PAUSE_CAP_VAR] ?? "").trim();
  const cap = raw === "" ? NaN : Number(raw);
  return cap >= 0 ? Math.min(ms, cap) : ms;
}

export function pause(ms: number): void {
  Bun.sleepSync(capped(ms));
}

export async function pauseAsync(ms: number): Promise<void> {
  await Bun.sleep(capped(ms));
}
