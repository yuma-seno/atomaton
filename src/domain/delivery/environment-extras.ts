/**
 * environment-extras.ts — named additions to the runner's environment, and who may ask
 * for them.
 *
 * `environment.system_commands` and `setup_commands` run on every job, so a heavy install
 * there makes every check, deployment and agent run pay for it. An extra is the same kind of thing under a
 * name: a check names the extras it needs in `checks.jobs[].extras` and an agent in its
 * definition's `extras`, and a job that names none runs none. Nothing is chosen by run
 * state; the declaration is the whole selection.
 *
 * Problems come back rather than throwing, for the same reason `declared-jobs.ts` does,
 * except [`selectExtras`]: a name that resolves to nothing at run time is a job that
 * would start without what it asked for, so that one is loud.
 */
import { createHash } from "node:crypto";

/** One named addition. */
export interface EnvironmentExtra {
  /** Run in order, after `system_commands` and before `setup_commands`, stopping at the first failure. */
  readonly commands: readonly string[];
  /** Paths restored before the commands run and saved after, keyed by the commands. */
  readonly cache: readonly string[];
}

export type EnvironmentExtras = Readonly<Record<string, EnvironmentExtra>>;

const NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readStrings(raw: unknown): string[] | null {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw) || raw.some((item) => typeof item !== "string" || item.trim() === "")) return null;
  return (raw as string[]).map((item) => item.trim());
}

/** `environment.extras`, validated. Absent is no extras. */
export function resolveExtras(raw: unknown): { extras: EnvironmentExtras; problems: string[] } {
  const extras: Record<string, EnvironmentExtra> = {};
  const problems: string[] = [];
  if (raw === undefined || raw === null) return { extras, problems };
  if (!isRecord(raw)) return { extras, problems: ["`environment.extras` must be a map of name to {commands, cache}."] };

  for (const [name, entry] of Object.entries(raw)) {
    const where = `\`environment.extras.${name}\``;
    if (!NAME_PATTERN.test(name)) {
      problems.push(`${where}: the name must be lowercase letters, digits and hyphens — e.g. 'android'.`);
      continue;
    }
    if (!isRecord(entry)) {
      problems.push(`${where} must be an object with \`commands\` and optionally \`cache\`.`);
      continue;
    }
    const unknown = Object.keys(entry).filter((key) => key !== "commands" && key !== "cache");
    if (unknown.length > 0) {
      problems.push(`${where}: unknown key(s) ${unknown.map((k) => `\`${k}\``).join(", ")}.`);
      continue;
    }
    const commands = readStrings(entry.commands);
    const cache = readStrings(entry.cache);
    if (commands === null) problems.push(`${where}: \`commands\` must be an array of non-empty shell commands.`);
    else if (commands.length === 0) problems.push(`${where}: \`commands\` is empty, so this extra would add nothing.`);
    if (cache === null) problems.push(`${where}: \`cache\` must be an array of non-empty paths.`);
    if (commands === null || commands.length === 0 || cache === null) continue;
    extras[name] = { commands, cache };
  }
  return { extras, problems };
}

/**
 * A list of extras names a check entry or an agent definition declares, validated.
 * Absent is none; a name repeated is kept once.
 */
export function resolveExtrasNames(raw: unknown, where: string, problems: string[]): string[] | null {
  if (raw === undefined || raw === null) return [];
  const names = readStrings(raw);
  if (names === null) {
    problems.push(`${where}: \`extras\` must be an array of extras names.`);
    return null;
  }
  return [...new Set(names)];
}

/**
 * The extras `names` stand for, in the order named. A name `environment.extras` does not
 * declare throws: the job would otherwise run without the software it asked for, and fail
 * later in a command that looks like the project's own.
 */
export function selectExtras(
  extras: EnvironmentExtras,
  names: readonly string[],
): (EnvironmentExtra & { name: string })[] {
  const unknown = names.filter((name) => !Object.hasOwn(extras, name));
  if (unknown.length > 0) {
    const declared = Object.keys(extras);
    throw new Error(
      `unknown environment extra(s) ${unknown.map((n) => `\`${n}\``).join(", ")}; ` +
        `\`environment.extras\` declares ${declared.length > 0 ? declared.join(", ") : "none"}.`,
    );
  }
  return names.map((name) => ({ name, ...(extras[name] as EnvironmentExtra) }));
}

/**
 * The cache key for what `selected` installs: a hash of their commands, so editing one
 * invalidates the cache and nothing else does. One extra's key is the hash of that
 * extra's commands alone.
 */
export function extrasCacheKey(selected: readonly EnvironmentExtra[]): string {
  const hash = createHash("sha256");
  for (const extra of selected) hash.update(JSON.stringify(extra.commands)).update("\n");
  return `extras-${hash.digest("hex")}`;
}
