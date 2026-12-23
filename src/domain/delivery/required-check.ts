/**
 * required-check.ts — the one name a ruleset's required status check is called by.
 *
 * Three things have to agree about it and none of them can see the other two: the
 * ruleset's `required_status_checks.context`, the job GitHub reports under that name
 * (`checkResultJob` in `atomaton-check.wac.ts`), and the wait that holds a merge until
 * the check exists. A disagreement is not a failure anywhere — the required context
 * simply stops being reported, and every pull request sits at "expected" forever with
 * an administrator needed to undo it. So the name is declared once, here, and all
 * three read it.
 *
 * The value is the JOB's name, not the workflow file's. A required context for an
 * Actions job is the job name, and a matrix renames it (`atomaton-check
 * (ubuntu-latest)`), which is why the aggregate job is the one that carries it. The
 * workflow file is `DEFAULT_CI_WORKFLOW` in `shipped-workflows.ts`: a different name,
 * for a different thing, read by the code that dispatches it.
 */
export const CHECK_JOB_NAME = "atomaton-check";

/**
 * The names the verdict is mirrored under on the head commit.
 *
 * The required contexts the base branch names are in the list when there are any — the
 * ruleset is what the mirror exists to satisfy. And `CHECK_JOB_NAME` is always, in
 * addition, because on every base branch that requires no checks — a stacked pull request
 * merging into another issue's branch, the shape the tree delivers through — the required
 * list is empty, validation would write nothing, and the verdict CI reached would be
 * recorded nowhere: the dispatched check run lands on the commit the workflow ran at (the
 * default branch's), not on the head the pull request carries, so no reader of the head
 * — `get_check_runs` from a run, a person's Checks tab, the merge machinery — could ever
 * see what CI said. The issue that met this shape (#910) read a green round as "no check
 * ever ran".
 *
 * It is the same name a shipped ruleset requires, so the mirror a stacked base's verdict
 * writes is the same kind of fact main's ruleset would ask for — an unrequired check run on
 * the head, and a truthful one.
 *
 * Duplicates are removed with first-wins order, so a ruleset already naming
 * `CHECK_JOB_NAME` adds nothing.
 */
export function mirrorNames(requiredContexts: readonly string[]): string[] {
  return [...new Set([CHECK_JOB_NAME, ...requiredContexts])];
}
