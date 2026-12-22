"""Re-apply the #2082 change to a clean checkout: `python3 -I <this file>` from the repo root."""
import sys

RS = 'src/entrypoints/machinery/request-stop.ts'
WT = 'src/adapters/github/work-tree.ts'
TS = 'src/entrypoints/machinery/request-stop.test.ts'
s = open(RS).read()
if 'releaseNode' in s:
    sys.exit('already applied')


def sub(s, old, new):
    assert s.count(old) == 1, old
    return s.replace(old, new)


# 1. Cut the root's thread reads out of main(); they become readWaits().
start = s.index("  // The target's own thread, read for the park (#208)")
end = s.index('  const commenter = values.commenter ?? "";\n  const result = requestStopAcross')
s = s[:start] + s[end:]

a = s.index("  // A person's stop outranks whatever the machinery is waiting on, alive run or not: the\n  // CI-wait hold")
b = s.index("  console.error(\n    `Stop requested across")
body = s[a:b].replace('failed = true', 'ok = false').replace(
    'liveRunIdsFor(listing, root, askingRunId())', 'liveRunIdsFor(liveRuns(), number, askingRunId())')
s = s[:a] + '  if (!releaseNode(repo, root, rootWaits, liveRuns)) failed = true;\n\n' + s[b:]

fn = '''/**
 * What a node's thread says the machinery is waiting on. Read apart from the release,
 * because the named node is read before the stop writes anything on it.
 */
interface Waits {
  park: { ask: number; run: number } | undefined;
  parkedAgent: string;
  stranded: WrappedUpHandover | undefined;
}

function readWaits(repo: string, number: number, liveRuns: () => LiveRunListing): Waits {
  // The node's thread, read for the park (#208): a `/stop` on a node whose turn is
  // parked on its subtree is the ONLY thing that returns the turn — the run that parked
  // it is long gone, and nothing else writes an ending there. Best-effort, because a
  // failed read must not lose the rest of the stop. `parkExit` decides whether an ending
  // applies at all.
  let park: { ask: number; run: number } | undefined;
  try {
    park = parkExit(openClaimOn(repo, number));
  } catch (e) {
    console.error(`::warning::could not read the thread on #${number}, so a parked turn could not be ended by this stop: ${e}`);
    park = undefined;
  }

  // The agent the ending names back (#1339): the same read `/resume` makes to fill in a
  // name a person left out, and `""` — nothing named one, or the thread could not be read
  // — is the wording that names no command.
  const parkedAgent = park === undefined ? "" : mostRecentAgentOn(repo, number);

  // And the other shape: a request no run ever took up (#987), read through #985's
  // device so this is not a second judgement about the same thread. Read only when the
  // park did not answer — a park's claim is the newer fact and ends with its own record,
  // and asking both questions about one node is how the two writers would come to
  // disagree about it.
  let stranded: WrappedUpHandover | undefined;
  if (park === undefined) {
    try {
      stranded = strandedAskExit(standingAskOn(repo, number, liveRunForNode(repo, number, askingRunId(), liveRuns())));
    } catch (e) {
      console.error(
        `::warning::could not read the standing request on #${number}, so this stop could not end a wait no run was coming for: ${e}`,
      );
      stranded = undefined;
    }
  }

  return { park, parkedAgent, stranded };
}

/**
 * Undo whatever the machinery is waiting on at one node a `!stop` reached, and hand the
 * node back to the person: a park, a request no run took up, the CI-wait hold and a launch
 * waiting for CI. One function for the named node and everything under it. `waits` must
 * have been read before this call, which deletes hold markers.
 *
 * False when a write that had to land did not.
 */
function releaseNode(repo: string, number: number, waits: Waits, liveRuns: () => LiveRunListing): boolean {
  const { park, parkedAgent, stranded } = waits;
  let ok = true;

''' + body.rstrip() + '\n\n  return ok;\n}\n\n'
j = s.rfind('\n\n', 0, s.index('function main(')) + 2
s = s[:j] + fn + s[j:]

s = sub(s, '  const commenter = values.commenter ?? "";\n  const result = requestStopAcross', '''  // Every run listing this stop needs, read at most once, and only when a node asks.
  let listing: LiveRunListing | undefined;
  const liveRuns = () => (listing ??= listLiveRuns(repo));

  // Read before this run writes anything on the node.
  const rootWaits = readWaits(repo, root, liveRuns);

  const commenter = values.commenter ?? "";
  const result = requestStopAcross''')
s = sub(s, '''  for (const problem of result.problems) console.error(`::warning::${problem}`);
  if (result.root === "failed") {''', '''  for (const problem of result.problems) console.error(`::warning::${problem}`);

  // A stop that reaches a node undoes what the machinery is waiting on there too: a child
  // parked on ITS children was only told to stop, had no run to hear it, and stayed shut
  // for good because the grandchildren it waited on were stopped as well (#2082). Before
  // the root's receipt is judged, because what these nodes were told does not depend on it.
  let failed = false;
  for (const node of result.descendants) {
    // Caught per node: a label move that did not land throws, and one node's must not
    // cost the others, or the named node, their release.
    try {
      if (!releaseNode(repo, node, readWaits(repo, node, liveRuns), liveRuns)) failed = true;
    } catch (e) {
      console.error(`::error::could not release #${node}: ${e}`);
      failed = true;
    }
  }

  if (result.root === "failed") {''')
s = sub(s, '  let failed = false;\n  const { code: delCode', '  const { code: delCode')
s = sub(s, ''' * park would hold the node shut forever — the guard would keep removing everything
 * said there.
''', ''' * park would hold the node shut forever — the guard would keep removing everything
 * said there.
 *
 * Every release described here and below runs on the nodes under the target too, not
 * only on the target (#2082).
''')
open(RS, 'w').write(s)

w = open(WT).read()
w = sub(w, '''  stopped: number[];
  /**
   * The nodes whose receipt''', '''  stopped: number[];
  /**
   * The nodes under the root that may still be waiting on something: open, or with a run
   * in flight. Parents before children. `stopped` is not this list — a launch waiting for
   * CI can sit on a node no run is expected on.
   */
  descendants: number[];
  /**
   * The nodes whose receipt''')
w = sub(w, '  return { stopped, suppressed, root: rootOutcome, problems, closed: propagation.closed };', '''  return {
    stopped,
    descendants: descendants(all, root).filter((node) => node.running || node.state === "open").map((node) => node.number),
    suppressed,
    root: rootOutcome,
    problems,
    closed: propagation.closed,
  };''')
open(WT, 'w').write(w)

t = open(TS).read()
t = sub(t, 'commentWrites, makeConfigDir,', 'commentWrites, linkHistoryRule, makeConfigDir,')
t += r'''
/**
 * #2082: a stop on a parent whose child is waiting on a grandchild used to leave the
 * child's wait standing. The child had no run to hear the request, the grandchild was
 * stopped, and so nothing was ever going to end the wait.
 */
describe("request-stop.ts and the waits under the node it was typed on", () => {
  const at = new Date(Date.now() - 60_000).toISOString();
  const bot = (id: number, body: string) => ({ id, body, created_at: at, user: { type: "Bot" } });
  const parkedThread = (base: number) => [
    bot(base, "<!-- atomaton:dispatch=atomaton -->"),
    bot(base + 1, `<!-- atomaton:took=${base} run=${base} -->`),
    bot(base + 2, `<!-- atomaton:agent=atomaton -->\n<!-- atomaton:ended=waiting answers=${base} run=${base} -->\nWaiting on the children.`),
  ];
  const RECORD = { id: "g1", sha: "abc1234", by: "atomaton", reds: 0, tasks: [{ issue: 10, agent: "engineer" }] };
  // 900 → 901 (parked on 902) → 902 (a run is working); 903 holds what a CI wait leaves.
  const THREADS: Record<number, unknown[]> = {
    900: parkedThread(100),
    901: parkedThread(200),
    902: [bot(300, "<!-- atomaton:dispatch=engineer -->"), bot(301, "<!-- atomaton:took=300 run=300 -->")],
    903: [bot(400, `${HOLD_TAG.write({ head: "abc1234" })}\n\nWaiting for CI.`), bot(401, `${LAUNCH_GATE_TAG.write(RECORD)}\n\nwaiting`)],
  };
  const CHILDREN: Record<number, number[]> = { 900: [901, 903], 901: [902], 902: [], 903: [] };

  const links = (parent: number) => ({
    match: ["api", "graphql", `number=${parent}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: (CHILDREN[parent] ?? []).map((number) => ({ number, title: `#${number}`, state: "OPEN", labels: { nodes: [] } })) },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  });
  const history = [linkHistoryRule(900, null), linkHistoryRule(901, 900), linkHistoryRule(903, 900), linkHistoryRule(902, 901)];
  // The reader batches issues into one query, answered whole by the first rule that names one.
  const together = (...numbers: number[]) => ({
    match: ["graphql", ...numbers.map((n) => `n${n}: issueOrPullRequest`)],
    stdout: JSON.stringify({
      data: {
        repository: Object.assign(
          {},
          ...history.map((rule) => (JSON.parse(rule.stdout ?? "{}") as { data: { repository: object } }).data.repository),
        ),
      },
    }),
  });

  function stop(overrides: { match: string[]; code?: number }[] = []) {
    const configDir = makeConfigDir({});
    try {
      return runWithFakeGh(scriptPath("request-stop.ts"), ["--number", "900", "--comment-id", "7001", "--commenter", "octocat"], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          ...overrides,
          ...COMMENT_READBACK_RULES,
          together(901, 903),
          ...history,
          ...[900, 901, 902, 903].flatMap((n) => [
            { match: ["api", `issues/${n}/comments`], stdout: JSON.stringify(THREADS[n]) },
            links(n),
            { match: ["api", `issues/${n}`], notMatch: ["labels"], stdout: JSON.stringify({ state: "open", labels: [{ name: "atomaton/in-progress" }] }) },
          ]),
          { match: ["pr", "list", "parent-issue="], stdout: "[]" },
          { match: ["run", "list"], stdout: "[]" },
          { match: ["--method", "DELETE"] },
          { match: ["issue", "comment"] },
          { match: ["api", "labels"] },
          { match: ["label"] },
        ],
      });
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  }

  test("ends a descendant's park and gives it back to the person, and leaves a working one to its run", () => {
    const r = stop();
    expect(r.status).toBe(0);
    const writes = commentWrites(r.ghCalls);
    const endings = writes.filter((write) => ENDED_TAG.readProse(write.body) !== undefined);
    expect(endings.map((write) => String(write.number)).sort()).toEqual(["900", "901"]);
    const child = endings.find((write) => String(write.number) === "901")!.body;
    expect(ENDED_TAG.readProse(child)).toEqual({ verb: "stopped", answers: 200, run: 0 });

    // What the guard reads before it removes a person's comment.
    const shaped = shapedThread(
      [...(THREADS[901] as { id: number; body: string }[]), { id: 999, body: child }].map(({ id, body }) => ({ id, body, isHuman: false })),
      readers,
    );
    expect(shaped.holder).toBe("person");

    const moved = (label: string, method: string) =>
      r.ghCalls.filter((call) => call.includes(method) && call.join(" ").includes(label)).map((call) => /issues\/(\d+)\/labels/.exec(call.join(" "))?.[1]);
    expect(moved("waiting-for-person", "POST").sort()).toEqual(["900", "901"]);
    expect(moved("in-progress", "DELETE").sort()).toEqual(["900", "901"]);
  });

  test("a descendant whose labels could not be moved fails the step, and costs the others nothing", () => {
    const r = stop([{ match: ["POST", "issues/901/labels"], code: 1 }]);
    expect(r.status).toBe(1);
    expect(commentWrites(r.ghCalls).some((write) => LAUNCH_GATE_DONE_TAG.readProse(write.body) !== undefined)).toBe(true);
    expect(r.ghCalls.some((call) => call.includes("DELETE") && call.join(" ").includes("issues/comments/7001"))).toBe(true);
  });

  test("releases a descendant's CI wait and its launch waiting for CI", () => {
    const r = stop();
    const done = commentWrites(r.ghCalls).filter((write) => LAUNCH_GATE_DONE_TAG.readProse(write.body) !== undefined);
    expect(done.map((write) => String(write.number))).toEqual(["903"]);
    expect(r.ghCalls.some((call) => call.includes("DELETE") && call.join(" ").includes("issues/comments/400"))).toBe(true);
  });
});
'''
open(TS, 'w').write(t)
print('applied')
