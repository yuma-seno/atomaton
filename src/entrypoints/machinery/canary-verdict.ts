#!/usr/bin/env bun
/**
 * canary-verdict.ts — promote or hold a prerelease, decided from what the canary showed.
 *
 * A release is published as a prerelease first; the canary repository takes the
 * update and runs one agent. This script only judges the facts collected from that
 * trial. It calls no `gh` and writes nothing: a missing or unreadable fact is a
 * `hold`, never a `promote`.
 *
 * Usage: canary-verdict.ts [INPUT.json]     (reads stdin when no file is given)
 *
 * Input (JSON):
 *   {
 *     "tag": "v0.45.16",
 *     "update": { "conclusion": "success" },
 *     "canaryVersion": "v0.45.16",
 *     "headRuns": [ { "name": "check", "status": "completed", "conclusion": "success" } ],
 *     "probe": { "conclusion": "success" }       // the atomaton-runner.yml run, or
 *     "probe": { "startFailure": "dispatch refused: ..." }   // it never started
 *   }
 *   `conclusion` is a workflow run conclusion (or null while still running).
 *
 * Output (JSON on stdout): { "verdict": "promote" | "hold", "reasons": string[] }
 *   `reasons` is empty on promote; on hold it lists every failing condition as a
 *   sentence a person can act on. Exit code is 0 whenever a verdict was produced
 *   (2 only for an unreadable invocation), so the caller reads the JSON.
 *
 * "Every run on the head must be clean" has the same shape as the merge signal in
 * `adapters/github/merge-signals.ts`, but nothing is shared with it: that module
 * decides merges, this one gates a release.
 */
import { readFileSync } from "node:fs";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript<Record<string, never>>(import.meta.url);

export interface RunFact {
  name?: unknown;
  status?: unknown;
  conclusion?: unknown;
}

export interface CanaryFacts {
  tag?: unknown;
  update?: { conclusion?: unknown } | null;
  canaryVersion?: unknown;
  headRuns?: unknown;
  probe?: { conclusion?: unknown; startFailure?: unknown } | null;
}

export interface Verdict {
  verdict: "promote" | "hold";
  reasons: string[];
}

const isText = (v: unknown): v is string => typeof v === "string" && v !== "";

export function canaryVerdict(facts: CanaryFacts | null | undefined): Verdict {
  const reasons: string[] = [];
  const f = facts ?? {};
  const tag = isText(f.tag) ? f.tag : undefined;
  if (!tag) reasons.push("入力に対象の tag がないため、判定できない");

  // update run
  const update = f.update?.conclusion;
  if (f.update == null) reasons.push("update run の結果が入力にない");
  else if (update !== "success") {
    reasons.push(`canary の update run が success ではない (conclusion: ${String(update ?? "未完了")})`);
  }

  // version
  if (!isText(f.canaryVersion)) {
    reasons.push("canary の .github/atomaton-release.json の version が読めない");
  } else if (tag && f.canaryVersion !== tag) {
    reasons.push(`canary の version が ${f.canaryVersion} で、対象 ${tag} に更新されていない`);
  }

  // every run on the head, not just the required ones
  if (!Array.isArray(f.headRuns)) {
    reasons.push("取り込み PR head の run 一覧が入力にない");
  } else {
    for (const r of f.headRuns as RunFact[]) {
      const name = isText(r?.name) ? r.name : "(名前不明)";
      if (r?.conclusion === "startup_failure" || r?.conclusion === "failure") {
        reasons.push(`取り込み PR head の run「${name}」が ${String(r.conclusion)} で終わった`);
      }
    }
  }

  // probe
  if (f.probe == null) {
    reasons.push("probe run の結果が入力にない");
  } else if (isText(f.probe.startFailure)) {
    reasons.push(`probe run を起動できなかった: ${f.probe.startFailure}`);
  } else if (f.probe.conclusion !== "success") {
    reasons.push(`probe run が success ではない (conclusion: ${String(f.probe.conclusion ?? "未完了")})`);
  }

  return reasons.length === 0 ? { verdict: "promote", reasons } : { verdict: "hold", reasons };
}

function main(): void {
  const file = Bun.argv[2];
  let facts: CanaryFacts | null = null;
  try {
    facts = JSON.parse(readFileSync(file ?? 0, "utf8")) as CanaryFacts;
  } catch (e) {
    // Unreadable input is still a verdict: hold, never promote.
    const result: Verdict = {
      verdict: "hold",
      reasons: [`入力の JSON が読めない: ${e instanceof Error ? e.message : String(e)}`],
    };
    console.log(JSON.stringify(result));
    return;
  }
  console.log(JSON.stringify(canaryVerdict(facts)));
}

if (import.meta.main) main();
