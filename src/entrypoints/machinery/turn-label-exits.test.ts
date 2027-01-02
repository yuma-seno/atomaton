import { describe, expect, test } from "bun:test";
import { COMMENT_READBACK_RULES, commentWrites, makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { addedLabels, removedLabels } from "./testing/label-writes.ts";

/**
 * Every way a run can end leaves one label state (#1769): no `atomaton/in-progress` on a
 * node whose thread says a person holds the turn. The three writers that can move the
 * label after a run — the runner's last step (`manage-turn-labels.ts --act reconciling`),
 * the watch over the finished run (`reconcile-run-ending.ts`) and the patrol pass — are
 * each run over the SAME thread, so a way of ending that one of them leaves wrong is
 * caught by the other two agreeing with each other and not with it.
 *
 * What a fake `gh` cannot show is a run that vanishes; each row is the thread such a
 * death leaves, and the run list is empty, which is how the infrastructure reports it.
 * `recover` and `!stop` add no ending of their own: `/<agent> recover` only selects the
 * session mode of an ordinary run (it then takes the turn like any other), and the stop's
 * label move is `request-stop.ts`'s own, covered in its test.
 */

const REPO = "o/r";
const NUMBER = 7;
const ASK = 55;
const RUN = 424242;
const AT = "2026-12-03T04:59:00Z";

const bot = (body: string, id: number) => ({ id, body, user: { type: "Bot" }, created_at: AT });
const claim = `<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:took=${ASK} run=${RUN} -->\nAtomaton: claimed this turn.`;
const request = bot(`<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: \`engineer\` starting on this issue.`, ASK);
const ended = (verb: string, answers = ASK, run = RUN) => `<!-- atomaton:ended=${verb} answers=${answers} run=${run} -->`;

const rows: [string, Record<string, unknown>[]][] = [
  ["done", [request, bot(claim, 56), bot(ended("done"), 57)]],
  ["stopped", [request, bot(claim, 56), bot(ended("stopped"), 57)]],
  ["limit", [request, bot(claim, 56), bot(ended("limit"), 57)]],
  ["tool failure / agent error: claimed, never reported", [request, bot(claim, 56)]],
  ["cancelled, runner lost or timed out: claimed, never reported", [request, bot(claim, 56)]],
  // Setup failed after the claim, so "Run agent" was skipped. The step that closes the claim
  // writes this notice (`report-cancelled-run.ts`, see the test below); the release step
  // then reads it and hands the node to a person.
  [
    "claimed, Run agent skipped by a setup failure: the claim is closed by the notice",
    [request, bot(claim, 56), bot(ended("done"), 57)],
  ],
  [
    "died after a hand-off started it",
    // The marker names the hand-off it dispatched (`dispatches=`), as production's does: the
    // request is then handed over, so the run's death, not the old request, decides the turn.
    [bot(ended("handoff", 41, 9), 40), bot(`<!-- atomaton:dispatches=40 -->\n${request.body}`, ASK), bot(claim, 56)],
  ],
];

function rulesFor(comments: Record<string, unknown>[]): FakeGhRule[] {
  return [
    { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: NUMBER }]) },
    { match: ["api", `issues/${NUMBER}/comments`, "POST"], stdout: "1001" },
    { match: ["api", `issues/${NUMBER}/comments`], stdout: JSON.stringify(comments) },
    { match: ["api", "graphql"], stdout: JSON.stringify({ data: { repository: { issue: { subIssues: { nodes: [] } } } } }) },
    { match: ["issue", "comment"], stdout: "" },
    { match: ["label", "create"], stdout: "" },
    { match: ["api", "labels"], stdout: "" },
    {
      match: ["run", "list", "atomaton-runner.yml"],
      stdout: JSON.stringify([{ databaseId: RUN, displayTitle: `engineer on #${NUMBER}`, status: "completed", conclusion: "cancelled", createdAt: AT }]),
    },
    { match: ["run", "list"], stdout: "[]" },
    // The run the claim names, as GitHub reports it once it is over — whatever way it ended.
    ...[RUN, 9].map((id) => ({ match: ["api", `actions/runs/${id}`], stdout: JSON.stringify({ status: "completed", conclusion: "cancelled" }) })),
    {
      match: ["api", `issues/${NUMBER}`],
      stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: [{ name: "atomaton/in-progress" }] }),
    },
  ];
}

const entrypoints: [string, string, string[]][] = [
  ["the runner's last step", "manage-turn-labels.ts", ["--act", "reconciling", "--number", String(NUMBER), "--repo", REPO]],
  [
    "the watch over the finished run",
    "reconcile-run-ending.ts",
    ["--display-title", `engineer on #${NUMBER}`, "--run-id", String(RUN), "--started-at", "2026-12-03T05:00:00Z", "--conclusion", "cancelled"],
  ],
  ["the patrol pass", "patrol-turns.ts", ["--repo", REPO]],
];

describe("turn labels after a run ends", () => {
  for (const [ending, comments] of rows) {
    for (const [who, script, args] of entrypoints) {
      test(`${ending}: ${who} leaves the person's label and no in-progress`, () => {
        const dir = makeConfigDir({ patrol: { mode: "on" } });
        try {
          const r = runWithFakeGh(scriptPath(script), args, { rules: rulesFor(comments), env: { GITHUB_REPOSITORY: REPO }, cwd: dir });
          expect(r.status).toBe(0);
          expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
          expect(addedLabels(r.ghCalls)).toEqual(["atomaton/waiting-for-person"]);
        } finally {
          removeTemp(dir);
        }
      });
    }
  }
});

describe("a claimed run whose Run agent was skipped", () => {
  test("the closing step writes a notice with a run URL, and the thread it leaves frees the node", () => {
    const dir = makeConfigDir({});
    try {
      const claimed = [request, bot(claim, 56)];
      const posted = runWithFakeGh(
        scriptPath("report-cancelled-run.ts"),
        ["--number", String(NUMBER), "--agent", "engineer", "--ask", String(ASK), "--run-id", String(RUN)],
        { rules: [...COMMENT_READBACK_RULES, ...rulesFor(claimed)], env: { GITHUB_REPOSITORY: REPO, GITHUB_SERVER_URL: "https://github.com" }, cwd: dir },
      );
      expect(posted.status).toBe(0);
      const body = commentWrites(posted.ghCalls)[0]?.body ?? "";
      expect(body).toContain(ended("done").slice(0, 25));
      expect(body).toContain(`answers=${ASK} run=${RUN}`);
      expect(body).toContain(`https://github.com/${REPO}/actions/runs/${RUN}`);
      // What the notice writes, the release step reads: with the notice as the newest word
      // the label move gives the node back instead of keeping the run's own claim.
      const after = runWithFakeGh(
        scriptPath("manage-turn-labels.ts"),
        ["--act", "reconciling", "--number", String(NUMBER), "--repo", REPO],
        { rules: rulesFor([...claimed, bot(body, 57)]), env: { GITHUB_REPOSITORY: REPO }, cwd: dir },
      );
      expect(after.status).toBe(0);
      expect(removedLabels(after.ghCalls)).toEqual(["atomaton/in-progress"]);
      expect(addedLabels(after.ghCalls)).toEqual(["atomaton/waiting-for-person"]);
    } finally {
      removeTemp(dir);
    }
  });
});
