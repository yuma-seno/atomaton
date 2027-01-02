/**
 * Why a step stopped the run before the agent, said twice: as the step's error annotation,
 * and in `$GITHUB_ENV` for `report-pre-claim-failure.ts`, which puts it on the thread. A
 * step cannot read an earlier step's log, so this is the only way the reason gets there.
 */
import { writeGitHubEnv } from "./step-output.ts";

export const SETUP_FAILURE_VAR = "ATOMATON_SETUP_FAILURE";

export function recordSetupFailure(reason: string): void {
  // One line, because `$GITHUB_ENV` reads a second one as another variable; no backtick,
  // because the thread quotes it as code so that no `@name` in it mentions anybody.
  const line = reason.replace(/\s*[\r\n]+\s*/g, " ").replaceAll("`", "'").slice(0, 500);
  console.error(`::error::${line}`);
  writeGitHubEnv({ [SETUP_FAILURE_VAR]: line });
}
