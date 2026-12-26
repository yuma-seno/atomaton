/**
 * machinery-code.ts — which deployed paths are the machinery's, as opposed to a
 * project's.
 *
 * The first-stage update check (`scripts/verify-update-overwrite.ts`) has to answer
 * one question about a pull request whose tree came from another release: would the
 * code this tree deploys be the code that release shipped? That question is only
 * answerable if the set of paths it ranges over is fixed HERE — in the machinery
 * judging the pull request — rather than read from the tree being judged. A tree
 * that could choose which of its own files are compared could choose none.
 *
 * ## What is in, and what is deliberately out
 *
 * [`RUNTIME_ROOT`] and `.github/workflows` are the two directories whose files are
 * run: the MCP servers, the hooks, the scripts the workflows invoke, and the
 * workflows themselves. A byte changed in any of them changes what the machinery
 * does the moment it is deployed.
 *
 * `.github/atomaton/` is out, and it is the one exclusion worth stating. It IS a
 * project's to edit — the config, the definitions, the prompt, the skills — so a
 * tree that edits it is doing the ordinary thing, and `validate-deliverable.ts`
 * judges it. A release ships it too, which is exactly why its definitions cannot be
 * judged by the older machinery on the base branch: they are data from a release the
 * judge does not know. Requiring it to match a release byte for byte would forbid the
 * edits the second stage exists to judge.
 *
 * ## Roots, not a list of files
 *
 * A release adds and removes files, so a list of paths written here would be right for
 * one release and quietly short for the next. Two roots hold across versions, and the
 * paths are whichever release is being compared against — filtered through
 * [`isMachineryCodePath`], never taken from the tree being judged.
 *
 * ## The same line, asked as "replace or merge"
 *
 * An update asks a second question of every path a release ships: is this a file the
 * release's copy replaces, or one a project's copy is merged into? The machinery above
 * is replaced — an upgrade reverting it is the intent. [`DEFINITION_PATHS`] is merged:
 * the config, the models file, the agent definitions, the delegates, the skills, the prompt template,
 * the ruleset and the README, which are what a project tunes.
 *
 * [`RELEASE_MANIFEST`] is machine-side and is not machinery code, and that is why it
 * takes a constant of its own rather than a wider [`isMachineryCodePath`]: a caller
 * reading "what does a run execute" must not be handed the version ledger, and a
 * caller asking "what does an update replace" must not be missing it. See
 * [`MACHINERY_OVERWRITE_EXCEPTIONS`].
 */
import {
  AGENT_DEFINITIONS_DIR,
  CONFIG_FILE,
  DELEGATES_DIR,
  MODELS_FILE,
  PROMPT_TEMPLATE,
  RELEASE_MANIFEST,
  RULESETS_DIR,
  RUNTIME_ROOT,
  SKILLS_DIR,
  USER_README,
} from "./machinery-layout.ts";

/**
 * The directories whose contents are executed once deployed.
 *
 * `.github/workflows` is spelled here rather than derived: GitHub requires workflows
 * to live at that path, so it is a fact about the platform rather than part of this
 * layout — but it is the same fact at every version, which is what this constant is
 * for.
 */
export const MACHINERY_CODE_ROOTS = [RUNTIME_ROOT, ".github/workflows"] as const;

/**
 * Whether `path` is a file this machinery runs.
 *
 * A file under a root, not the root: every caller has a list of files, and the `/` in
 * the prefix is what keeps `.github/atomaton-runtime-evil/x.ts` from being read as the
 * runtime's.
 */
export function isMachineryCodePath(path: string): boolean {
  return MACHINERY_CODE_ROOTS.some((root) => path.startsWith(`${root}/`));
}

/**
 * Machine-side paths no root covers, and which an update replaces all the same.
 *
 * `RELEASE_MANIFEST` is the ledger of which release a tree is on: written from a
 * release, read before anything is replaced, and never executed. It is replaced like
 * the machinery, never merged: a merge would write a version no release ever shipped,
 * and that number is what every later comparison of the update is read through.
 *
 * A list rather than a single constant, because "which paths look like machinery but
 * are not executed" is a judgement somebody made once per path and a later one
 * belongs beside this one rather than in a second predicate.
 */
export const MACHINERY_OVERWRITE_EXCEPTIONS = [RELEASE_MANIFEST] as const;

/**
 * Whether an update replaces `path` with the release's copy, rather than merging it.
 *
 * Machinery code plus the exceptions above, and nothing else. The name is the caller's
 * question on purpose: this is not the same set as "code the machinery executes", and
 * a caller that used [`isMachineryCodePath`] here would merge the ledger and lose the
 * version.
 */
export function isOverwrittenByUpdate(path: string): boolean {
  return (
    isMachineryCodePath(path) ||
    (MACHINERY_OVERWRITE_EXCEPTIONS as readonly string[]).includes(path)
  );
}

/**
 * The paths a project edits, and which an update merges three ways instead of replacing.
 *
 * Everything a release ships under [`USER_ROOT`] that a project tunes: the config, the
 * agent definitions, the delegates, the skills, the prompt template, the ruleset, and
 * the README. Directories sit here beside files, and [`isDefinitionPath`] accepts
 * either.
 *
 * Membership is by ROOT, and the roots are where a release ships rather than the files
 * it ships: a file a project adds under `skills/` is a definition path by position, and
 * it is never merged, because a plan enumerates the release and the release does not
 * carry it. A path a project keeps where no release ships anything — its own
 * `.github/atomaton/scripts/` — is in neither this class nor the machinery's.
 */
export const DEFINITION_PATHS = [
  CONFIG_FILE,
  MODELS_FILE,
  AGENT_DEFINITIONS_DIR,
  DELEGATES_DIR,
  SKILLS_DIR,
  PROMPT_TEMPLATE,
  RULESETS_DIR,
  USER_README,
] as const;

/**
 * Whether `path` is a file a project edits, and an update merges.
 *
 * The entry itself or anything under it, because [`DEFINITION_PATHS`] holds files
 * (`config.yaml`) and directories (`skills/`) and a directory's own path is the
 * directory rather than a file under it. The trailing `/` is what keeps
 * `.github/atomaton/skills-old` from being read as a project's skill.
 */
export function isDefinitionPath(path: string): boolean {
  return DEFINITION_PATHS.some((entry) => path === entry || path.startsWith(`${entry}/`));
}

/**
 * Whether `path` is text an agent is instructed by: a release that changes one leaves the
 * tree's own copy calling what the new machinery may no longer have. Narrower than
 * `isDefinitionPath`, whose settings and rules say nothing to an agent.
 */
export function isAgentInstructionPath(path: string): boolean {
  return [AGENT_DEFINITIONS_DIR, DELEGATES_DIR, SKILLS_DIR, PROMPT_TEMPLATE].some(
    (entry) => path === entry || path.startsWith(`${entry}/`),
  );
}
