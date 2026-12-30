exec(open('/tmp/atomaton-workspace/edit.py').read())
sub('src/adapters/github/start-chain.ts','function holdMarksOn(repo: string, number: number): HoldMarks','export function holdMarksOn(repo: string, number: number): HoldMarks')
F='src/adapters/github/freeze-gate.ts'
sub(F,'import { readStartChain } from "./start-chain.ts";','import { holdMarksOn, readStartChain } from "./start-chain.ts";')
sub(F,'''export function freezeOn(repo: string, number: number): FreezeState {''','''/** The freeze on `number`'s own thread, for a caller walking a tree whose top it has asked about. */
export function freezeOnThread(repo: string, number: number): FreezeState {
  const marks = holdMarksOn(repo, number);
  if (marks === "unreadable") return { kind: "unknown", why: `could not read the thread on #${number}` };
  return treeHold([{ number, ...marks }]).kind === "frozen" ? { kind: "frozen", node: number } : { kind: "clear" };
}

export function freezeOn(repo: string, number: number): FreezeState {''')
C='src/entrypoints/machinery/close-with-remove-branch.ts'
sub(C,'import { freezeOn }','import { freezeOnThread }')
sub(C,'''  const frozen = new Set<number>();
  for (const node of tree) {
    const freeze = freezeOn(repo, node.number);
    if (freeze.kind === "unknown") refuse({ kind: "unreadable", detail: freeze.why }, true);
    else if (freeze.kind === "frozen") frozen.add(freeze.node);
  }
  if (frozen.size > 0) refuse({ kind: "frozen", nodes: [...frozen] }, false);
''','''  const frozen: number[] = [];
  for (const node of tree) {
    const freeze = freezeOnThread(repo, node.number);
    if (freeze.kind === "unknown") refuse({ kind: "unreadable", detail: freeze.why }, true);
    else if (freeze.kind === "frozen") frozen.push(node.number);
  }
  if (frozen.length > 0) refuse({ kind: "frozen", nodes: frozen }, false);
''')
sub('src/entrypoints/machinery/auto-merge.test.ts','expect(commented(calls)).toBe("");\n  });\n\n  // The queue','expect(commented(calls)).toBeUndefined();\n  });\n\n  // The queue') if False else None
p='src/entrypoints/machinery/auto-merge.test.ts'
s=open(p).read()
i=s.index('a frozen pull request is not handed'); j=s.index('expect(commented(calls)).toBe("");',i)
s=s[:j]+'expect(commented(calls)).toBeUndefined();'+s[j+len('expect(commented(calls)).toBe("");'):]
open(p,'w').write(s)
