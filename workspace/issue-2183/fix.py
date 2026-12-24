def sub(p,old,new):
    s=open(p).read()
    assert s.count(old)==1,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
X='src/adapters/github/merge-execution.ts'
sub(X,'''  token?: UpdateToken;
  /**
   * What the auto-merge''','''  token?: UpdateToken;
  /**
   * The only head that may be merged, for a caller acting on something recorded on one
   * commit. A pull request found at another head is refused, whatever its verdict.
   */
  expectedHead?: string;
  /**
   * What the auto-merge''')
sub(X,'''  stage: "not-ready" | "refused" | "merged";
''','''  stage: "not-ready" | "refused" | "merged";
  /** Set on a refusal because the head is not `expectedHead`. */
  headMoved?: true;
''')
sub(X,'''  const verdict = verdictOn(standing);
  const readiness = decideMergeReadiness(standing, declared, actor);
  if''','''  const verdict = verdictOn(standing);
  const readiness = decideMergeReadiness(standing, declared, actor);
  // Ahead of the verdict, which would be about a commit the caller did not ask for.
  if (request.expectedHead !== undefined && refs.headRefOid !== request.expectedHead) {
    const detail = `#${number} is at ${refs.headRefOid}, not ${request.expectedHead}`;
    log(`refusing #${number} (as ${actor}): ${detail}`);
    return { standing, declared, refs, readiness, stage: "refused", headMoved: true, detail };
  }
  if''')
M='src/entrypoints/machinery/merge-queue.ts'
sub(M,'import type { Blocker }','import type { DispatchOutcome } from "../../adapters/actions/dispatch.ts";\nimport type { Blocker }')
sub(M,'''  | { readonly kind: "merged" }
  | { readonly kind: "not-ready"''','''  | { readonly kind: "merged" }
  /** The head is no longer the approved one, so nothing was merged. */
  | { readonly kind: "moved" }
  | { readonly kind: "not-ready"''')
sub(M,'''  /** Throws when GitHub refuses a merge the gate allowed. */
  merge(number: number): MergeAttempt;''','''  /** Merges `head` and no other. Throws when GitHub refuses a merge the gate allowed. */
  merge(number: number, head: string): MergeAttempt;''')
sub(M,'''  returnToAuthor(pull: OpenPull, why: string): void;''','''  /** Asks the agent that opened it to take the pull request up again. */
  startAuthor(pull: OpenPull, why: string): DispatchOutcome | "no-author";''')
sub(M,'''  const attempt = ports.merge(pull.number);''','''  const attempt = ports.merge(pull.number, pull.head);
  if (attempt.kind === "moved") {
    // As with "drop" below: the new head carries no approval.
    ports.handToPerson(pull.number, "the branch moved after it was approved");
    return true;
  }''')
sub(M,'''    ports.returnToAuthor(pull, reason);
    ports.writeStatus''','''    const started = ports.startAuthor(pull, reason);
    // Anything but a run known to be coming would leave it in nobody's turn once the
    // approval is withdrawn. A peer's dispatch is that run.
    if (started !== "dispatched" && started !== "refused-peer") {
      ports.handToPerson(pull.number, `${reason}; its author was not started (${started})`);
    }
    ports.writeStatus''')
P='src/entrypoints/machinery/lib/merge-queue-ports.ts'
sub(P,'''    merge: (number) => {''','''    merge: (number, head) => {''')
sub(P,'''        actor: "agent",
''','''        actor: "agent",
        expectedHead: head,
''')
sub(P,'''      if (execution.stage === "refused") throw''','''      if (execution.headMoved) return { kind: "moved" };
      if (execution.stage === "refused") throw''')
s=open(P).read()
a=s.index('    returnToAuthor:'); b=s.index('    handToPerson,\n  };')
s=s[:a]+'''    startAuthor: (pull, why) => {
      const agent = acceptedAddressee(agentResolver()(OPENED_BY.exec(pull.body)?.[1] ?? ""));
      if (agent === undefined) return "no-author";
      return dispatchReturnedPullRequest(repo, pull.number, addresseeName(agent), why);
    },
'''+s[b:]
open(P,'w').write(s)
D='src/adapters/actions/dispatch-targets.ts'
s=open(D).read()
a=s.index('/** The merge queue gives a pull request back'); b=s.index('function dispatchDirective(')
fn=s[a:b]
s=s[:a]+s[b:]
# above dispatchDirective's own doc comment
c=s.rindex('\n/**',0,a)+1
s=s[:c]+fn+s[c:]
open(D,'w').write(s)
T='src/entrypoints/machinery/merge-queue.test.ts'
sub(T,'''    returnToAuthor: (p) => void log.push(`author ${p.number}`),''','''    startAuthor: (p) => {
      log.push(`author ${p.number}`);
      return "dispatched";
    },''')
sub(T,'''  test("a failure midway''','''  test("a head that moved after the queue was read is not merged", async () => {
    const { ports, log } = fake(2);
    const asked: string[] = [];
    const merge = ports.merge;
    ports.merge = (n, head) => {
      asked.push(head);
      return n === 1 ? { kind: "moved" } : merge(n, head);
    };
    await advance(ports, "main");
    expect(asked).toEqual([sha(1), sha(2)]);
    expect(log).toEqual(["person 1", "merge 2", "after 2"]);
  });

  test.each(["no-author", "failed", "refused-busy", "refused-unreadable", "refused-outstanding", "refused-closed", "unconfirmed"] as const)(
    "a returned pull request goes to a person when its author is not started: %s",
    async (outcome) => {
      const { ports, log, statuses } = fake(1, { 1: ["checks-failing"] });
      ports.startAuthor = () => outcome;
      await advance(ports, "main");
      expect(log).toEqual(["person 1"]);
      expect(statuses.get(sha(1))![0]!.description).toStartWith("withdrawn:");
    },
  );

  test("a peer's dispatch of the author is enough", async () => {
    const { ports, log } = fake(1, { 1: ["checks-failing"] });
    ports.startAuthor = () => "refused-peer";
    await advance(ports, "main");
    expect(log).toEqual([]);
  });

  test("a failure midway''')
