exec(open('/tmp/atomaton-workspace/red.py').read().split("load('src/domain/work/pr-validation.ts')")[0])
load('src/entrypoints/machinery/patrol-turns.ts')
rep("""  const ask = waiting ?? judgement!.standing!.ask;""","""  const ask = waiting?.ask ?? judgement!.standing!.ask;
  const checks = waiting?.when.kind === "checks" ? waiting.when.sha : undefined;""")
rep("""  return { ask, agent };
}""","""  return { ask, agent, ...(checks === undefined ? {} : { checks }) };
}""")
a=s.index("/**\n * The ask of the newest request when `requestOf` returns it as waiting for an agent")
b=s.index("function patrolNode(")
s=s[:a]+"""/**
 * The newest request when `requestOf` returns it as waiting for an agent, it is past the
 * stale-ask grace and no run for the node is live. `undefined` when no request qualifies,
 * and when somebody with write access has asked for an agent since: that command replaces
 * the request, and the dispatch hold's judgement below is the one that reads commands
 * (#2141, #2206). `"skipped"` when the run listing did not answer, because a failed listing
 * is not an empty one.
 */
function expiredWaitingRequest(repo: string, number: number, runs: () => LiveRunListing): Request | "skipped" | undefined {
  const request = readRequest(repo, number);
  if (request === undefined || request.state !== "waiting" || request.to !== "agent") return undefined;
  const comments = listComments(repo, number);
  const index = comments.findIndex((comment) => comment.id === request.ask);
  const replaced = comments
    .slice(index + 1)
    .map(shapeComment)
    .some((comment) => comment.isHuman && readers.requestedAgent(comment.body) && authorCanWrite(repo, comment.authorLogin));
  if (replaced || !askExpired(comments[index]?.created_at, Date.now())) return undefined;
  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read) return "skipped";
  return live.live ? "skipped" : request;
}

"""+s[b:]
rep("""  // What GitHub printed if it refused this attempt, kept for the record and the escalation.""","""  // A request that waits for a commit's checks is started by their validation alone, so the
  // validation is what is restarted: dispatching the agent here would start it on a commit
  // nothing has judged, and leave the validation free to start it again.
  if (stranded.checks !== undefined) return patrolConditionedRequest(repo, number, standing, ask, stranded.checks);

  // What GitHub printed if it refused this attempt, kept for the record and the escalation.""")
rep("""/**
 * The newest request when `requestOf`""","""/** Start the validation of the commit a request waits on, while it is still the head. */
function patrolConditionedRequest(repo: string, number: number, standing: ReadableStanding, ask: number, sha: string): Verdict {
  const read = readPullRequest<{ headRefOid?: string; headRefName?: string; state?: string }>(repo, number, [
    "headRefOid",
    "headRefName",
    "state",
  ]);
  if (!read.known) return "skipped";
  const { headRefOid: head, headRefName: branch, state } = read.value;
  if (state !== "OPEN" || !head || !branch || !(head.startsWith(sha) || sha.startsWith(head))) return "skipped";
  return restartValidation(repo, number, standing, branch, { head, ask: String(ask) }) ?? "skipped";
}

/**
 * The newest request when `requestOf`""")
save()
