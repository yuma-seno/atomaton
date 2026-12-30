import re
p='src/entrypoints/machinery/request-stop.ts'
s=open(p).read()
def rep(a,b,c=1):
    global s
    assert s.count(a)==c,(a,s.count(a))
    s=s.replace(a,b)

rep('''/**
 * The receipt, as the person who typed `/stop` will read it.''' if '''/**
 * The receipt, as the person who typed `/stop` will read it.''' in s else '''/**
 * The receipt, as''', '''/**
 * The comment that ends a claim whose run is over, on a node this stop told nothing else.
 *
 * No run is there to hear a stop, and `standNode` answers that the node is a person's, so
 * the stop posts nothing on it. Without a record the patrol reads a run that died and
 * starts the work again, and `!resume` does not count the node as one a stop held.
 */
export function deadClaimNotice(claim: { ask: number; run: number }, agent: string): string {
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    ENDED_TAG.write({ verb: "stopped", answers: claim.ask, run: claim.run }),
    agent === ""
      ? "Atomaton: stopped. Nothing is running here now."
      : `Atomaton: stopped. Nothing is running here now. Comment \\`/${agent}\\` to start it again.`,
  ].join("\\n");
}

/**
 * The receipt, as the person who typed `/stop` will read it.''' if '''/**
 * The receipt, as the person who typed `/stop` will read it.''' in s else None)

rep('''  waiting: Request | undefined;
}''','''  waiting: Request | undefined;
  /** An open claim that is no park's. Whether its run is over is asked at the release. */
  claim: { ask: number; run: number; agent: string } | undefined;
}''')
rep('''  return { park, parkedAgent, stranded, waiting };''','''  const dead =
    claim === undefined || park !== undefined
      ? undefined
      : { ask: claim.ask, run: claim.run, agent: mostRecentAgentOn(repo, number, list) };

  return { park, parkedAgent, stranded, waiting, claim: dead };''')
rep('''function releaseNode(repo: string, number: number, waits: Waits, liveRuns: () => LiveRunListing): boolean {
  const { park, parkedAgent, stranded, waiting } = waits;''','''function releaseNode(
  repo: string,
  number: number,
  waits: Waits,
  liveRuns: () => LiveRunListing,
  /** The reading of runs the tree was judged with, so a claim's run is not asked about twice. */
  liveRun: LiveRun,
  /** Whether this stop has already left its tag on the node. */
  told: boolean,
): boolean {
  const { park, parkedAgent, stranded, waiting, claim } = waits;''')
rep('''  // The park and the stranded ask carry their own ending comment''','''  // A run that is still going ends its own turn, and needs no stop written for it.
  if (claim !== undefined && !told) {
    try {
      if (liveRun([claim.run]) === undefined && !commentOn(repo, number, deadClaimNotice(claim, claim.agent))) {
        console.error(`::error::could not leave the stop on #${number}, so the patrol may start its work again`);
        ok = false;
      }
    } catch (e) {
      console.error(`::error::could not read run ${claim.run}, so whether the stop has to be left on #${number} is unknown: ${e}`);
      ok = false;
    }
  }

  // The park and the stranded ask carry their own ending comment''')
rep('''      if (!releaseNode(repo, node, readWaits(repo, node, liveRuns), liveRuns)) failed = true;''','''      const waits = readWaits(repo, node, liveRuns);
      if (!releaseNode(repo, node, waits, liveRuns, liveRun, result.stopped.includes(node))) failed = true;''')
rep('''  if (!releaseNode(repo, root, rootWaits, liveRuns)) failed = true;''','''  // The receipt carries the tag, and so does the bare request a quiet one leaves.
  const rootTold = result.root === "posted" || result.stopped.includes(root);
  if (!releaseNode(repo, root, rootWaits, liveRuns, liveRun, rootTold)) failed = true;''')
s=re.sub(r'(import [^\n]*rememberingRuns)([^\n]*node-snapshot)', r'\1, type LiveRun\2', s)
open(p,'w').write(s)
t='src/entrypoints/machinery/request-stop-dead-run.test.ts'
s=open(t).read().replace('["--number", "900", "--comment-id", "7002", "--notify", "alice"]','["--number", "900", "--ask", "7002", "--asked-at", new Date().toISOString(), "--notify", "alice"]')
open(t,'w').write(s)
