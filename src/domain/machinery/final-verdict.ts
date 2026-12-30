/**
 * final-verdict.ts — what an update pull request's green is allowed to decide.
 *
 * ## The fact this is built on
 *
 * A pull request's checks are planned from the DEFAULT branch's `checks`: the plan job
 * checks that branch out and runs `plan-checks.ts` there
 * (`entrypoints/machinery/plan-checks.ts`), so a pull request cannot add a check, rename
 * one, or widen the secrets one receives. That is the design, and it has a consequence
 * an update is the only pull request to meet: the list that ran is the list the tree is
 * LEAVING, not the one the release brings. Everything here follows from that.
 *
 * ## The two stops
 *
 * An update whose overwrite replaced paths this repository wrote is not the final form.
 * The follow-up issue's commits are, and the machinery's merge waits for them — hence
 * `localDifferences`, which is why an update that lost nothing is the only one this
 * machinery merges at all.
 *
 * And an update that DROPS a `checks` entry was measured against a shorter list than
 * the one the tree will have — in the extreme, against nothing: `plan-checks` publishes
 * an empty matrix, the jobs are skipped, and the aggregate treats `skipped` as a pass.
 * A green like that says nothing about the tree the merge would put on the base branch,
 * so it is not the final verdict, and this machinery does not merge on it. A person
 * decides, which they can do from the same pull request without any state here.
 *
 * ## Why "the same entries" and not "every entry this tree has"
 *
 * An entry the release ADDS has not run either, and it does not stop the merge: the run
 * that starts it is the first deploy of this tree, and the alternative — refusing every
 * update that adds a check — would make the release that tightens verification the one
 * the update cannot deliver. Losing one is the direction that matters, because what is
 * lost is coverage the tree had and will no longer be asked for.
 */

/** One release's `checks`, as the verdict reads it. */
export interface ChecksDeclaration {
  /** `checks.jobs` entry names, in declaration order. */
  readonly jobs: readonly string[];
  /**
   * Whether `checks.your_workflow` names the project's own workflow. Then no list is
   * planned from the default branch at all: the workflow that runs is a file in the
   * pull request's own tree, and the green IS a verdict on what this branch carries.
   */
  readonly ownWorkflow: boolean;
}

/**
 * One release's config.yaml, as the boundary read it.
 *
 * Three states rather than two, because a release that SHIPS no config.yaml is not a
 * release whose config cannot be read. The overwrite deletes what only the release the
 * tree came from shipped, so "the target ships none" empties this tree's `checks` — a
 * real loss — while "the base shipped none" means the tree's own config.yaml is the
 * adopter's and the release never touched it. Collapsing the two would make one of those
 * two answers wrong.
 */
export type ReleaseConfig =
  | { readonly state: "absent" }
  | { readonly state: "broken" }
  | { readonly state: "read"; readonly config: unknown };

/** What one release's `checks` answered. */
type Declared =
  | { readonly known: true; readonly declaration: ChecksDeclaration }
  | { readonly known: false; readonly why: string };

/**
 * One release's `checks`, read from what the boundary made of its config.yaml.
 *
 * A release that ships no config.yaml declares nothing, and that is an answer rather
 * than a failure: `checks: {}` is what the overwrite leaves this tree with when the
 * target drops the file. A config.yaml that is there and will not parse is the case with
 * no answer, and it is refused rather than guessed — an unreadable list is not a shorter
 * one.
 */
function declaredIn(release: ReleaseConfig, name: string): Declared {
  if (release.state === "absent") return { known: true, declaration: { jobs: [], ownWorkflow: false } };
  if (release.state === "broken") return { known: false, why: `${name}'s config.yaml could not be read` };
  const checks = (release.config as { checks?: unknown } | null)?.checks;
  if (checks !== undefined && checks !== null && typeof checks !== "object") {
    return { known: false, why: `\`checks\` in ${name}'s config.yaml is not a mapping` };
  }
  const section = (checks ?? {}) as { jobs?: unknown; your_workflow?: unknown };
  const own = typeof section.your_workflow === "string" && section.your_workflow.trim() !== "";
  if (section.jobs === undefined || section.jobs === null) {
    return { known: true, declaration: { jobs: [], ownWorkflow: own } };
  }
  if (!Array.isArray(section.jobs)) {
    return { known: false, why: `\`checks.jobs\` in ${name}'s config.yaml is not a list` };
  }
  const jobs: string[] = [];
  for (const entry of section.jobs) {
    const jobName = (entry as { name?: unknown } | null)?.name;
    // A nameless entry is a check nobody could dispatch or read, so the list is not one
    // this can compare. `configProblems` refuses the same shape before a run starts.
    if (typeof jobName !== "string" || jobName.trim() === "") {
      return { known: false, why: `\`checks.jobs\` in ${name}'s config.yaml names an entry without a name` };
    }
    jobs.push(jobName.trim());
  }
  return { known: true, declaration: { jobs, ownWorkflow: own } };
}

/** What a pull request's green covers, in the words the body and the verdict use. */
export interface ChecksVerdict {
  /** Whether a green on this head is a verdict on the checks this tree will have. */
  readonly headDecides: boolean;
  /** Entry names the base release declares and the target release does not. */
  readonly lost: readonly string[];
  /** One sentence for the pull request's body: which CI this verdict rests on. */
  readonly basis: string;
  /** Why the head's green is not the final verdict. Empty when it is. */
  readonly why: string;
}

/**
 * Which CI an update pull request's final judgement rests on.
 *
 * `base` is the config.yaml of the release the tree is on — the copy the default branch
 * holds, and therefore the one GitHub planned this pull request's checks from — and
 * `target` is the one the overwrite writes. Both are read from the release's own asset,
 * by the one boundary that parses a config.yaml, and both can be absent.
 */
export function checksVerdict(base: ReleaseConfig, target: ReleaseConfig): ChecksVerdict {
  const from = declaredIn(base, "the release this tree is on");
  const to = declaredIn(target, "the release this pull request takes");
  if (!from.known || !to.known) {
    const why = !from.known ? from.why : (to as { why: string }).why;
    return {
      headDecides: false,
      lost: [],
      basis:
        `The checks this pull request runs are planned from the **default branch's** \`checks\`, not ` +
        `from this branch's — GitHub picks the jobs before the pull request's tree is read, which is what ` +
        `stops a pull request from choosing what checks it. ${why}, so which list decided this green is ` +
        `not known.`,
      why: `${why}, so no green on this head can be read as a verdict on the checks the tree would have`,
    };
  }

  const before = from.declaration;
  const after = to.declaration;
  if (before.ownWorkflow || after.ownWorkflow) {
    // The project's own workflow runs from the pull request's tree, so there is no old
    // list to be measured against: the green is the tree's own verdict already.
    return {
      headDecides: true,
      lost: [],
      basis:
        `\`checks.your_workflow\` runs this repository's own workflow from the pull request's tree rather ` +
        `than planning ` +
        `an entry list from the default branch, so the green here is a verdict on the tree this pull ` +
        `request carries.`,
      why: "",
    };
  }

  const lost = before.jobs.filter((name) => !after.jobs.includes(name));
  const added = after.jobs.filter((name) => !before.jobs.includes(name));
  const basis =
    `The checks this pull request runs are planned from the **default branch's** \`checks\`, not from this ` +
    `branch's — GitHub picks the jobs before the pull request's tree is read, which is what stops a pull ` +
    `request from choosing what checks it. ` +
    (lost.length > 0
      ? `This release drops ${quote(lost)} from that list, so no run on this head has used the list this ` +
        `tree would have.`
      : added.length > 0
        ? `This release declares the same entries plus ${quote(added)}, which has not run here yet: it ` +
          `starts running once this lands.`
        : `This release declares the same entries${after.jobs.length === 0 ? " — none" : ""}, so the green here ` +
          `is a verdict on the checks this tree will have.`);

  return {
    headDecides: lost.length === 0,
    lost,
    basis,
    why:
      lost.length === 0
        ? ""
        : `the green on this head was planned from the default branch's \`checks\`, and this release drops ` +
          `${quote(lost)} from that list — nothing on this head has run against the list this tree would ` +
          `have, so that green is not the final verdict and this one is a person's to merge`,
  };
}

/** `a`, `b` and `c`, in the order given. */
function quote(names: readonly string[]): string {
  const shown = names.map((name) => `\`${name}\``);
  if (shown.length <= 1) return shown.join("");
  return `${shown.slice(0, -1).join(", ")} and ${shown[shown.length - 1]}`;
}

/** Whether this run may merge the pull request it opened, and why not. */
export interface MergeDecision {
  readonly merge: boolean;
  /** Why it does not merge, in one sentence for the run's log. Empty when it merges. */
  readonly why: string;
}

/**
 * The one place the update's merge is decided.
 *
 * Two facts, in the order they bite. Paths this repository wrote were replaced by the
 * overwrite, and the restoring commits are not on the branch yet — merging now would put
 * the release on the base branch with this repository's own words still missing (#1386).
 * And the head's checks are not always the tree's checks (`checksVerdict`).
 *
 * Both answers are "do not merge, and say why"; neither is a failure of the run. What
 * merges is a tree that lost nothing and whose green covers what it will have — the only
 * state in which this machinery's merge is the same judgement a reviewer would reach on
 * the final form.
 */
export function updateMergeVerdict(input: {
  /** The definitions' diff is not all on the pull request, so a person reads it. */
  readonly diffIncomplete?: boolean;
  /** `plan.localDifferences.length`: paths the overwrite replaced with the release's copy. */
  readonly localDifferences: number;
  /** The release changes text an agent is instructed by (`isAgentInstructionPath`). */
  readonly instructionsChanged: boolean;
  readonly checks: ChecksVerdict;
}): MergeDecision {
  if (input.diffIncomplete) {
    return {
      merge: false,
      why: "the definitions' diff is not all on the pull request, so nobody can have judged it from there",
    };
  }
  if (input.localDifferences > 0) {
    return {
      merge: false,
      why:
        `${input.localDifferences} path(s) this repository had written were replaced, and the follow-up ` +
        `issue names them — the merge follows the commits that restore them`,
    };
  }
  if (input.instructionsChanged) {
    return {
      merge: false,
      why: "the release changes what the agents are instructed by, so a person merges once this tree's definitions have taken it in",
    };
  }
  if (!input.checks.headDecides) {
    return { merge: false, why: input.checks.why };
  }
  return { merge: true, why: "" };
}
