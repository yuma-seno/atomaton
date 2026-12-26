import { mkdtempSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runWithFakeGh, scriptPath, type FakeGhRule } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { bot, claim, done, nodeRules, person } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/node-fixture.ts";

const MARKER_ID = 555;
const probe = bot(MARKER_ID, "Atomaton: probe.");
const running = [person(100, "/engineer"), claim(101, 100)];

function extractGhCallsLines(stderr: string): string[] {
  return stderr
    .split("\n")
    .filter((line) => line.includes("[gh-calls]"));
}

function report(name: string, r: ReturnType<typeof runWithFakeGh>, extra = "") {
  const lines = extractGhCallsLines(r.stderr);
  const ghCallsStr = lines.length > 0 ? lines.join(" | ") : "(no [gh-calls] line printed; 0 counted calls)";
  console.log(`${name}: status=${r.status} rawGhInvocations=${r.ghCalls.length}${extra ? " " + extra : ""}`);
  console.log(`  ${ghCallsStr}`);
  if (r.status !== 0 && r.stderr.trim()) {
    console.log(`  stderr: ${r.stderr.trim().replace(/\n/g, " \\n ")}`);
  }
}

function runGuard(
  name: string,
  comments: object[],
  options: {
    liveRun?: boolean;
    commands?: number;
    parsed?: boolean;
    state?: "open" | "closed";
    body?: string;
  } = {},
) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-measure-guard-"));
  const output = join(dir, "output");
  try {
    const r = runWithFakeGh(
      scriptPath("guard-comment-during-run.ts"),
      [
        "--number", "9", "--comment-id", "123", "--commenter", "octocat",
        ...(options.parsed === false ? [] : ["--parsed", "true"]),
        "--state", options.state ?? "open",
        "--commands", String(options.commands ?? 1),
      ],
      {
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output, ATOMATON_GH_CALLS_FILE: "" },
        rules: [
          ...nodeRules(9, comments, options),
          { match: ["api", "issues/comments/123", "--jq"], stdout: options.body ?? "/reviewer" },
          { match: ["api", "DELETE"] },
          { match: ["issue", "comment"] },
        ],
      },
    );
    const written = existsSync(output) ? readFileSync(output, "utf8").trim().replace(/\n/g, ",") : "";
    report(name, r, written ? `output=[${written}]` : "");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function runDeliver(name: string, comments: object[], options: { liveRun?: boolean } = {}) {
  const listing = [probe, ...comments];
  const r = runWithFakeGh(
    scriptPath("deliver-pending.ts"),
    ["--number", "9", "--type", "issue"],
    {
      env: { GITHUB_REPOSITORY: "owner/repo", ATOMATON_GH_CALLS_FILE: "" },
      rules: [
        { match: ["api", "issues/9/comments", "POST"], stdout: String(MARKER_ID) },
        ...nodeRules(9, listing, options),
        { match: ["workflow", "run"] },
      ],
    },
  );
  const dispatched = r.ghCalls.filter((c) => c[0] === "workflow").length;
  report(name, r, `dispatched=${dispatched}`);
}

function runStopOnPrClose(name: string, comments: object[], merged = true) {
  const rules: FakeGhRule[] = [
    { match: ["api", "comments"], code: 0, stdout: JSON.stringify(comments) },
    {
      match: ["run", "list", "atomaton-runner.yml"],
      stdout: JSON.stringify([
        { databaseId: 7, displayTitle: "reviewer on #455", status: "in_progress", createdAt: "2026-01-01T00:00:00Z", conclusion: "" },
      ]),
    },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["api", "repos/owner/repo/issues/455"], stdout: JSON.stringify({ state: "closed", pull_request: {} }) },
    { match: ["issue", "comment"] },
  ];
  const r = runWithFakeGh(
    scriptPath("stop-on-pr-close.ts"),
    ["--number", "455", "--merged", String(merged)],
    {
      env: { GITHUB_REPOSITORY: "owner/repo", ATOMATON_GH_CALLS_FILE: "" },
      rules,
    },
  );
  const posted = r.ghCalls.filter((c) => c[0] === "issue" && c[1] === "comment").length;
  report(name, r, `posted=${posted}`);
}

console.log("=== AFTER (HEAD = 13b98c5e) ===");
runGuard("1. guard idle (1 command)", [person(123, "/engineer")], { commands: 1 });
runGuard("2. guard running (1 command)", [...running, person(123, "/reviewer")], { liveRun: true, commands: 1 });
runGuard("3. guard plain comment (commands=0, parsed=true)", [...running, person(123, "a note")], { liveRun: true, commands: 0, parsed: true, body: "a note" });
runGuard("4. guard non-writer (parsed=false, commands=1)", [person(123, "/engineer")], { parsed: false, commands: 1 });
runGuard("5. guard closed issue", [person(123, "/engineer")], { state: "closed", commands: 1 });
runDeliver("6. deliver-pending no pending", [person(100, "/engineer"), claim(101, 100), done(102, 100)]);
runDeliver("7. deliver-pending pending (dispatches)", [person(100, "/engineer"), claim(101, 100), person(102, "/reviewer"), done(103, 100)]);
runStopOnPrClose("8. stop-on-pr-close empty thread", [], true);
runStopOnPrClose("9. stop-on-pr-close running (posts stop)", [person(10, "/reviewer"), claim(11, 10, 7)], true);
