def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old[:80], s.count(old))
    open(p,'w').write(s.replace(old,new))
d='src/entrypoints/tools/mcp/'
p=d+'lib/github/plumbing.ts'
sub(p,'''        "`.github/atomaton/agent-definitions` is refused, and the error lists the agents that have one.",
    ),
});''','''        "`.github/atomaton/agent-definitions` is refused, and the error lists the agents that have one.",
    ),
  on_red: z
    .string()
    .optional()
    .describe(
      "The agent dispatched when CI does not pass, required when `reviewer` names an agent and refused when " +
        "it is \\"\\". Name `reviewer`'s own value when the red is intended (tests committed before the " +
        "implementation), and the agent that fixes it otherwise.",
    ),
});

/** Schema for `hand_off_after_ci`. */
export const HAND_OFF_AFTER_CI_SCHEMA = z.object({
  on_green: z.string().describe("The agent dispatched when CI passes: an existing agent's name."),
  on_red: z.string().describe("The agent dispatched when CI does not pass: an existing agent's name."),
  report: z.string().describe("Your closing report. Posted as the run's comment, which ends the session."),
});''')

p=d+'lib/github/pr-write.ts'
sub(p,'HOLD_TAG, NEXT_TAG, NOTIFY_TAG','HOLD_TAG, NEXT_ON_RED_TAG, NEXT_TAG, NOTIFY_TAG')
sub(p,'''  const reviewerAgent = acceptedAddressee(resolution);

  body = injectParentIssue(body, reviewer);''','''  const reviewerAgent = acceptedAddressee(resolution);
  const redGiven = (a.on_red ?? "").trim();
  if (reviewer === "" && redGiven !== "") {
    mcpFail(`\\`on_red\\` names an agent to start after CI, and \\`reviewer: ""\\` hands the pull request to a person. Drop one of them.`);
  }
  const onRed = reviewer === "" ? "" : agentArgument("on_red", redGiven);

  body = injectParentIssue(body, reviewer);''')
sub(p,'''    const next = reviewer
      ? `Running CI; \\`${reviewer}\\` follows if it passes.`''','''    const next = reviewer
      ? `Running CI; \\`${reviewer}\\` follows if it passes, \\`${onRed}\\` if it does not.`''')
sub(p,'''            NEXT_TAG.write(reviewer),
            ENDED_TAG''','''            NEXT_TAG.write(reviewer),
            NEXT_ON_RED_TAG.write(onRed),
            ENDED_TAG''')
sub(p,'''export function createPr(''','''/** The agent `value` names, for an argument that has to name one: refused with the roster otherwise. */
export function agentArgument(name: string, value: string): string {
  const resolution = agentResolver()(value);
  const refusal = unresolvedAddresseeRefusal(resolution);
  const written = writtenName(resolution);
  if (refusal || written === "") {
    mcpFail(`${refusal ?? `\\`${name}\\` must name an existing agent.`} Pass an existing agent's name as \\`${name}\\`.`);
  }
  return written;
}

export function createPr(''')

p=d+'github.ts'
sub(p,'''the agent you named in `reviewer`, on green and on red alike (red is not routed back to the engineer; the named agent reads the failure comment).''','''the one named in `reviewer` when CI passes and the one named in `on_red` when it does not. CI cancelled or never concluding starts nobody and leaves it to a person.''')
sub(p,'''  defineMcpTool({
    name: "update_pr",''','''  defineMcpTool({
    name: "hand_off_after_ci",
    description: "End this pull request run by handing the pull request on once CI has judged its head: `on_green` is dispatched when CI passes and `on_red` when it does not. Call commit_and_push first: local HEAD must be the pull request's head, with a clean worktree. CI that already finished is used as it stands. CI cancelled or never concluding, or a newer commit arriving first, starts nobody and tells a person. Use a `/<agent>` line in your closing message instead when the next agent should start at once. THE SESSION ENDS: pass `report`, your closing report.",
    schema: HAND_OFF_AFTER_CI_SCHEMA,
    handler: handOffAfterCi,
  }),
  defineMcpTool({
    name: "update_pr",''')
