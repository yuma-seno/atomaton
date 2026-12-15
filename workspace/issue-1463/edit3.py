p="src/entrypoints/machinery/update-atomaton.ts"
s=open(p).read()
def cut(a,b,rep=""):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+rep+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
rep("import { readConfigText, getUpdateConflictAgent } from","import { readConfigText } from")
rep("import { dispatchPrValidation, dispatchUpdateConflictAgent } from","import { dispatchPrValidation } from")
rep('import { definitionsBranchFor, updateBranchFor } from "./lib/update-branch.ts";','import { updateBranchFor } from "./lib/update-branch.ts";')
cut("import {\n  MACHINERY_COMMIT_EMAIL","import { findOpenNotice",'import { definitionDiff } from "./lib/definition-diff.ts";\n')
cut("/**\n * Who the machinery says this commit is from.","/**\n * The branch every update lands on",
"""/**
 * Who the machinery says this commit is from.
 *
 * A plain `atomaton[bot]` identity, not a person's: a tree that later wants to
 * audit what the machinery touched finds it by author, and the machinery must not
 * borrow whoever happened to be running the workflow.
 */
const COMMIT_NAME = "atomaton[bot]";
const COMMIT_EMAIL = "atomaton[bot]@users.noreply.github.com";

""")
rep("  /** What the definitions half of this update came to. */\n  readonly definitions: StackedOutcome;\n",
    "  /** The definitions' change from the old release to the new one, as a diff; \"\" when there is none. */\n  readonly definitionsDiff: string;\n")
rep("the definitions are not touched on this branch.\",\n    \"\",\n    \"## The plan\"","the definitions are not touched on this branch.\",\n    \"\",\n    \"## The plan\"") if False else None
rep("  lines.push(...definitionsSection(plan.target, report.definitions));\n","  lines.push(...definitionsSection(plan, report.definitionsDiff));\n")
cut("      : report.definitions.kind === \"failed\"\n        ? \"The repository's checks run on this pull request, and it does not merge itself: the definitions \"","          : report.checks.headDecides",
"")
rep("          : report.checks.headDecides\n          ? \"The repository's checks run on this pull request; when they pass, the update merges it and closes \"",
    "      : report.checks.headDecides\n        ? \"The repository's checks run on this pull request; when they pass, the update merges it and closes \"")
open(p,"w").write(s)
