/**
 * machinery-code.ts — which deployed paths a run EXECUTES, as opposed to reads.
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
 * judges it. An update pull request replaces it too, which is exactly why its
 * definitions cannot be judged by the older machinery on the base branch: they are
 * data from a release the judge does not know. Requiring it to match a release byte
 * for byte would instead forbid what the follow-up issue restores after the fact.
 *
 * ## Roots, not a list of files
 *
 * A release adds and removes files, so a list of paths written here would be right for
 * one release and quietly short for the next. Two roots hold across versions, and the
 * paths are whichever release is being compared against — filtered through
 * [`isMachineryCodePath`], never taken from the tree being judged.
 */
import { RUNTIME_ROOT } from "./machinery-layout.ts";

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
