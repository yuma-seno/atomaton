import re,os
def sub(p,old,new,count=1):
    s=open(p).read()
    assert s.count(old)==count,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
for f in ['src/workflows/atomaton-release.wac.ts','src/entrypoints/machinery/release-pr.ts','src/entrypoints/machinery/release-pr.test.ts','tests/contract/release-workflow.test.ts']:
    os.remove(f)

p='src/domain/delivery/auto-merge.ts'
s=open(p).read()
a=s.index('/** What the caller knows that the pull request cannot say')
b=s.index('/** The pull request, as the eligibility reads it. */')
s=s[:a]+s[b:]
a=s.index('interface AutoMergeKind {')
b=s.index('export type AutoMergeEligibility =')
s=s[:a]+'''/**
 * No kind carries a file check: the job that writes the provenance status has judged the
 * files of the head it vouches for, and a push drops the status.
 */
export const AUTO_MERGE_KINDS: Readonly<Record<string, AutoMergeToken>> = {
  release: "workflow",
  update: "update",
};

'''+s[b:]
s=s.replace('export function autoMergeEligibility(facts: AutoMergeFacts, params: AutoMergeParams): AutoMergeEligibility {','export function autoMergeEligibility(facts: AutoMergeFacts): AutoMergeEligibility {')
s=s.replace('''  const kind = Object.hasOwn(AUTO_MERGE_KINDS, kindName) ? AUTO_MERGE_KINDS[kindName] : undefined;
  if (kind === undefined)''','''  const token = Object.hasOwn(AUTO_MERGE_KINDS, kindName) ? AUTO_MERGE_KINDS[kindName] : undefined;
  if (token === undefined)''')
s=s.replace('''  const problem = kind.filesProblem(facts, params);
  if (problem !== "") return refuse(problem);
  return { ok: true, kind: kindName, token: kind.token };''','''  return { ok: true, kind: kindName, token };''')
s=s.replace('''import { pathClaimedBy } from "./path-patterns.ts";
import type { MergeDecision } from "../machinery/final-verdict.ts";

''','')
s=s.replace('''(the release
 * bumps `package.json`, the update''','''(a release
 * bumps a version, the update''')
s=s.replace('''`PROVENANCE_CREATOR`; and the kind's own file check passes. CI green on the head is''','''`PROVENANCE_CREATOR`. CI green on the head is''')
s=s.replace("  /** Every changed path, or undefined when the list could not be read. */\n  readonly changedPaths: readonly string[] | undefined;\n","")
open(p,'w').write(s)

p='src/entrypoints/machinery/auto-merge.ts'
sub(p,'import { loadConfig } from "../../adapters/runner/config.ts";\n','')
sub(p,'const kind = kindName !== undefined','const kindToken = kindName !== undefined')
sub(p,'if (kind?.token === "update") {','if (kindToken === "update") {')
s=open(p).read()
a=s.index("    // An update's verdict (`updateMergeVerdict`)")
b=s.index("    throwOnFailure: (message) => {\n      handBack")
s=s[:a]+s[b:]
open(p,'w').write(s)

p='src/entrypoints/machinery/merge-pr.ts'
s=open(p).read()
s=re.sub(r'import \{ loadConfig \}[^\n]*\n','',s)
s=re.sub(r'    // The same list the release workflow[^\n]*\n    autoMerge:[^\n]*\n','',s)
open(p,'w').write(s)

p='src/adapters/github/merge-execution.ts'
sub(p,'  type AutoMergeParams,\n','')
s=open(p).read()
a=s.index('  /**\n   * What the auto-merge kinds need from the caller')
b=s.index('  /**\n   * What to do when a read fails hard enough')
s=s[:a]+s[b:]
s=s.replace('      request.autoMerge ?? { releasePaths: [] },\n','')
s=s.replace('  params: AutoMergeParams,\n','')
s=s.replace("on the head, the kind's files)","on the head)")
open(p,'w').write(s)

p='src/adapters/github/merge-signals.ts'
sub(p,"""   * What the pull request says of itself and which files it changes, from the same read
   * as the verdict.""","""   * What the pull request says of itself, from the same read as the verdict.""")
sub(p,"""reads them. `changedPaths` is undefined when the list could not be read.""","""reads it.""")
sub(p,"  changedPaths: string[] | undefined;\n","")
sub(p,"      changedPaths: changed.problem ? undefined : changed.files.map((file) => file.path),\n","")

p='src/workflows/actions/machinery-checkout.ts'
s=open(p).read()
a=s.index('export function defaultBranchCheckout(')
b=s.index('\n}\n',a)+3
s=s[:a]+'''export function defaultBranchCheckout(name: string): ActionsCheckoutV4 {
  return new ActionsCheckoutV4({ name, with: { ref: DEFAULT_BRANCH_REF } });
}
'''+s[b:]
open(p,'w').write(s)

p='src/domain/delivery/deliverable-integrity.ts'
sub(p,"""    // `command` and `paths` are checked for shape by `configProblems` below: the
    // rule is about the value, not about the key's name.
    release: { children: { bump: { children: { command: null, paths: null } } } },
""","")
s=open(p).read()
a=s.index('  // ── release.bump ──')
b=s.index('  // ── labels ──',a)
s=s[:a]+s[b:]
open(p,'w').write(s)

p='src/domain/delivery/declared-config.ts'
s=open(p).read()
a=s.index('  /**\n   * How a release changes the version')
b=s.index("  /**\n   * What to do when the token's remaining API quota")
s=s[:a]+s[b:]
open(p,'w').write(s)

p='src/content/config.yaml'
s=open(p).read()
a=s.index('# How a release changes the version --')
b=s.index('# The agents a workflow starts when no issue',a)
s=s[:a]+s[b:]
open(p,'w').write(s)

p='.github/atomaton/config.yaml'
s=open(p).read()
a=s.index('# How a release changes the version. The release workflow')
b=s.index('# How a merged change ships.',a)
s=s[:a]+s[b:]
open(p,'w').write(s)
