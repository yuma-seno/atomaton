/**
 * Reproduction for #881: conflict-marker labels are basename, so two files
 * sharing a basename conflict identically-labelled in one update PR.
 */
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { applyPlan } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/lib/update-apply.ts";
import { planUpdate } from "/home/runner/work/atomaton/atomaton/src/domain/machinery/update-plan.ts";

const real = "/home/runner/work/atomaton/atomaton/src/";
const dir = mkdtempSync(join(tmpdir(), "repro-881-"));
try {
  const paths = [`${real}skills/one/SKILL.md`, `${real}skills/two/SKILL.md`];
  const base = new Map(paths.map((p) => [p, "h1\nh2"]));
  const theirs = new Map(paths.map((p) => [p, "h1\ntheirs"]));
  const ours = new Map(paths.map((p) => [p, "h1\nours"]));

  const plan = planUpdate("v1", "v2", base, theirs, ours);
  const applied = applyPlan(dir, plan, base, theirs, ours);
  if ("why" in applied) throw new Error(applied.why);
  console.log("conflicts:", JSON.stringify(applied.result.conflicts));
  for (const p of paths) {
    const content = readFileSync(join(dir, p), "utf8");
    const first = content.split("\n").find((l) => l.startsWith("<<<<<<<"));
    console.log(`${p}: ${first}`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
