def sub(p,a,b):
    s=open(p).read(); assert s.count(a)==1,(p,a,s.count(a)); open(p,'w').write(s.replace(a,b))

p='entrypoints/tools/lib/dispatch-sub-agent.ts'
sub(p,'import { readChildRun } from "./child-run.ts";\n','import { readChildRun } from "./child-run.ts";\nimport { judgeReopen, startReopened } from "./reopen-unfinished.ts";\n')
sub(p,'''  dispatchedBy = (process.env.AGENT ?? "").trim(),
): DispatchSubAgentResult {''','''  dispatchedBy = (process.env.AGENT ?? "").trim(),
  reopenNote?: string,
): DispatchSubAgentResult {''')
a='''  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const before = readChildRun(repo, issue);'''
b='''  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const start = (): void => startRun(issue, name, notify, dispatchedBy);
  if (reopenNote !== undefined) {
    // Judged again here: a launch held for CI reaches this long after it was asked for.
    // No look for a running run first: on a closed issue it can only be the tail of the
    // run that returned it, which the runner's concurrency group queues behind.
    const judged = judgeReopen(repo, issue, reopenNote);
    if (judged.kind !== "reopen") {
      throw new Error(judged.kind === "refused" ? judged.why : `#${issue} is not unfinished`);
    }
    startReopened(repo, issue, judged.needs, reopenNote, start);
    markLaunched(issue);
    return { issue, agent: name, alreadyStarted: false };
  }

  const before = readChildRun(repo, issue);'''
sub(p,a,b)
a='''  // Throws rather than returning quietly: `launch_sub_agent` reports each task's'''
b='''  start();
  markLaunched(issue);
  return { issue, agent: name, alreadyStarted: false };
}

/** Starts the runner on the sub-issue; throws on every outcome where nothing runs. */
function startRun(issue: number, name: string, notify: string, dispatchedBy: string): void {
  // Throws rather than returning quietly: `launch_sub_agent` reports each task's'''
sub(p,a,b)
a='''  // Only now, with the run actually started. Create the label first'''
b='''}

/** Only after the run actually started. */
function markLaunched(issue: number): void {
  // Create the label first'''
sub(p,a,b)
sub(p,'''    console.error(`Warning: failed to add '${launchedLabel}' label to #${issue}`);
  }

  return { issue, agent: name, alreadyStarted: false };
}''','''    console.error(`Warning: failed to add '${launchedLabel}' label to #${issue}`);
  }
}''')

p='domain/work/launch-gate.ts'
sub(p,'''  readonly tasks: readonly { readonly issue: number; readonly agent: string }[];
}''','''  readonly tasks: readonly LaunchTask[];
}''')
sub(p,'''/** A launch waiting for CI, as the parent's thread carries it. */''','''export interface LaunchTask {
  readonly issue: number;
  readonly agent: string;
  /** Set for an unfinished child, which is opened again only when it is started. */
  readonly reopenNote?: string;
}

/** A launch waiting for CI, as the parent's thread carries it. */''')

p='adapters/github/tags.ts'
sub(p,r'''reds=(\\d+) tasks=(\\d+:[a-z0-9_-]+(?:,\\d+:[a-z0-9_-]+)*)`,''',r'''reds=(\\d+) tasks=(\\d+:[a-z0-9_-]+(?::[A-Za-z0-9_-]+)?(?:,\\d+:[a-z0-9_-]+(?::[A-Za-z0-9_-]+)?)*)`,''')
sub(p,'''      const [issue, agent] = pair.split(":");
      return { issue: Number(issue), agent: agent! };''','''      const [issue, agent, note] = pair.split(":");
      return {
        issue: Number(issue),
        agent: agent!,
        ...(note !== undefined ? { reopenNote: Buffer.from(note, "base64url").toString("utf8") } : {}),
      };''')
sub(p,'''tasks=${r.tasks.map((t) => `${t.issue}:${t.agent}`).join(",")}`,''','''tasks=${r.tasks
    // The note is free text, so it is encoded to stay inside the tag.
    .map((t) => `${t.issue}:${t.agent}${t.reopenNote === undefined ? "" : `:${Buffer.from(t.reopenNote, "utf8").toString("base64url")}`}`)
    .join(",")}`,''')

p='entrypoints/tools/lib/hold-launch.ts'
sub(p,'type LaunchGateRecordFields }','type LaunchGateRecordFields, type LaunchTask }')
sub(p,'''  tasks: readonly { issue: number; agent: string }[],
  by: string,''','''  tasks: readonly LaunchTask[],
  by: string,''')

p='entrypoints/tools/mcp/atomaton.ts'
sub(p,'''          ),
      }),
    )
    .min(1, "tasks must be''','''          ),
        reopen_note: z
          .string()
          .min(1)
          .optional()
          .describe(
            "Only for an unfinished sub-issue (returned with `return_to_parent`), and required for one: what has " +
              "changed, and what to continue from. It is opened again, on the same branch, when it is started.",
          ),
      }),
    )
    .min(1, "tasks must be''')
sub(p,'''  tasks: readonly { issue: number; agent: string }[],
  errors''','''  tasks: z.infer<typeof LAUNCH_SUB_AGENT_SCHEMA>["tasks"],
  errors''')
sub(p,'''  const named: { issue: number; agent: string }[] = [];
  for (const { issue, agent } of tasks) {''','''  const named: LaunchTask[] = [];
  for (const { issue, agent, reopen_note: reopenNote } of tasks) {''')
sub(p,'''    named.push({ issue, agent: addresseeName(addressee) });''','''    named.push({ issue, agent: addresseeName(addressee), ...(reopenNote !== undefined ? { reopenNote } : {}) });''')
sub(p,'''  for (const { issue, agent } of tasks) {
    try {''','''  for (const { issue, agent, reopen_note: reopenNote } of tasks) {
    try {''')
sub(p,'''dispatchSubAgent(issue, addressee, notify);''','''dispatchSubAgent(issue, addressee, notify, undefined, reopenNote);''')

p='entrypoints/machinery/launch-gate.ts'
sub(p,'''  readonly childProblem: (issue: number) => string | undefined;''','''  readonly childProblem: (task: LaunchTask) => string | undefined;''')
sub(p,'''  readonly launch: (task: { issue: number; agent: string }, by: string)''','''  readonly launch: (task: LaunchTask, by: string)''')
sub(p,'deps.childProblem(task.issue);','deps.childProblem(task);')
sub(p,'''    childProblem: (issue) => {''','''    childProblem: ({ issue, reopenNote }) => {''')
sub(p,'''      const state = ghRead("api", `repos/${repo}/issues/${issue}`, "--jq", ".state");''','''      // An unfinished child is closed until `launch` opens it.
      try {
        const judged = judgeReopen(repo, issue, reopenNote);
        if (judged.kind !== "plain") return judged.kind === "refused" ? judged.why : undefined;
      } catch (error) {
        return (error as Error).message;
      }
      const state = ghRead("api", `repos/${repo}/issues/${issue}`, "--jq", ".state");''')
sub(p,'''dispatchSubAgent(task.issue, addressee, notify(), by).alreadyStarted''','''dispatchSubAgent(task.issue, addressee, notify(), by, task.reopenNote).alreadyStarted''')
