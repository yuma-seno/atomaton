p="/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/update-atomaton.ts"
s=open(p).read()
def cut(a,b,rep="",keep_end=True):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+rep+(s[j:] if keep_end else s[j+len(b):])
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)

# header
cut(" *        → absent:          push → stack the definitions","\n *        → the same tree:",
    " *        → absent:          push\n",)
rep(" *        → pull request against the default branch → wait for the checks, merge\n",
    " *        → pull request against the default branch (the definitions' diff in its body)\n *           → wait for the checks, merge\n")
cut(" * ## Two halves, two branches"," * ## Why the push reads",
""" * ## The machinery is overwritten, the definitions are not
 *
 * What a release ships is two things with opposite owners. The machinery — the
 * runtime and the workflows — is the release's, and an upgrade replaces it (a
 * reverted fix is the intent); the definitions — the config, the agent definitions,
 * the delegates, the skills, the prompt template — are the project's own, and
 * replacing them loses words no release ever wrote (`docs/runtime/update-boundary.md`).
 * So this run writes the machinery onto the update branch and touches no definition.
 * What the release changed in the definitions is shown in the pull request's body, as
 * a diff computed from the two release archives alone (`lib/definition-diff.ts`), and
 * adopting any of it is the project's own change.
 *
 * ## Why the push reads""")
rep("resolver has committed onto that branch","person has committed onto that branch")
rep("The release's machinery is written over this tree\n * (`lib/update-apply.ts`) and its definitions are merged beside it\n * (`lib/stacked-update.ts`); the one question","The release's machinery is written over this tree\n * (`lib/update-apply.ts`); the one question")
rep(" and a definition that differs is\n * merged, which is a second branch rather than a stop.\n","\n")
open(p,"w").write(s)
