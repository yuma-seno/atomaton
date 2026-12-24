def edit(p,old,new):
    s=open(p).read()
    assert s.count(old)==1,(p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))

p='src/domain/work/patrol-restart.ts'
edit(p,'  | { readonly action: "restart" }\n','''  /** `overdue`: past the stall limit and never restarted, so one try and then a person. */
  | { readonly action: "restart"; readonly overdue?: true }
''')
edit(p,'''  if (facts.askAgeMs >= PATROL_STALL_MS) return { action: "person", why: "stalled" };
''','''  // The age alone does not say anything was tried: the pass stands down while the quota is
  // low, and the request ages through it.
  if (facts.askAgeMs >= PATROL_STALL_MS) {
    return facts.attempts === 0 ? { action: "restart", overdue: true } : { action: "person", why: "stalled" };
  }
''')

p='src/adapters/github/quota-gate.ts'
edit(p,'import { parseCoreRateLimit, quotaLow }','import { parseCoreRateLimit, parseGraphqlRateLimit, quotaLow }')
s=open(p).read()
a=s.index('  let core;\n'); b=s.index('\n}\n',a)
s=s[:a]+'''  let response: unknown;
  try {
    response = ghJson("api", "rate_limit");
  } catch {
    return undefined;
  }
  for (const [name, bucket] of [["core", parseCoreRateLimit(response)], ["graphql", parseGraphqlRateLimit(response)]] as const) {
    if (bucket !== null && quotaLow(bucket, threshold)) {
      return `${what} skipped: ${name}.remaining=${bucket.remaining} is below api_quota.defer_below=${threshold} (resets ${new Date(bucket.reset * 1000).toISOString()})`;
    }
  }
  return undefined;'''+s[b:]
open(p,'w').write(s)

p='src/entrypoints/machinery/resolve-entry-agent.ts'
s=open(p).read()
a=s.index('  const body = proseOnly(read.body);\n  const lines = proseLines(body);\n')
b=s.index('if (import.meta.main) main();')
head=s[:a]; rest=s[a:b]
emit_a=rest.index('  /** The one place agent'); first=rest.index('  // The opening line keeps')
emit=rest[emit_a:first]
logic=rest[first:]
logic=logic[:logic.rindex('}\n')]  # end of main
logic=logic.replace('      emit(agent);\n      return;\n    }\n    // A first','      return agent;\n    }\n    // A first').replace('    if (agent !== undefined) {\n      emit(agent);\n      return;\n    }\n','    if (agent !== undefined) return agent;\n')
s=head+emit+'''  const agent = agentNamedInBody(read.body);
  if (agent !== undefined) emit(agent);
}

/** The agent an issue body calls, or undefined. The patrol reads an untaken issue with it too. */
export function agentNamedInBody(text: string): string | undefined {
  const lines = proseLines(proseOnly(text));

'''+logic+'''  return undefined;
}

'''+s[b:]
open(p,'w').write(s)

p='src/entrypoints/machinery/patrol-turns.ts'
edit(p,'import { PATROL_ATTEMPT_LIMIT','import { agentNamedInBody } from "./resolve-entry-agent.ts";\nimport { PATROL_ATTEMPT_LIMIT')
edit(p,'''  created_at?: string;
  state?: string;
  /** Carried''','''  created_at?: string;
  state?: string;
  user?: { login?: string; type?: string } | null;
  /** Carried''')
edit(p,'''  const agent = readers.requestedAgent(entry.body);
  if (!agent) return "skipped";
  // A request starts''','''  // A waiting request names its agent in the hand-off tag, which holds however the call
  // line was spelled.
  const agent = waiting?.addressee ?? readers.requestedAgent(entry.body);
  if (!agent) return "skipped";
  // A request starts''')
edit(p,'''function patrolNode(repo: string''','''/** Longer than the entry workflow takes to post its marker. */
const ENTRY_GRACE_MS = 10 * 60_000;

/**
 * An issue nobody has written on whose body calls an agent: the entry that should have
 * started it left nothing, which is what a refused API call during routing looks like.
 * Bounded by the stall limit so that old issues are never started out of the blue.
 */
function patrolUntakenIssue(repo: string, node: OpenNode, runs: () => LiveRunListing): Verdict | undefined {
  if (node.pull_request !== undefined || node.comments !== 0 || node.user?.type === "Bot") return undefined;
  const openedAt = Date.parse(node.created_at ?? "");
  const age = Date.now() - openedAt;
  if (!(age >= ENTRY_GRACE_MS && age < PATROL_STALL_MS)) return undefined;
  const agent = agentNamedInBody(node.body ?? "");
  const author = node.user?.login;
  if (agent === undefined || !author || !authorCanWrite(repo, author)) return undefined;
  const live = liveRunForNode(repo, node.number, undefined, runs());
  if (!live.read || live.live || runOutcomeFor(runs(), node.number, openedAt) !== undefined) return "skipped";
  const outcome = dispatchRunner({
    context: `patrol #${node.number}`,
    agent,
    type: "issue",
    number: node.number,
    repo,
    notify: author,
  });
  log(`#${node.number}: ${agent} from the issue body — ${outcome}`);
  return outcome === "dispatched" ? "redispatched" : "skipped";
}

function patrolNode(repo: string''')
edit(p,'''  if (cancelled !== undefined) return cancelled;

''','''  if (cancelled !== undefined) return cancelled;

  const untaken = patrolUntakenIssue(repo, node, runs);
  if (untaken !== undefined) return untaken;

''')
edit(p,'''  if (stranded.checks !== undefined) return patrolConditionedRequest(repo, number, standing, ask, stranded.checks);
''','''  const overdue = decision.overdue === true;
  const stalled = (lastRefusal: string | undefined): Verdict =>
    escalate({ repo, number, type, agent, attempts: records.attempts, ask, lastRefusal, reason: "stalled" }) ? "escalated" : "skipped";
  if (stranded.checks !== undefined) {
    const verdict = patrolConditionedRequest(repo, number, standing, ask, stranded.checks);
    return overdue && verdict === "skipped" ? stalled(undefined) : verdict;
  }
''')
edit(p,'''  if (outcome === "superseded" ||''','''  if (overdue && (outcome === "deferred" || outcome === "refused-unreadable")) return stalled(refusal);
  if (outcome === "superseded" ||''')
