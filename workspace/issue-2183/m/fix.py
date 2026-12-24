def rep(p,a,b):
    s=open(p).read(); assert s.count(a)==1,(p,a); open(p,'w').write(s.replace(a,b))
p='src/entrypoints/machinery/merge-queue.ts'
rep(p,'''  | { readonly kind: "moved" }
''','''  | { readonly kind: "moved" }
  /** The gate allowed the merge and GitHub did not make it. */
  | { readonly kind: "refused"; readonly detail: string }
''')
rep(p,'  /** Merges `head` and no other. Throws when GitHub refuses a merge the gate allowed. */\n','  /** Merges `head` and no other. */\n')
rep(p,'''  const attempt = ports.merge(pull.number, pull.head);
''','''  let attempt = ports.merge(pull.number, pull.head);
  // Asked once more: a base that moved between the verdict and the merge reads as `behind` now.
  if (attempt.kind === "refused") attempt = ports.merge(pull.number, pull.head);
  // Left in the queue, a pull request GitHub keeps refusing would stop everything behind it.
  if (attempt.kind === "refused") return leaveToPerson(ports, pull.number, attempt.detail);
''')
p='src/entrypoints/machinery/lib/merge-queue-ports.ts'
rep(p,'if (execution.stage === "refused") throw new Error(execution.detail);','if (execution.stage === "refused") return { kind: "refused", detail: execution.detail };')
p='src/entrypoints/machinery/merge-queue.test.ts'
rep(p,'''  test("an update carries the approval, validates once and stops", async () => {''','''  test("a merge GitHub keeps refusing goes to a person, and the next one is merged", async () => {
    const { ports, log, records } = fake(2);
    const merge = ports.merge;
    ports.merge = (n, head) => (n === 1 ? { kind: "refused", detail: "not allowed" } : merge(n, head));
    await advance(ports, "main");
    expect(log).toEqual(["person 1", "merge 2", "after 2"]);
    expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
  });

  test("a merge refused once is judged again and merged", async () => {
    const { ports, log } = fake(1);
    const merge = ports.merge;
    let refusals = 1;
    ports.merge = (n, head) => (refusals-- > 0 ? { kind: "refused", detail: "base branch was modified" } : merge(n, head));
    await advance(ports, "main");
    expect(log).toEqual(["merge 1", "after 1"]);
  });

  test("an update carries the approval, validates once and stops", async () => {''')
