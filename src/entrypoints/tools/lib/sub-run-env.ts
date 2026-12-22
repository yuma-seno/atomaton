import { RUN_CREDENTIALS } from "../../../domain/delivery/declared-secrets.ts";

/**
 * The environment the sub-run is spawned with: this process's, minus every
 * credential.
 *
 * The removal is the point of the whole arrangement. `atoma` is given the keys
 * through `--credentials-file` and reads them from there, so it does not need them
 * in its environment — and a key that is not in the environment block is a key
 * `/proc/<pid>/environ` cannot show to a peer process for the sub-run's lifetime.
 *
 * Which provider the sub-run uses is not in its environment: the definition it is given
 * names one, chosen from `models.yaml` by the keys it holds.
 *
 * No setting is listed here: one meant for both runs goes in `buildAgentEnv`, and
 * arrives by being copied, so there is no second list to fall behind.
 */
export function subRunEnv(env: Record<string, string | undefined>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, value] of Object.entries(env)) {
    if (value === undefined) continue;
    if (RUN_CREDENTIALS.includes(name)) continue;
    out[name] = value;
  }
  return out;
}
