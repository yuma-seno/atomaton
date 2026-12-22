import sys
def sub(p, old, new, n=1):
    s=open(p).read()
    assert s.count(old)==n, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
p='src/adapters/actions/dispatch.ts'
sub(p,'''  /** The target is closed, or its state could not be read. Nobody was dispatched, and the escalation is posted. */
''','''  /** The target, or an issue above it, is closed or stopped. Nobody was dispatched. */
''')
sub(p,'''  | "refused-closed"
''','''  | "refused-closed"
  /**
   * The target's own state could not be read, so nobody was dispatched. Not
   * `refused-closed`: the target may well be open, and a later call can find that out.
   */
  | "refused-unreadable"
''')
sub(p,'''): "refused-closed" {
  const log''','''): "refused-closed" | "refused-unreadable" {
  if (!state.known) d.onUnreadable?.(state.why);
  const outcome = state.known ? "refused-closed" : "refused-unreadable";
  const what = state.known ? "not open" : "state not readable";
  const log''')
sub(p,'''      reason: "Nothing is started while the issue, or an issue above it, is closed or stopped, so this command was never going to run.",
    });
    return "refused-closed";''','''      reason: state.known
        ? "Nothing is started while the issue, or an issue above it, is closed or stopped, so this command was never going to run."
        : "The state of the issue could not be read, so this command was not run. Ask again to run it.",
    });
    return outcome;''')
sub(p,'(not open), and could not post','(${what}), and could not post')
sub(p,'(not open); notice posted','(${what}); notice posted')
sub(p,'''    reason: "Nothing is started on a closed issue or pull request, so this command was never going to run.",
  });
  return "refused-closed";''','''    reason: state.known
      ? "Nothing is started on a closed issue or pull request, so this command was never going to run."
      : "The state of the issue or pull request could not be read, so this command was not run. Ask again to run it.",
  });
  return outcome;''')
s=open(p).read()
i=s.index('  onDeferred?:')
i=s.rindex('  /**',0,i)
s=s[:i]+'''  /** Told why the target's state could not be read, when the answer is `refused-unreadable`. */
  onUnreadable?: (why: string) => void;
'''+s[i:]
open(p,'w').write(s)

p='src/entrypoints/tools/mcp/atomaton.ts'
sub(p,'''  const outcome = dispatchRunner({
    context: `${agent} was to be restarted''','''  let unreadable = "";
  const outcome = dispatchRunner({
    onUnreadable: (why) => {
      unreadable = why;
    },
    context: `${agent} was to be restarted''')
sub(p,'''  if (outcome !== "dispatched") {
    // The hand-off above''','''  if (outcome === "refused-unreadable") {
    takeBackReloadHandOff(endingCommentId, number);
    mcpFail(
      `The state of #${number} could not be read (${unreadable}), so the environment was not rebuilt and nothing was restarted. ` +
        "This does not mean it is closed. No reload was used up: call reload_environment again after a while.",
    );
  }
  if (outcome !== "dispatched") {
    // The hand-off above''')

p='src/adapters/aggregation.ts'
sub(p,'''  const outcome = dispatchRunner({
    context,''','''  let unreadable = "";
  const outcome = dispatchRunner({
    onUnreadable: (why) => {
      unreadable = why;
    },
    context,''')
sub(p,'''  // The parent already had an agent asked for on it, so this dispatch stood down. The''','''  // Not knowing is not closed (#2106): the claim comes back so a later close aggregates.
  if (outcome === "refused-unreadable") {
    const why = `could not read the state of #${opts.parent} (${unreadable})`;
    return withNotice(opts, { kind: "undetermined", why }, takeBackMarker(why));
  }
  // The parent already had an agent asked for on it, so this dispatch stood down. The''')
sub(p,'''function withNotice(opts: DispatchGateOptions, result: DispatchGateResult): DispatchGateResult {''','''function withNotice(opts: DispatchGateOptions, result: DispatchGateResult, canRetry = true): DispatchGateResult {''')
sub(p,'''      `Fix the cause and comment \\`/atomaton\\` here to continue, or close one of the ` +
      `sub-issues again to retry the aggregation.`,''','''      (canRetry
        ? `Fix the cause and comment \\`/atomaton\\` here to continue, or close one of the ` +
          `sub-issues again to retry the aggregation.`
        : `Fix the cause and comment \\`/atomaton\\` here to continue. Closing a sub-issue again ` +
          `will not retry it, because the aggregation marker could not be removed.`),''')

p='src/adapters/actions/dispatch-targets.ts'
sub(p,'''      return "The issue is closed, so nothing was started on it and nothing will be.";
''','''      return "The issue is closed, so nothing was started on it and nothing will be.";
    case "refused-unreadable":
      return `The issue's state could not be read, so nothing was started on it: a person can start it by commenting \\`/${agent}\\` on the issue.`;
''')

p='src/entrypoints/tools/lib/dispatch-sub-agent.ts'
sub(p,'''    // while the sub-issue itself was open), or the sub-issue's own state could not be
    // read. Named''','''    // while the sub-issue itself was open). Named''')
sub(p,''' closed or has a stop requested ` +
        "(or its state could not be read). Check''',''' closed or has a stop requested. ` +
        "Check''')
sub(p,'''  if (outcome === "refused-outstanding") {''','''  if (outcome === "refused-unreadable") {
    throw new Error(
      `${name} was not started on #${issue}: its state could not be read, so whether it is open is unknown. ` +
        "Try the launch again after a while; the reason is in the run log.",
    );
  }
  if (outcome === "refused-outstanding") {''')

p='src/entrypoints/machinery/patrol-turns.ts'
sub(p,'outcome === "refused-closed" || outcome === "refused-busy"','outcome === "refused-closed" || outcome === "refused-unreadable" || outcome === "refused-busy"',2)

p='src/entrypoints/machinery/dispatch-agent.ts'
sub(p,'''(outcome === "refused-closed" || outcome === "refused-busy" ||''','''(outcome === "refused-closed" || outcome === "refused-unreadable" || outcome === "refused-busy" ||''')
sub(p,''': "the target is no longer open";''',''': outcome === "refused-unreadable"
          ? "the target's state could not be read"
          : outcome === "refused-busy"
            ? "work under the target is running, or could not be read"
            : "the target is closed or stopped";''')
