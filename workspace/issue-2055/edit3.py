import pathlib
def sub(p, a, b, n=1):
    f = pathlib.Path(p); s = f.read_text()
    assert s.count(a) == n, (p, a, s.count(a))
    f.write_text(s.replace(a, b))
E = "src/adapters/github/merge-execution.ts"
sub(E, "  refs: PullRequestRefs;\n  readiness: MergeReadiness;\n", "  refs: PullRequestRefs;\n  /** With `merged`: the comments the verdict read, for the hand-off not to read them again. */\n  comments?: MergeInput[\"comments\"];\n  readiness: MergeReadiness;\n")
sub(E, "  const { standing, declared, refs } = mergeInputOn(repo, number, request.throwOnFailure);", "  const { standing, declared, refs, comments } = mergeInputOn(repo, number, request.throwOnFailure);")
sub(E, 'stage: "merged", detail: "", ...(branchRemains ? { branchRemains } : {}) };', 'stage: "merged", detail: "", ...(comments ? { comments } : {}), ...(branchRemains ? { branchRemains } : {}) };')
s = pathlib.Path(E).read_text()
import re
m = re.search(r'import \{([^}]*)\} from "\./merge-standing\.ts";', s)
names = [x.strip() for x in m.group(1).split(",") if x.strip()]
if not any(n.endswith("MergeInput") for n in names):
    s = s[:m.start()] + 'import { ' + ", ".join(names + ["type MergeInput"]) + ' } from "./merge-standing.ts";' + s[m.end():]
    pathlib.Path(E).write_text(s)

P = "src/adapters/post-merge.ts"
sub(P, "  onClosed: (issue: number) => void;\n}\n", """  onClosed: (issue: number) => void;
  /**
   * The pull request's body and comments, from a caller that read them to decide the merge
   * it has just made. The hand-off's tags are written when the pull request is opened and
   * handed over, not in the seconds a merge takes. Absent, they are read here.
   */
  read?: { body: string; comments: readonly Comment[] };
}
""")
sub(P, "  // The node that was just merged, read now — its thread, then the statement it was\n  // opened with (#1149). Both tags are read out of the prose (#304).\n  const word = mergedNodeOn(repo, number, (why) => {\n    throw new Error(why);\n  });",
"""  // The node that was just merged — its thread, then the statement it was opened with
  // (#1149). Both tags are read out of the prose (#304).
  const word = request.read
    ? mergedNodeWord(handoffBodies(request.read.comments, request.read.body))
    : mergedNodeOn(repo, number, (why) => {
        throw new Error(why);
      });""")
s = pathlib.Path(P).read_text()
s = re.sub(r'import \{[^}]*mergedNodeOn[^}]*\} from "\./github/merged-node\.ts";', 'import { handoffBodies, mergedNodeOn, mergedNodeWord } from "./github/merged-node.ts";\nimport type { Comment } from "./github/comment-list.ts";', s)
pathlib.Path(P).write_text(s)

G = "src/entrypoints/tools/mcp/lib/github/merge.ts"
sub(G, "    ending: endingIdentity(),\n    onClosed: (issue) => resumeWaiters(REPO, issue),\n  });\n  return JSON.stringify({ merged: true", """    ending: endingIdentity(),
    onClosed: (issue) => resumeWaiters(REPO, issue),
    ...(execution.comments ? { read: { body: execution.refs.body, comments: execution.comments } } : {}),
  });
  return JSON.stringify({ merged: true""")
