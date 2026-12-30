def sub(p,a,b):
    s=open(p).read()
    assert s.count(a)==1,(p,a,s.count(a))
    open(p,'w').write(s.replace(a,b))
p='src/domain/work/thread.ts'
sub(p,' * `guard-comment-during-run.ts` is what acts on the answer. It used to read the',' * `guard-comment-during-run.ts` acts on the answer, as `standNode` gives it. It used to read the')
sub(p,"""   * Whether a person's comment arriving after the whole thread would be removed: a claim is
   * open, or `requestOf` says the newest request waits for an agent within the stale-ask
   * grace. Nothing but those two decides the guard.
""","""   * Whether the thread alone leaves the turn with an agent: a claim is open, or `requestOf`
   * says the newest request waits for an agent within the stale-ask grace.
""")
sub(p,"""   * The guard is the reader of this answer, and the answer is
   * the whole rule: a comment is removed exactly when the holder is not a person. The
   * claim outranks""","""   * This is the thread's word alone: it does not ask whether the claim's run is still
   * there, which `standNode` does before the guard acts. The claim outranks""")
sub(p,"""    // A claim outranks the newest event. The guard does not read this — it reads `agentTurn`.
""","""    // A claim outranks the newest event.
""")
sub(p,"""    // The guard's answer for a comment arriving now: a claim is open, or the newest request
    // waits""","""    // A claim is open, or the newest request
    // waits""")
p='src/adapters/github/thread.ts'
sub(p,"""judgement `domain/work/stale-lock.ts` makes, the same `lockVerdict` the guard
 * reads and the claim path (claim-turn's dead-claim exception) applies:""","""judgement `domain/work/stale-lock.ts` makes, the same `lockVerdict` the claim
 * path (claim-turn's dead-claim exception) applies:""")
p='src/entrypoints/machinery/claim-turn.ts'
sub(p,"and the guard's shaping reads it as the ball being with an agent.","and `standNode` reads it, while the run lives, as the ball being with an agent.")
sub(p,"The guard's shaping reads\n * the ball from an open claim","`standNode` reads\n * the ball from an open claim")
sub(p,"Same read the guard makes\n","Same read `standNode` is given\n")
p='src/domain/work/stale-lock.test.ts'
sub(p,"The one judgement the dispatch hold, the claim path and the guard share","The one judgement the dispatch hold and the claim path share")
sub(p,"""one writes an ending, one ignores a dead claim, one
 * stops deleting — so""","""one writes an ending, one ignores a dead
 * claim — so""")
sub(p,"an\n * unreadable run must never come back as `stale`, because that is a live run's comments\n * deleted and a live run's node handed","an\n * unreadable run must never come back as `stale`, because that is a live run's node handed") if False else None
sub(p,'''describe("the verdict the guard reads, `lockVerdict === 'release'`", () => {
  // The guard keeps a person's comment exactly when the verdict below says release. The
  // park cases here are the guard's too, since the outside sweep that used to be the
  // only park releaser is gone and the read is where a missed park recovers. The
  // detailed park matrix lives in the describes above; these pin the shapes the guard
  // acts on.''','''describe("when a hold is released, `lockVerdict === 'release'`", () => {
  // The park cases belong here too: the outside sweep that used to be the only park
  // releaser is gone, and the read is where a missed park recovers. The detailed park
  // matrix lives in the describes above.''')
sub(p,"a finished run's standing claim is released, so the guard keeps the comment","a finished run's standing claim is released")
sub(p,"// The guard's whole safety margin: the two answers it must never delete on.","// The safety margin: neither answer may release the node.")
p='src/entrypoints/machinery/guard-comment-during-run.test.ts'
sub(p,''' * The guard reads the node's comments — never the body, which cannot race a run — and
 * folds them into "whose turn is it". The body rule stays in the fixture so that a
 * reintroduced body read either answers harmlessly or is caught by the assertions; the
 * fold itself is tested in `domain/work/thread.test.ts`.''',''' * The guard asks `standNode` whose turn it is, and `domain/work/node-standing.ts` is
 * tested on its own. The body rule stays in the fixture so that a reintroduced body read
 * either answers harmlessly or is caught by the assertions.''')
