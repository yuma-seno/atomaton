/**
 * overwrite-plan.ts — the plan for the paths an update writes, and only those.
 *
 * `isOverwrittenByUpdate` says which paths an update replaces; everything else
 * (the definitions) is left alone (`docs/setup/update.md`). Every report of what an
 * update replaces — the pull request, the follow-up issue, the new-release notice —
 * takes its plan from here, so none of them can list a path the update does not
 * write.
 */
import { isOverwrittenByUpdate } from "../../../domain/machinery/machinery-code.ts";
import { planUpdate, restrictPlan, type UpdatePlan } from "../../../domain/machinery/update-plan.ts";

export function overwritePlan(
  base: string,
  target: string,
  baseFiles: ReadonlyMap<string, string>,
  targetFiles: ReadonlyMap<string, string>,
  ours: ReadonlyMap<string, string>,
): UpdatePlan {
  return restrictPlan(planUpdate(base, target, baseFiles, targetFiles, ours), isOverwrittenByUpdate);
}
