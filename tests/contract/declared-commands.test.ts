/**
 * What a check's or a deployment's `commands` do when the generated step runs them,
 * in a real `bash`. The workflows are read from `dist/`, so `bun run synth` first.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

type Workflow = { jobs: Record<string, { steps: { name?: string; run?: string }[] }> };

const carriers = [
  { file: "atomaton-check.yml", job: "checks-w1", step: "Run this check's commands" },
  { file: "atomaton-deploy.yml", job: "deploy-w1", step: "Run this deployment's commands" },
];

describe.each(carriers)("the commands step of $file", (carrier) => {
  function run(commands: string[]): { status: number | null; stdout: string } {
    const workflow = Bun.YAML.parse(readFileSync(`dist/.github/workflows/${carrier.file}`, "utf8")) as Workflow;
    const body = workflow.jobs[carrier.job]?.steps.find((step) => step.name === carrier.step)?.run;
    if (!body) throw new Error(`no step named "${carrier.step}"`);
    // How GitHub starts a step that names `shell: bash`, as both of these do.
    return spawnSync("bash", ["--noprofile", "--norc", "-e", "-o", "pipefail", "-c", body.replaceAll("${{ matrix.name }}", "probe")], {
      encoding: "utf8",
      env: { PATH: process.env.PATH, ATOMATON_COMMANDS: JSON.stringify(commands) },
    });
  }

  test("a multi-line element runs in one shell", () => {
    const element = [
      "set -o pipefail",
      "value=carried",
      'if [ -n "$value" ]; then',
      '  echo "if saw $value"',
      "fi",
      "cat <<EOF",
      "heredoc saw $value",
      "EOF",
      "false | true",
      'echo "pipefail was lost"',
    ].join("\n");

    const result = run([element]);

    expect(result.stdout).toBe(
      ["::group::set -o pipefail", "if saw carried", "heredoc saw carried", "::endgroup::", "::error::probe: set -o pipefail", ""].join("\n"),
    );
    expect(result.status).toBe(1);
  });

  test("a failing line in the middle of an element stops it and the elements after it", () => {
    const result = run(["echo started\nfalse\necho reached", "echo second"]);

    expect(result.stdout).toBe(
      ["::group::echo started", "started", "::endgroup::", "::error::probe: echo started", ""].join("\n"),
    );
    expect(result.status).toBe(1);
  });

  test("a command that reads standard input does not swallow the elements after it", () => {
    const result = run(["cat >/dev/null", "echo second"]);

    expect(result.stdout).toContain("::group::echo second\nsecond\n");
    expect(result.status).toBe(0);
  });
});
