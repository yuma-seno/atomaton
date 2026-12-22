/**
 * workflow-contexts.ts — which contexts GitHub allows in the workflow keys that are
 * evaluated before a runner exists.
 *
 * `jobs.<id>.env: X: ${{ runner.temp }}` is valid YAML and a valid expression, and GitHub
 * refuses the whole file at load time: a run with zero jobs (v0.45.21 stopped every
 * adopter that took it). Only the keys below are checked; step keys allow nearly every
 * context. The lists are GitHub's "context availability" table.
 */

const JOB_PRE_RUNNER = ["github", "needs", "strategy", "matrix", "vars", "inputs"];

/** Allowed contexts for a top-level workflow key. */
export const WORKFLOW_KEY_CONTEXTS: Record<string, string[]> = {
  "run-name": ["github", "inputs", "vars"],
  env: ["github", "secrets", "inputs", "vars"],
  concurrency: ["github", "inputs", "vars"],
};

/** Allowed contexts for a `jobs.<id>` key. */
export const JOB_KEY_CONTEXTS: Record<string, string[]> = {
  if: ["github", "needs", "vars", "inputs"],
  "runs-on": JOB_PRE_RUNNER,
  env: [...JOB_PRE_RUNNER, "secrets"],
  container: [...JOB_PRE_RUNNER, "secrets"],
  environment: JOB_PRE_RUNNER,
  concurrency: JOB_PRE_RUNNER,
  "timeout-minutes": JOB_PRE_RUNNER,
  "continue-on-error": JOB_PRE_RUNNER,
  strategy: ["github", "needs", "vars", "inputs"],
  name: JOB_PRE_RUNNER,
  with: ["github", "needs", "strategy", "matrix", "inputs", "vars"],
};

const CONTEXT_REFERENCE = /(?<![\w.-])(github|needs|strategy|matrix|vars|secrets|inputs|runner|env|job|steps)\s*[.[]/g;

/** The context names a value's `${{ }}` bodies read, ignoring string literals. */
function contextsUsed(value: unknown): Set<string> {
  const used = new Set<string>();
  const text = JSON.stringify(value) ?? "";
  for (const [, body] of text.matchAll(/\$\{\{([\s\S]*?)\}\}/g)) {
    const bare = (body ?? "").replace(/'(?:[^']|'')*'/g, "''");
    for (const m of bare.matchAll(CONTEXT_REFERENCE)) used.add(m[1] as string);
  }
  return used;
}

function check(where: string, key: string, value: unknown, allowed: string[]): string[] {
  return [...contextsUsed(value)]
    .filter((context) => !allowed.includes(context))
    .map((context) => `${where}: \`${key}\` reads the \`${context}\` context, which GitHub does not offer there (allowed: ${allowed.join(", ")})`);
}

/** Every use of a context in a key that does not offer it, one line per finding. */
export function workflowContextProblems(where: string, workflow: unknown): string[] {
  const doc = (workflow ?? {}) as Record<string, unknown> & { jobs?: Record<string, Record<string, unknown>> };
  const problems: string[] = [];
  for (const [key, allowed] of Object.entries(WORKFLOW_KEY_CONTEXTS)) {
    if (key in doc) problems.push(...check(where, key, doc[key], allowed));
  }
  for (const [id, job] of Object.entries(doc.jobs ?? {})) {
    for (const [key, allowed] of Object.entries(JOB_KEY_CONTEXTS)) {
      if (key in job) problems.push(...check(`${where} jobs.${id}`, key, job[key], allowed));
    }
  }
  return problems;
}
