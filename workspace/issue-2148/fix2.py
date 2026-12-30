exec(open('/tmp/atomaton-workspace/edit.py').read())
M='src/entrypoints/machinery/'
T=M+'lib/lost-wake.ts'
sub(T,'    if (leftFrozen(repo, number, "waking")) return undefined;\n','')
sub(T,'import { leftFrozen } from "../../../adapters/github/freeze-gate.ts";\n','')
sub(T,'  return outcome === "dispatched" ? "redispatched" : "refused";\n','  // A freeze is not a refusal the patrol counts.\n  if (outcome === "refused-frozen") return undefined;\n  return outcome === "dispatched" ? "redispatched" : "refused";\n')
T=M+'auto-merge.ts'
sub(T,'  if (leftFrozen(repo, number, "queueing")) return;\n','')
T=M+'resume-waiting-issue.ts'
sub(T,'''    const notify = resolveNotify(repo, waiting);
''','''    // The workflow asked about the closed issue only. The patrol takes this up after the freeze.
    if (leftFrozen(repo, waiting, "handing over")) return "nothing";
    const notify = resolveNotify(repo, waiting);
''')
sub(T,'import { heldFromAutoWake, parkedAwaiting } from "../../adapters/github/awaited-issues.ts";\n','import { heldFromAutoWake, parkedAwaiting } from "../../adapters/github/awaited-issues.ts";\nimport { leftFrozen } from "../../adapters/github/freeze-gate.ts";\n')
T=M+'resume-subtree.ts'
sub(T,'''    } else if (!node.running) {''','''    } else if (!node.running && !leftFrozen(repo, node.number, "restoring the wait on")) {''')
sub(T,'import { commentOn } from "../../adapters/github/comments.ts";\n','import { commentOn } from "../../adapters/github/comments.ts";\nimport { leftFrozen } from "../../adapters/github/freeze-gate.ts";\n')
T=M+'close-with-remove-branch.ts'
sub(T,'''  const running: number[] = [];
''','''  // The workflow asked about this issue and what is above it. Ahead of the running check,
  // whose way out is a `!stop`, and a newer stop lifts a freeze.
  const frozen = new Set<number>();
  for (const node of tree) {
    const freeze = freezeOn(repo, node.number);
    if (freeze.kind === "unknown") refuse({ kind: "unreadable", detail: freeze.why }, true);
    else if (freeze.kind === "frozen") frozen.add(freeze.node);
  }
  if (frozen.size > 0) refuse({ kind: "frozen", nodes: [...frozen] }, false);

  const running: number[] = [];
''')
sub(T,'import { branchesRemovedNotice, closeWithRemoveBranchRefusal } from "../../domain/work/close-readiness.ts";\n','import { branchesRemovedNotice, closeWithRemoveBranchRefusal } from "../../domain/work/close-readiness.ts";\nimport { freezeOn } from "../../adapters/github/freeze-gate.ts";\n')
sub(T,' * Refused, with a comment saying why and nothing touched: on a pull request, and while a\n',' * Refused, with a comment saying why and nothing touched: on a pull request, over a tree\n * with a freeze in it, and while a\n')
T='src/domain/work/close-readiness.ts'
sub(T,'''    | { readonly kind: "running"; readonly nodes: readonly number[] }
    | { readonly kind: "unreadable"''','''    | { readonly kind: "running"; readonly nodes: readonly number[] }
    | { readonly kind: "frozen"; readonly nodes: readonly number[] }
    | { readonly kind: "unreadable"''')
sub(T,'''    case "unreadable":
      return `${head}: ${why.detail}. Nothing was deleted''','''    case "frozen":
      return (
        `${head}: ${why.nodes.map((n) => `#${n}`).join(", ")} is under a freeze, and nothing in a frozen tree is changed. ` +
        "Comment it again once the freeze is lifted."
      );
    case "unreadable":
      return `${head}: ${why.detail}. Nothing was deleted''')
T=M+'dispatch-agent.ts'
sub(T,'''    const why =
      outcome === "unidentified"''','''    // Held too: the freeze is meant, and the request stays open for after it.
    if (outcome === "refused-frozen") {
      console.error(`::notice::${agent} was named by the verdict on ${type} #${number} but no run was started: it is frozen.`);
      return;
    }
    const why =
      outcome === "unidentified"''')

# tests
T=M+'resume-waiting-issue.test.ts'
s=open(T).read()
