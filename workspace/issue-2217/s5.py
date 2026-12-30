import re
def sub(path, old, new, count=1):
    s = open(path).read()
    assert s.count(old) == count, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))

P = "src/adapters/github/ops/issue.ts"
sub(P, """ * issue.ts — the issue component. It holds the close: the one place an issue is closed,
 * by either API. `tests/contract/issue-close-sites.test.ts` holds that.
""", """ * issue.ts — the issue component: the one place an issue is opened, rewritten (title or
 * body) or closed. `tests/contract/issue-write-sites.test.ts` and
 * `tests/contract/issue-close-sites.test.ts` hold that.
""")
sub(P, """/** Close one issue. No retry""", """/** Open one issue. No retry: a create that is repeated can open two. */
export function createIssue(
  repo: string,
  issue: { title: string; body: string; labels?: readonly string[] },
): RunResult {
  return gh(
    "issue", "create", "--repo", repo, "--title", issue.title, "--body", issue.body,
    ...(issue.labels ?? []).flatMap((label) => ["--label", label]),
  );
}

/** Replace an issue's body, and its title when one is given. No retry. */
export function editIssue(
  repo: string,
  number: number | string,
  content: { title?: string; body: string },
): RunResult {
  const { title, body } = content;
  return gh(
    "issue", "edit", String(number), "--repo", repo,
    ...(title === undefined ? [] : ["--title", title]),
    "--body", body,
  );
}

/** Close one issue. No retry""")

P = "src/entrypoints/machinery/lib/notice-issue.ts"
sub(P, "notice-issue.ts — the one open issue the notice keeps, and who may close it.", "notice-issue.ts — the one open issue a notice keeps: finding it and writing it.")
sub(P, 'import { ghRead } from "../../../adapters/github/gh.ts";\n', 'import { ghRead, type RunResult } from "../../../adapters/github/gh.ts";\nimport { createIssue, editIssue } from "../../../adapters/github/ops/issue.ts";\n')
sub(P, """function log(message: string): void {""", """/**
 * Write the notice: open it when `standing` is `0`, rewrite its body otherwise.
 *
 * The title is rewritten only for a notice whose title says something that changes
 * (`retitle`); the others leave a standing title as whoever last wrote it left it.
 */
export function writeNotice(
  repo: string,
  standing: number,
  notice: { title: string; body: string },
  options: { retitle?: boolean } = {},
): RunResult {
  if (standing === 0) return createIssue(repo, notice);
  return editIssue(repo, standing, options.retitle ? notice : { body: notice.body });
}

function log(message: string): void {""")

P = "src/entrypoints/machinery/patrol-runner-health.ts"
sub(P, 'import { gh, ghJson }', 'import { ghJson }')
sub(P, 'import { findOpenNotice }', 'import { findOpenNotice, writeNotice }')
sub(P, "function syncWaitingNotice", "export function syncWaitingNotice")
sub(P, """  const result =
    notice === 0
      ? gh("issue", "create", "--repo", repo, "--title", RUNNER_STALL_TITLE, "--body", stalledRunsBody(stalled, QUEUED_ALERT_MINUTES, repo.split("/")[0]))
      : gh("issue", "edit", String(notice), "--repo", repo, "--body", stalledRunsBody(stalled));
""", """  const body = notice === 0 ? stalledRunsBody(stalled, QUEUED_ALERT_MINUTES, repo.split("/")[0]) : stalledRunsBody(stalled);
  const result = writeNotice(repo, notice, { title: RUNNER_STALL_TITLE, body });
""")
sub(P, """    const result =
      notice === 0
        ? gh("issue", "create", "--repo", repo, "--title", JOBLESS_RUN_TITLE, "--body", body)
        : gh("issue", "edit", String(notice), "--repo", repo, "--body", body);
""", """    const result = writeNotice(repo, notice, { title: JOBLESS_RUN_TITLE, body });
""")

P = "src/entrypoints/machinery/notify-new-release.ts"
sub(P, 'import { gh, ghRead }', 'import { ghRead }')
sub(P, 'import { findOpenNotice, NOTICE_MARKER } from "./lib/notice-issue.ts";', 'import { findOpenNotice, NOTICE_MARKER, writeNotice } from "./lib/notice-issue.ts";')
sub(P, """  const written =
    existing === 0
      ? gh("issue", "create", "--repo", repo, "--title", title, "--body", body)
      : gh("issue", "edit", String(existing), "--repo", repo, "--title", title, "--body", body);
""", """  const written = writeNotice(repo, existing, { title, body }, { retitle: true });
""")

P = "src/entrypoints/machinery/lib/follow-up-issue.ts"
sub(P, 'import { gh, ghRead }', 'import { ghRead }')
sub(P, 'import { closeIssue }', 'import { closeIssue, createIssue }')
sub(P, """  const created = gh(
    "issue", "create", "--repo", request.repo,
    "--title", request.title,
    "--body", request.body,
  );
""", """  const created = createIssue(request.repo, { title: request.title, body: request.body });
""")

P = "src/entrypoints/machinery/report-config-findings.ts"
sub(P, 'import { gh } from "../../adapters/github/gh.ts";\n', 'import { gh } from "../../adapters/github/gh.ts";\nimport { createIssue } from "../../adapters/github/ops/issue.ts";\n')
sub(P, """    const created = gh(
      "issue", "create", "--repo", repo,
      "--title", findingTitle(fields),
      "--body", body,
    );
""", """    const created = createIssue(repo, { title: findingTitle(fields), body });
""")

P = "src/entrypoints/tools/mcp/lib/github/issues.ts"
sub(P, 'import { closeIssue }', 'import { closeIssue, createIssue, editIssue }')
for b in ["body", "filedBody"]:
    sub(P, f"""  const cmd = ["issue", "create", "--repo", REPO, "--title", title, "--body", {b}];
  for (const l of labels) cmd.push("--label", l);

  const {{ code, stdout, stderr }} = gh(...cmd);
""", f"""  const {{ code, stdout, stderr }} = createIssue(REPO, {{ title, body{'' if b=='body' else ': filedBody'}, labels }});
""")
sub(P, 'gh("issue", "edit", String(a.issue), "--repo", REPO, "--body", body)', 'editIssue(REPO, a.issue, { body })')
s = open(P).read()
if not re.search(r"\bgh\(", s):
    sub(P, "import { gh, ghGraphql }", "import { ghGraphql }")

P = "tests/contract/write-imports.test.ts"
for f in ["lib/follow-up-issue", "notify-new-release", "patrol-runner-health"]:
    sub(P, f'  "src/entrypoints/machinery/{f}.ts",\n', "")
