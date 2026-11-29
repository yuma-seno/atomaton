import sys

EDITS = []


def add(path, old, new):
    EDITS.append((path, old, new))


# ---------------------------------------------------------------- conclude_issue.ts
CI = "src/entrypoints/tools/lib/conclude_issue.ts"
add(CI,
    'import { gh, mustSucceed } from "../../../adapters/github/gh.ts";',
    'import { gh, mustSucceed } from "../../../adapters/github/gh.ts";\nimport { commentOnDetailed } from "../../../adapters/github/comments.ts";')
add(CI,
    '    const posted = gh("issue", "comment", String(issue), "--repo", repo, "--body", turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));',
    '    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));')
add(CI,
    '  const posted = gh("issue", "comment", String(issue), "--repo", repo, "--body", turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));',
    '  const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));')

# ---------------------------------------------------------------- mcp/github.ts
MG = "src/entrypoints/tools/mcp/github.ts"
add(MG,
    '    const { code, stdout, stderr } = gh(\n      "issue", "comment", String(num), "--repo", REPO,\n      "--body", turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }),\n    );',
    '    const posted = commentOnDetailed(\n      REPO, num,\n      turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }),\n    );')
add(MG,
    '    if (code) mcpFail(`Could not ask for issue #${num} to be closed: ${stderr || stdout}`);',
    '    if (!posted.ok) mcpFail(`Could not ask for issue #${num} to be closed: ${posted.stderr || posted.stdout}`);')
add(MG,
    'import { commentOnWithId } from "../../../adapters/github/comments.ts";',
    'import { commentOnDetailed, commentOnWithId } from "../../../adapters/github/comments.ts";')
add(MG,
    '        body: `${LLM_CONTEXT_TAG.write("exclude")}\\n${text}`,',
    '        body: withLLMContext("exclude", text),')
add(MG,
    '    `${LLM_CONTEXT_TAG.write("exclude")}\\nAtomaton: opened this pull request from \\`${branch}\\`. Running CI; the result routes what happens next.`,',
    '    withLLMContext("exclude", `Atomaton: opened this pull request from \\`${branch}\\`. Running CI; the result routes what happens next.`),')
add(MG,
    '          "-f", `body=${LLM_CONTEXT_TAG.write("exclude")}\\nAtomaton: pushed ${head} to this pull request. Running CI; the result routes what happens next.`,',
    '          "-f", `body=${withLLMContext("exclude", `Atomaton: pushed ${head} to this pull request. Running CI; the result routes what happens next.`)}`,')

# ---------------------------------------------------------------- notify_pr_rejected.ts
NP = "src/entrypoints/machinery/notify_pr_rejected.ts"
add(NP,
    'import { gh } from "../../adapters/github/gh.ts";\nimport { LLM_CONTEXT_TAG, ORIGIN_AGENT_TAG } from "../../adapters/github/tags.ts";',
    'import { commentOnDetailed } from "../../adapters/github/comments.ts";\nimport { ORIGIN_AGENT_TAG, withLLMContext } from "../../adapters/github/tags.ts";')
add(NP,
    '''      const notice =
        `${LLM_CONTEXT_TAG.write("include")}\\n` +
        `${mentionPrefix(notify)}Atomaton: pull request #${prNumber} for this issue was closed without merging, ` +''',
    '''      const notice = withLLMContext(
        "include",
        `${mentionPrefix(notify)}Atomaton: pull request #${prNumber} for this issue was closed without merging, ` +''')
add(NP,
    '''        `comment /${handoff.agent} on this issue to carry on, or close this issue if the close settled it.`;
      const posted = gh("issue", "comment", String(handoff.parentIssue), "--repo", repo, "--body", notice);
      if (posted.code !== 0) {''',
    '''        `comment /${handoff.agent} on this issue to carry on, or close this issue if the close settled it.`,
      );
      const posted = commentOnDetailed(repo, handoff.parentIssue, notice);
      if (!posted.ok) {''')

# ---------------------------------------------------------------- guard_comment_during_run.ts
GC = "src/entrypoints/machinery/guard_comment_during_run.ts"
add(GC,
    '''  gh(
    "issue", "comment", String(values.number), "--repo", repo,
    "--body",
    noticeBody({''',
    '''  commentOn(
    repo,
    values.number,
    noticeBody({''')

# ---------------------------------------------------------------- reconcile_run_ending.ts
RE = "src/entrypoints/machinery/reconcile_run_ending.ts"
add(RE,
    '  const posted = gh("issue", "comment", String(number), "--repo", repo, "--body", body);\n  if (posted.code !== 0) {',
    '  const posted = commentOnDetailed(repo, number, body);\n  if (!posted.ok) {')

# ---------------------------------------------------------------- dispatch_pr_validation.ts
DP = "src/entrypoints/machinery/dispatch_pr_validation.ts"
add(DP,
    'import { gh } from "../../adapters/github/gh.ts";\nimport { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";',
    'import { commentOnDetailed } from "../../adapters/github/comments.ts";\nimport { withLLMContext } from "../../adapters/github/tags.ts";')
add(DP,
    '''  const posted = gh(
    "issue", "comment", number, "--repo", repo,
    "--body", [LLM_CONTEXT_TAG.write("exclude"), notice].join("\\n"),
  );
  if (posted.code !== 0) {''',
    '''  const posted = commentOnDetailed(repo, number, withLLMContext("exclude", notice));
  if (!posted.ok) {''')

# ---------------------------------------------------------------- guard_command_on_closed.ts
GO = "src/entrypoints/machinery/guard_command_on_closed.ts"
add(GO,
    'import { gh } from "../../adapters/github/gh.ts";\nimport { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";',
    'import { commentOnDetailed } from "../../adapters/github/comments.ts";\nimport { withLLMContext } from "../../adapters/github/tags.ts";')
add(GO,
    '''  const posted = gh(
    "issue", "comment", String(number), "--repo", repo,
    "--body", [LLM_CONTEXT_TAG.write("exclude"), commandOnClosedNotice(values.commenter ?? "", command, state, number)].join("\\n"),
  );
  if (posted.code !== 0) {''',
    '''  const posted = commentOnDetailed(
    repo,
    number,
    withLLMContext("exclude", commandOnClosedNotice(values.commenter ?? "", command, state, number)),
  );
  if (!posted.ok) {''')

# ---------------------------------------------------------------- resolve_resume_agent.ts
RR = "src/entrypoints/machinery/resolve_resume_agent.ts"
add(RR,
    'import { gh } from "../../adapters/github/gh.ts";\nimport { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";',
    'import { commentOn } from "../../adapters/github/comments.ts";\nimport { withLLMContext } from "../../adapters/github/tags.ts";')
add(RR,
    '''    gh(
      "issue", "comment", String(values.number), "--repo", repo,
      "--body",
      [
        LLM_CONTEXT_TAG.write("exclude"),
        "Atomaton: `/resume` found no previous run on this issue to continue. Use `/<agent>` to start one.",
      ].join("\\n"),
    );''',
    '''    commentOn(
      repo,
      values.number,
      withLLMContext("exclude", "Atomaton: `/resume` found no previous run on this issue to continue. Use `/<agent>` to start one."),
    );''')

# ---------------------------------------------------------------- validate_pull_request.ts
VP = "src/entrypoints/machinery/validate_pull_request.ts"
add(VP,
    'import { LLM_CONTEXT_TAG, ORIGIN_AGENT_TAG } from "../../adapters/github/tags.ts";',
    'import { ORIGIN_AGENT_TAG, withLLMContext } from "../../adapters/github/tags.ts";')
add(VP,
    '''  const body = [
    LLM_CONTEXT_TAG.write("include"),
    `Atomaton: ${summary}`,
    ...(details.length > 0 ? ["", ...details.map((detail) => `- ${detail}`)] : []),
    "",
    runUrl ? `Failing run: ${runUrl}` : "",
  ]
    .filter(Boolean)
    .join("\\n");
  const posted = gh("issue", "comment", number, "--repo", repo, "--body", body);
  if (posted.code) log(`WARN could not post the failure comment: ${posted.stderr}`);''',
    '''  const body = withLLMContext(
    "include",
    [
      `Atomaton: ${summary}`,
      ...(details.length > 0 ? ["", ...details.map((detail) => `- ${detail}`)] : []),
      "",
      runUrl ? `Failing run: ${runUrl}` : "",
    ]
      .filter(Boolean)
      .join("\\n"),
  );
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) log(`WARN could not post the failure comment: ${posted.stderr}`);''')
add(VP,
    '''  const body = [
    LLM_CONTEXT_TAG.write("include"),
    "Atomaton: this pull request is waiting for its conflict markers to be resolved, so the checks on this tree are not a verdict on the work. Resolve them and push — the checks run their real judgement on the resolved tree.",
    "",
    "Files still carrying markers:",
    ...shown.map((marker) => `- \\`${marker}\\``),
    ...(rest > 0 ? [`- ...and ${rest} more`] : []),
    ...(failingRunUrl ? ["", `Failing run: ${failingRunUrl}`] : []),
  ].join("\\n");
  const posted = gh("issue", "comment", number, "--repo", repo, "--body", body);
  if (posted.code) log(`WARN could not post the conflict-marker comment: ${posted.stderr}`);''',
    '''  const body = withLLMContext(
    "include",
    [
      "Atomaton: this pull request is waiting for its conflict markers to be resolved, so the checks on this tree are not a verdict on the work. Resolve them and push — the checks run their real judgement on the resolved tree.",
      "",
      "Files still carrying markers:",
      ...shown.map((marker) => `- \\`${marker}\\``),
      ...(rest > 0 ? [`- ...and ${rest} more`] : []),
      ...(failingRunUrl ? ["", `Failing run: ${failingRunUrl}`] : []),
    ].join("\\n"),
  );
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) log(`WARN could not post the conflict-marker comment: ${posted.stderr}`);''')
add(VP,
    '''  const body = [
    LLM_CONTEXT_TAG.write("exclude"),
    `Atomaton: CI is running on this pull request (${runUrl}). Its result decides who works next.`,
  ].join("\\n");
  const posted = gh("issue", "comment", number, "--repo", repo, "--body", body);
  if (posted.code) log(`WARN could not post the CI-waiting comment: ${posted.stderr}`);''',
    '''  const body = withLLMContext(
    "exclude",
    `Atomaton: CI is running on this pull request (${runUrl}). Its result decides who works next.`,
  );
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) log(`WARN could not post the CI-waiting comment: ${posted.stderr}`);''')

# ---------------------------------------------------------------- update_atomaton.ts
UA = "src/entrypoints/machinery/update_atomaton.ts"
add(UA,
    'import { gh, ghRead, ghAs } from "../../adapters/github/gh.ts";',
    'import { gh, ghRead, ghAs } from "../../adapters/github/gh.ts";\nimport { commentOnDetailed } from "../../adapters/github/comments.ts";')
add(UA,
    'import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";',
    'import { LLM_CONTEXT_TAG, withLLMContext } from "../../adapters/github/tags.ts";')
add(UA,
    '''  return [
    // Tagged `exclude`: this is addressed to the person (or the agent they will
    // ask) ON the pull request — the thread that asked learns where the work
    // stands, and the next run reading this thread gains nothing from it.
    LLM_CONTEXT_TAG.write("exclude"),
    `Taking ${report.plan.target} stopped at a pull request: ${report.conflicts.length} file(s) changed on both sides.`,
    "",
    ...report.conflicts.map((path) => `- \\`${path}\\``),
    "",
    `The plan is applied on #${prNumber}, where the conflicts carry markers naming both sides. ${next}`,
  ].join("\\n");''',
    '''  // Tagged `exclude`: this is addressed to the person (or the agent they will
  // ask) ON the pull request — the thread that asked learns where the work
  // stands, and the next run reading this thread gains nothing from it.
  return withLLMContext(
    "exclude",
    [
      `Taking ${report.plan.target} stopped at a pull request: ${report.conflicts.length} file(s) changed on both sides.`,
      "",
      ...report.conflicts.map((path) => `- \\`${path}\\``),
      "",
      `The plan is applied on #${prNumber}, where the conflicts carry markers naming both sides. ${next}`,
    ].join("\\n"),
  );''')
add(UA,
    '''  return [
    LLM_CONTEXT_TAG.write("exclude"),
    `Taking ${report.plan.target} stopped for a look: ${report.plan.kept.length} path(s) the plan will not touch without a person.`,
    "",
    ...report.plan.kept.map((entry) => `- \\`${entry.path}\\` (${entry.upstream})`),
    "",
    `The plan is applied on #${prNumber}, which does not merge itself. Read the kept paths there — ` +
      "each is this repository's words or files against a release that moved elsewhere — and merge by hand when they read right, " +
      "or comment on that pull request and ask an agent to help.",
  ].join("\\n");''',
    '''  return withLLMContext(
    "exclude",
    [
      `Taking ${report.plan.target} stopped for a look: ${report.plan.kept.length} path(s) the plan will not touch without a person.`,
      "",
      ...report.plan.kept.map((entry) => `- \\`${entry.path}\\` (${entry.upstream})`),
      "",
      `The plan is applied on #${prNumber}, which does not merge itself. Read the kept paths there — ` +
        "each is this repository's words or files against a release that moved elsewhere — and merge by hand when they read right, " +
        "or comment on that pull request and ask an agent to help.",
    ].join("\\n"),
  );''')
add(UA,
    '''  return [
    LLM_CONTEXT_TAG.write("exclude"),
    `Taking ${plan.target} onto ${plan.base} is applied on #${prNumber}.`,
    merging
      ? "The repository's checks passed there, and the merge is made; the merge's push starts the deploy."
      : "The repository's checks run on it; once they pass, it can merge.",
  ].join("\\n");''',
    '''  return withLLMContext(
    "exclude",
    [
      `Taking ${plan.target} onto ${plan.base} is applied on #${prNumber}.`,
      merging
        ? "The repository's checks passed there, and the merge is made; the merge's push starts the deploy."
        : "The repository's checks run on it; once they pass, it can merge.",
    ].join("\\n"),
  );''')
add(UA,
    '''      const said = gh("issue", "comment", String(source), "--repo", repo, "--body",
        `${LLM_CONTEXT_TAG.write("exclude")}\\nThis tree is already on ${targetTag}, which is the release asked for. Nothing to do.`);
      if (said.code !== 0) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''',
    '''      const said = commentOnDetailed(repo, source,
        withLLMContext("exclude", `This tree is already on ${targetTag}, which is the release asked for. Nothing to do.`));
      if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''')
add(UA,
    '''      const said = gh("issue", "comment", String(source), "--repo", repo, "--body",
        `${LLM_CONTEXT_TAG.write("exclude")}\\n${targetTag} differs from ${local.manifest.version} by name only: applying it would change nothing on this tree.`);
      if (said.code !== 0) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''',
    '''      const said = commentOnDetailed(repo, source,
        withLLMContext("exclude", `${targetTag} differs from ${local.manifest.version} by name only: applying it would change nothing on this tree.`));
      if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''')
for target, label in (("notice", "the notice"), ("source", "in")):
    pass
for _ in range(2):
    add(UA,
    '''      const told = gh("issue", "comment", String(notice), "--repo", repo, "--body", said);
      if (told.code !== 0) log(`WARN could not report to the notice #${notice}: ${told.stderr.trim()}`);''',
    '''      const told = commentOnDetailed(repo, notice, said);
      if (!told.ok) log(`WARN could not report to the notice #${notice}: ${told.stderr.trim()}`);''')
for _ in range(2):
    add(UA,
    '''      const told = gh("issue", "comment", String(source), "--repo", repo, "--body", said);
      if (told.code !== 0) log(`WARN could not answer in #${source}: ${told.stderr.trim()}`);''',
    '''      const told = commentOnDetailed(repo, source, said);
      if (!told.ok) log(`WARN could not answer in #${source}: ${told.stderr.trim()}`);''')
add(UA,
    '''    const said = gh("issue", "comment", String(source), "--repo", repo, "--body", doneComment(plan, prNumber, merging));
    if (said.code !== 0) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''',
    '''    const said = commentOnDetailed(repo, source, doneComment(plan, prNumber, merging));
    if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);''')

# ---------------------------------------------------------------- notify_limit_reached.ts
NL = "src/entrypoints/machinery/notify_limit_reached.ts"
add(NL,
    'import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";',
    'import { withLLMContext } from "../../adapters/github/tags.ts";')
add(NL,
    '  gh("issue", "comment", values.number, "--body", `${LLM_CONTEXT_TAG.write("exclude")}\\n${notice}`);',
    '''  // No `--repo`: this script is given a number and nothing else, so the repository comes
  // from the environment `gh` already resolves it from. Naming one here would mean reading
  // a repo value this script does not have -- see `adapters/github/comments.ts`.
  gh("issue", "comment", values.number, "--body", withLLMContext("exclude", notice));''')

# ---------------------------------------------------------------- stop_on_pr_close.ts
SP = "src/entrypoints/machinery/stop_on_pr_close.ts"
add(SP,
    'import { LLM_CONTEXT_TAG, STOP_TAG } from "../../adapters/github/tags.ts";',
    'import { STOP_TAG, withLLMContext } from "../../adapters/github/tags.ts";')
add(SP,
    '''  return [
    LLM_CONTEXT_TAG.write("exclude"),
    STOP_TAG.write("requested"),
    stopOnPullRequestCloseNotice(args.number, args.merged),
  ].join("\\n");''',
    '''  return withLLMContext(
    "exclude",
    [STOP_TAG.write("requested"), stopOnPullRequestCloseNotice(args.number, args.merged)].join("\\n"),
  );''')

# ---------------------------------------------------------------- claim_turn.ts
CT = "src/entrypoints/machinery/claim_turn.ts"
add(CT,
    'import { DISPATCH_TAG, LLM_CONTEXT_TAG, TOOK_TAG } from "../../adapters/github/tags.ts";',
    'import { DISPATCH_TAG, TOOK_TAG, withLLMContext } from "../../adapters/github/tags.ts";')
add(CT,
    '  return [LLM_CONTEXT_TAG.write("exclude"), TOOK_TAG.write(args), CLAIM_NOTICE].join("\\n");',
    '  return withLLMContext("exclude", [TOOK_TAG.write(args), CLAIM_NOTICE].join("\\n"));')
add(CT,
    '''  return `${LLM_CONTEXT_TAG.write("exclude")}\\n${DISPATCH_TAG.write(agent)}\\n` +
    `Atomaton: \\`${agent}\\` starting on this ${noun}.`;''',
    '''  return withLLMContext(
    "exclude",
    `${DISPATCH_TAG.write(agent)}\\n` + `Atomaton: \\`${agent}\\` starting on this ${noun}.`,
  );''')

# ---------------------------------------------------------------- dispatch.ts
DA = "src/adapters/actions/dispatch.ts"
add(DA,
    '''  const body =
    `${LLM_CONTEXT_TAG.write("exclude")}\\n${DISPATCH_TAG.write(d.agent)}\\n` +
    `Atomaton: \\`${d.agent}\\` starting on this ${d.type === "pr" ? "pull request" : "issue"}.`;''',
    '''  const body = withLLMContext(
    "exclude",
    `${DISPATCH_TAG.write(d.agent)}\\n` +
      `Atomaton: \\`${d.agent}\\` starting on this ${d.type === "pr" ? "pull request" : "issue"}.`,
  );''')

# ---------------------------------------------------------------- aggregation.ts
AG = "src/app/aggregation.ts"
add(AG,
    '          "--body", `${LLM_CONTEXT_TAG.write("exclude")}\\n${SUB_RESULT_TAG.write(opts.closedNum)}\\n${line}`,',
    '          "--body", withLLMContext("exclude", `${SUB_RESULT_TAG.write(opts.closedNum)}\\n${line}`),')
add(AG,
    '''    `${LLM_CONTEXT_TAG.write("exclude")}\\n` +
    `Atomaton: this sub-issue's completion could not be aggregated into this issue — ` +''',
    '''    withLLMContext("exclude", `Atomaton: this sub-issue's completion could not be aggregated into this issue — ` +''')
add(AG,
    '''    `sub-issues again to retry the aggregation.`;''',
    '''    `sub-issues again to retry the aggregation.`);''')

# ---------------------------------------------------------------- dispatch-targets.ts
DT = "src/adapters/actions/dispatch-targets.ts"
add(DT,
    '  const body = `${LLM_CONTEXT_TAG.write("include")}\\n${DISPATCH_TAG.write(agent)}\\n\\n${request.directive}`;',
    '  const body = withLLMContext("include", `${DISPATCH_TAG.write(agent)}\\n\\n${request.directive}`);')

from collections import Counter
wanted = Counter((path, old) for path, old, _ in EDITS)
failures = []
for path, old, new in EDITS:
    s = open(path, encoding="utf-8").read()
    n = s.count(old)
    if n != wanted[(path, old)]:
        failures.append((path, n, old.split("\n")[0][:90]))

if failures:
    for f in failures:
        print("MISS", f)
    sys.exit(1)

for path, old, new in EDITS:
    s = open(path, encoding="utf-8").read()
    open(path, "w", encoding="utf-8").write(s.replace(old, new, 1))
print("applied", len(EDITS), "edits")
