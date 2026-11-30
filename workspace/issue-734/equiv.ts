/**
 * Differential check, not part of the repository: the same wire input through the
 * old `decideMergeReadiness` (main at 50fc85a) and the new one, with the adapter's
 * translation applied on the way in. Every field of the result must be identical.
 */
const OLD = "/tmp/atomaton-workspace/old/merge-readiness.ts";
const NEW = "/home/runner/work/atomaton/atomaton/src/domain/delivery/merge-readiness.ts";

const oldMod = await import(OLD);
const newMod = await import(NEW);

const VERDICT: Record<string, string> = {
  CLEAN: "clear",
  UNSTABLE: "unrequired-failure",
  DRAFT: "draft",
  DIRTY: "conflicting",
  BEHIND: "behind",
  BLOCKED: "blocked",
  UNKNOWN: "unknown",
};
const PASSING = new Set(["success", "neutral", "skipped"]);

function translate(old: any): any {
  const evidence = { mergeStateStatus: old.mergeStateStatus, state: old.state };
  return {
    ...old,
    verdict: VERDICT[(old.mergeStateStatus ?? "").toUpperCase()] ?? "unknown",
    evidence,
    isOpen: (old.state ?? "").toUpperCase() === "OPEN",
    checks: old.checks.map((c: any) => ({
      name: c.name,
      outcome:
        c.status !== "completed"
          ? "pending"
          : PASSING.has((c.conclusion ?? "").toLowerCase())
            ? "passing"
            : "failing",
      evidence: { status: c.status, conclusion: c.conclusion },
      ...(c.detailsUrl ? { detailsUrl: c.detailsUrl } : {}),
    })),
    activeRuns: old.activeRuns.map((r: any) => ({ name: r.name, evidence: { status: r.status } })),
  };
}

const mergeStates = ["CLEAN", "UNSTABLE", "DRAFT", "DIRTY", "BEHIND", "BLOCKED", "HAS_HOOKS", "UNKNOWN", "", "clean", "dirty"];
const states = ["OPEN", "CLOSED", ""];
const checkSets = [
  [],
  [{ name: "check", status: "completed", conclusion: "success" }],
  [{ name: "check", status: "in_progress", conclusion: null }],
  [{ name: "check", status: "completed", conclusion: "failure", detailsUrl: "https://example/run/1" }],
  [
    { name: "check", status: "completed", conclusion: "success" },
    { name: "lint", status: "completed", conclusion: "cancelled" },
  ],
  [{ name: "check", status: "queued", conclusion: null }],
  [{ name: "check", status: "completed", conclusion: null }],
  [{ name: "check", status: "completed", conclusion: "SKIPPED" }],
];
const runSets = [
  [],
  [{ name: "pull-request-checks", status: "in_progress" }],
  [
    { name: "a", status: "queued" },
    { name: "b", status: "in_progress" },
    { name: "c", status: "requested" },
  ],
];
const checkLists = [["check"], [], ["check", "lint"]];

let compared = 0;
const disagreements: string[] = [];

for (const mergeStateStatus of mergeStates)
  for (const state of states)
    for (const isDraft of [false, true])
      for (const requiredChecksEnforceable of [false, true])
        for (const checks of checkSets)
          for (const activeRuns of runSets)
            for (const requiredChecks of checkLists)
              for (const authoredByAgent of [true, false])
                for (const stackedMerge of [true, false]) {
                  const base = {
                    mergeStateStatus,
                    isDraft,
                    authoredByAgent,
                    state,
                    checks,
                    activeRuns,
                    requiredChecks,
                    requiredChecksEnforceable,
                    stackedMerge,
                    mergePolicy: "auto",
                    governancePaths: [],
                    gateMatches: [],
                    gateProblems: [],
                  };
                  const before = JSON.stringify(oldMod.decideMergeReadiness(base));
                  const after = JSON.stringify(newMod.decideMergeReadiness(translate(base)));
                  compared++;
                  if (before !== after) {
                    disagreements.push(`${JSON.stringify(base)}\n  old ${before}\n  new ${after}`);
                  }
                }

// The fields that are not part of the sweep, checked once each way.
for (const extra of [
  { mergePolicy: "manual" },
  { governancePaths: [".github/workflows/ci.yml"] },
  { governanceUnknown: "gh pr view failed: 502" },
  { gateMatches: [{ reason: "x", evidence: ["db/a.sql"] }] },
  { gateProblems: ["bad"] },
]) {
  const base = {
    mergeStateStatus: "CLEAN",
    isDraft: false,
    authoredByAgent: true,
    state: "OPEN",
    checks: [{ name: "check", status: "completed", conclusion: "success" }],
    activeRuns: [],
    requiredChecks: ["check"],
    requiredChecksEnforceable: true,
    stackedMerge: false,
    mergePolicy: "auto",
    governancePaths: [],
    gateMatches: [],
    gateProblems: [],
    ...extra,
  };
  const before = JSON.stringify(oldMod.decideMergeReadiness(base));
  const after = JSON.stringify(newMod.decideMergeReadiness(translate(base)));
  compared++;
  if (before !== after) disagreements.push(`${JSON.stringify(base)}\n  old ${before}\n  new ${after}`);
}

console.log(`compared ${compared} inputs`);
if (disagreements.length > 0) {
  console.log(`DISAGREEMENTS: ${disagreements.length}`);
  for (const d of disagreements.slice(0, 5)) console.log(d);
  process.exit(1);
}
console.log("identical");
