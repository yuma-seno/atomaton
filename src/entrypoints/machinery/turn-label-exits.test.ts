import { describe, expect, test } from "bun:test";
import { makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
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
  [
    "died after a hand-off started it",
    [bot(ended("handoff", 41, 9), 40), request, bot(claim, 56)],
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
    ["--display-title", `engineer on #${NUMBER}`, "--run-id", String(RUN), "--run-url", "https://github.com/o/r/actions/runs/1", "--started-at", "2026-12-03T05:00:00Z", "--conclusion", "cancelled"],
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
