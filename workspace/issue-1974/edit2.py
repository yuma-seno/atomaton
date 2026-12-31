import re,sys
def sub(path, old, new, count=1):
    s=open(path).read()
    n=s.count(old)
    if n!=count: sys.exit(f"{path}: expected {count} of {old[:80]!r}, got {n}")
    open(path,'w').write(s.replace(old,new))

p='adapters/github/thread.ts'
sub(p,'import { gh, ghRead, mustSucceed } from "./gh.ts";\n','import type { Fresh, NodeRef } from "./fresh.ts";\nimport { gh, ghRead, mustSucceed } from "./gh.ts";\n')
s=open(p).read()
s+='''
/*
 * The three reads a dispatch writes from, as views (see `fresh.ts`).
 */

function viewOf<T extends object>(repo: string, number: string | number, read: T): Fresh<NodeRef & T> {
  return { ...read, repo, number: String(number), fresh: true };
}

export function restandDispatchMarker(...args: Parameters<typeof checkDispatchMarker>): Fresh<NodeRef & MarkerCheck> {
  return viewOf(args[0], args[1], checkDispatchMarker(...args));
}

export function restandAskState(...args: Parameters<typeof isAskSuperseded>): Fresh<NodeRef & ReturnType<typeof isAskSuperseded>> {
  return viewOf(args[0], args[1], isAskSuperseded(...args));
}

export function restandThreadRequest(repo: string, number: string | number): Fresh<NodeRef & ThreadRequestRead> {
  return viewOf(repo, number, readThreadRequest(repo, number));
}
'''
open(p,'w').write(s)

p='adapters/actions/dispatch.ts'
# refusals
sub(p,'''function refuseClosedTarget(
  d: RunnerDispatch,
''','''function refuseClosedTarget(
  d: RunnerDispatch,
  seen: Fresh<NodeRef>,
''')
sub(p,'rewriteRefusedDirective(d, d.markerCommentId, d.directive, notice);\n    log(','rewriteRefusedDirective(seen, d, d.markerCommentId, d.directive, notice);\n    log(')
sub(p,'''    const { code, stdout, stderr } = gh(
      "issue", "comment", String(d.number), ...(d.repo ? ["--repo", d.repo] : []), "--body", body,
    );
    // A warning''','''    const { code, stdout, stderr } = postRefusal(seen, d, body);
    // A warning''')
sub(p,'''/** Turn a directive's marker into''','''/** A refusal a read of the node decided, on that node. Without `--repo` where the caller named none. */
function postRefusal(seen: Fresh<NodeRef>, d: RunnerDispatch, body: string): RunResult {
  return gh("issue", "comment", seen.number, ...(d.repo ? ["--repo", d.repo] : []), "--body", body);
}

/** Turn a directive's marker into''')
sub(p,'''function rewriteRefusedDirective(d: RunnerDispatch, markerId: string | number, directive: string, notice: string): void {''','''function rewriteRefusedDirective(
  seen: Fresh<NodeRef>,
  d: RunnerDispatch,
  markerId: string | number,
  directive: string,
  notice: string,
): void {''')
sub(p,'''  const path = `repos/${repoOf(d)}/issues/comments/${markerId}`;
  const patched = gh("api", path, "--method", "PATCH", "-f", `body=${body}`);
  if (patched.code''','''  const patched = updateCommentFromView(seen, markerId, body);
  if (patched.code''')
sub(p,'''function refuseBusyTarget(
  d: RunnerDispatch,
''','''function refuseBusyTarget(
  d: RunnerDispatch,
  seen: Fresh<NodeRef>,
''')
sub(p,'rewriteRefusedDirective(d, d.markerCommentId, d.directive, notice);\n  } else','rewriteRefusedDirective(seen, d, d.markerCommentId, d.directive, notice);\n  } else')
sub(p,'''    const posted = gh("issue", "comment", String(d.number), ...(d.repo ? ["--repo", d.repo] : []), "--body", body);
    if (posted.code''','''    const posted = postRefusal(seen, d, body);
    if (posted.code''')
# marker
sub(p,'function postDispatchMarker(d: RunnerDispatch): string | undefined {','function postDispatchMarker(seen: Fresh<NodeRef>, d: RunnerDispatch): string | undefined {')
sub(p,'''  const { code, stdout, stderr } = gh(
    "api",
    `repos/${repoOf(d)}/issues/${d.number}/comments`,
    "--method",
    "POST",
    "-f",
    `body=${body}`,
    "--jq",
    ".id",
  );
  if (code !== 0) {''','''  const { code, stdout, stderr } = commentFromViewWithId(seen, body);
  if (code !== 0) {''')

# ordering check
sub(p,'''  ownMarker: boolean,
): "refused-outstanding" | "refused-peer" | "unconfirmed" | undefined {''','''  ownMarker: boolean,
  /** The read the dispatch is going by where the check cannot run. */
  started: Fresh<NodeRef>,
): "refused-outstanding" | "refused-peer" | "unconfirmed" | Fresh<NodeRef> {''')
sub(p,'''  const removeMarker = (): void => {
    if (markerId === undefined) return;
    gh("api", "--method", "DELETE", `repos/${repoPath}/issues/comments/${markerId}`);
  };
''','''  // Taking this dispatch's own marker back after a read or a post failed: no view decides it.
  const takeBackMarker = (): void => {
    if (markerId === undefined) return;
    gh("api", "--method", "DELETE", `repos/${repoPath}/issues/comments/${markerId}`);
  };
  const removeMarker = (seen: Fresh<NodeRef>): void => {
    if (markerId !== undefined) deleteCommentFromView(seen, markerId);
  };
''')
sub(p,'''    return undefined;
  }

  // Widening, like `ghRead`''','''    return started;
  }

  // Widening, like `ghRead`''')
sub(p,'let check: MarkerCheck | undefined;','let check: ReturnType<typeof restandDispatchMarker> | undefined;')
sub(p,'check = checkDispatchMarker(repoPath,','check = restandDispatchMarker(repoPath,')
sub(p,'''      removeMarker();
      log(`${d.context}: could not read''','''      takeBackMarker();
      log(`${d.context}: could not read''',2)
sub(p,'const reposted = postDispatchMarker(d);','const reposted = postDispatchMarker(check ?? started, d);')
sub(p,'const again = checkDispatchMarker(','const again = restandDispatchMarker(')
sub(p,'''            removeMarker();
            // The first marker carrying''','''            removeMarker(again);
            // The first marker carrying''')
sub(p,'if (again.carried === undefined || String(again.carried) === markerId) return undefined;\n            gh("api", "--method", "DELETE", `repos/${repoPath}/issues/comments/${reposted}`);',
 'if (again.carried === undefined || String(again.carried) === markerId) return again;\n            deleteCommentFromView(again, reposted);')
sub(p,'''    removeMarker();
    return refuseUnconfirmed(''','''    takeBackMarker();
    return refuseUnconfirmed(''')
sub(p,'''  if (check.carried !== undefined) {
    removeMarker();''','''  if (check.carried !== undefined) {
    removeMarker(check);''')
s=open(p).read()
a=s.index('function refuseOutstandingRequest(')
b=s.index('function refuseUnconfirmed(')
body=s[a:b]
head,sep,tail=body.partition('  if (check.peer !== undefined) {')
tail=tail.replace('return undefined;','return check;')
tail=tail.replace('removeMarker();','removeMarker(check);')
s=s[:a]+head+sep+tail+s[b:]
open(p,'w').write(s)
