/**
 * A downstream repository as an install or an update leaves it: only the built `dist/.github`,
 * never this repository's own `.github/`. This repository keeps its own `models.yaml`, which is
 * how a release that stopped shipping one once passed its own update pull request. Here the
 * file is removed from the copy, and the check and the run must stop on the same sentence.
 */
import { describe, expect, test } from "bun:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MODELS_FILE } from "../../src/domain/machinery/machinery-layout.ts";
import { MODELS_MISSING_MESSAGE } from "../../src/adapters/runner/models.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

const DIST = join(process.cwd(), "dist");
const built = existsSync(join(DIST, ".github", "atomaton-runtime", "scripts", "validate-deliverable.ts"));

function downstream(withModels: boolean): string {
  const root = mkdtempSync(join(tmpdir(), "downstream-"));
  cpSync(join(DIST, ".github"), join(root, ".github"), { recursive: true });
  if (!withModels) rmSync(join(root, MODELS_FILE));
  return root;
}

function run(root: string, script: string, args: string[]): { code: number; output: string } {
  const proc = Bun.spawnSync({
    cmd: ["bun", join(root, ".github", "atomaton-runtime", "scripts", script), ...args],
    cwd: root,
    env: { ...hermeticEnv(), ATOMATON_MACHINERY_ROOT: root },
    stdout: "pipe",
    stderr: "pipe",
  });
  return { code: proc.exitCode ?? -1, output: `${proc.stdout}${proc.stderr}` };
}

function both(root: string): Array<{ code: number; output: string }> {
  const out = join(root, "composed", "engineer.md");
  mkdirSync(join(root, "composed"), { recursive: true });
  return [
    run(root, "validate-deliverable.ts", ["--root", root, "--report", join(root, "report.txt")]),
    run(root, "compose-agent-def.ts", ["--agent", "engineer", "--present", "OPENAI_API_KEY,CLAUDE_CODE_OAUTH_TOKEN", "--out", out]),
  ];
}

describe.skipIf(!built)("a downstream tree built from dist/.github", () => {
  test("without models.yaml, the pull request check and the run both exit 1 with the same message", () => {
    const root = downstream(false);
    try {
      for (const { code, output } of both(root)) {
        expect(code, output).toBe(1);
        expect(output).toContain(MODELS_MISSING_MESSAGE);
      }
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("with the models.yaml the release ships, neither stops on it", () => {
    const root = downstream(true);
    try {
      for (const { output } of both(root)) expect(output).not.toContain(MODELS_MISSING_MESSAGE);
      const [check, compose] = both(root);
      expect(compose!.code, compose!.output).toBe(0);
      expect(check!.code, check!.output).toBe(0);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
