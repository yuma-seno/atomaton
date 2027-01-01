/**
 * provider-credential-check.e2e.test.ts — the credential step, against the REAL
 * `atoma` binary.
 *
 * `tests/contract/provider-credential-check.test.ts` drives the step's bash with a
 * stub, which is where every branch can be reached. What a stub cannot tell is
 * whether the question this repository asks is one the core still answers: the step
 * deliberately degrades to a warning when the binary does not understand
 * `--credentials-present`, so a rename or a removal upstream would leave the check
 * silently doing nothing — a green run, and no failing test anywhere.
 *
 * So this runs the same step with the real binary and the REAL agent definitions,
 * and asserts both halves of the acceptance criterion: a missing credential stops
 * the run and names the secret to add, and a present one lets the run continue in
 * silence.
 *
 * Skipped when no binary is found, like the other e2e suites — `bun run test`, which
 * CI runs, does not include `tests/e2e`.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { RUN_CREDENTIALS } from "../../src/domain/delivery/declared-secrets.ts";
import { readModelsConfig } from "../../src/adapters/runner/models.ts";
import { CREDENTIALS_OF_PROVIDER } from "../../src/domain/machinery/models-config.ts";
import { AGENT_DEFINITIONS_DIR, DELEGATES_DIR } from "../../src/domain/machinery/machinery-layout.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";
import { withPosixPath } from "./run-atoma.ts";

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHECK_STEP = "Check the resolved provider has a credential";

/**
 * The binary to ask: an explicit override, the sibling checkout the other e2e
 * suites use, or whatever a runner has installed.
 */
function findAtoma(): string | undefined {
  return [
    process.env.ATOMA_BIN,
    join(REPO_ROOT, "..", "atoma/target/debug/atoma"),
    "/usr/local/bin/atoma",
  ]
    .filter((path): path is string => Boolean(path))
    .find(existsSync);
}

const ATOMA = findAtoma();

/**
 * The `bash` the step runs under, as an absolute path.
 *
 * Not the name `bash`, because the PATH handed to the child is in the form `bash`
 * itself reads -- `:`-separated, forward slashes -- and the runtime resolves the
 * executable using the PATH it is given, so the bare name finds nothing once that
 * PATH is set. On a POSIX platform the two forms are the same string and this is the
 * name it always was.
 *
 * Prefer an explicit `BASH_BIN` when one is needed: on Windows `bash` on PATH can be
 * the WSL one, which is not the shell these steps are written for.
 */
const BASH = process.env.BASH_BIN ?? Bun.which("bash") ?? "bash";

describe.skipIf(ATOMA === undefined)("provider credential check against the real atoma", () => {
  /**
   * Run the generated step's own bash, with the repository's real machinery.
   *
   * The definitions and `models.yaml` come from `src/content` — the source the
   * deliverable ships — so the row chosen is the one an adopter's run would choose.
   */
  function runCheck(credentialsPresent: string[]) {
    const workflow = join(REPO_ROOT, "dist/.github/workflows/atomaton-runner.yml");
    expect(existsSync(workflow), "run `bun run synth` first").toBe(true);
    const doc = Bun.YAML.parse(readFileSync(workflow, "utf8")) as {
      jobs?: { run?: { steps?: { name?: string; run?: string }[] } };
    };
    const step = doc.jobs?.run?.steps?.find((candidate) => candidate.name === CHECK_STEP);
    expect(step?.run, "the generated workflow no longer has the credential check").toBeDefined();

    const dir = mkdtempSync(join(tmpdir(), "atomaton-credcheck-e2e-"));
    const machinery = join(dir, "machinery");
    // The step reads its definition and the list that chooses its model from the machinery
    // root, which on a runner is a checkout of the default branch, and runs that root's own
    // compose script. Here the root holds the shipped source, so what is checked is what an
    // adopter receives.
    const stage = [
      `mkdir -p "${machinery}/.github/atomaton"`,
      `cp -r "${REPO_ROOT}/src/content/agent-definitions" "${machinery}/${AGENT_DEFINITIONS_DIR}"`,
      `cp -r "${REPO_ROOT}/src/content/delegates" "${machinery}/${DELEGATES_DIR}"`,
      `cp "${REPO_ROOT}/src/content/models.yaml" "${machinery}/.github/atomaton/models.yaml"`,
      `ln -s "${REPO_ROOT}/.github/atomaton-runtime" "${machinery}/.github/atomaton-runtime"`,
    ].join(" && ");
    try {
      const result = Bun.spawnSync({
        // The flags GitHub's own `shell: bash` runs: `bash --noprofile --norc -eo pipefail {0}`.
        cmd: [BASH, "--noprofile", "--norc", "-eo", "pipefail", "-c", `${stage}\n${step!.run}`],
        env: {
          ...withPosixPath(
            { ...hermeticEnv() },
            `${dirname(ATOMA!)}${delimiter}${process.env.PATH ?? ""}`,
          ),
          AGENT: "engineer",
          ATOMATON_MACHINERY_ROOT: machinery,
          RUNNER_TEMP: dir,
          GITHUB_ENV: join(dir, "github-env"),
          // The same list the step asks about, from the one place that decides it.
          ...Object.fromEntries(
            RUN_CREDENTIALS.map((name) => [
              `${name}_PRESENT`,
              credentialsPresent.includes(name) ? "true" : "false",
            ]),
          ),
        },
        stdout: "pipe",
        stderr: "pipe",
      });
      return {
        status: result.exitCode ?? -1,
        stdout: result.stdout.toString(),
        stderr: result.stderr.toString(),
      };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  /**
   * The credential the shipped engineer's first row needs: the one a run holding only
   * that secret composes its definition from, and the one the step names when none is set.
   */
  function credentialTheShippedProviderNeeds(): string {
    const provider = readModelsConfig(join(REPO_ROOT, "src/content/models.yaml")).agents.engineer?.models[0]
      ?.provider;
    expect(provider, "the shipped models.yaml has no row for engineer").toBeDefined();
    return CREDENTIALS_OF_PROVIDER[provider!]![0]!;
  }

  test("the binary understands --credentials-present", () => {
    // Without this, every case below passes through the step's own "I could not ask"
    // branch and proves nothing at all — which is exactly the silent failure this
    // file exists to prevent.
    const result = runCheck([]);
    expect(result.stdout, "the step fell back to a warning, so this binary does not know the flag").not.toContain(
      "could not ask atoma",
    );
    expect(result.stdout, "the step fell back to a warning").not.toContain("does not validate");
  });

  test("stops and names the secret to add when the provider's credential is absent", () => {
    const credential = credentialTheShippedProviderNeeds();
    const result = runCheck([]);

    expect(result.status, "a run with no provider credential must not continue").toBe(1);
    // Stopped while composing the definition, which is before the environment is built:
    // the message names the agent, its providers and the secrets set.
    expect(`${result.stdout}${result.stderr}`, "the name to add must be in the message").toContain(credential);
  });

  test("continues in silence when the provider's credential is there", () => {
    const credential = credentialTheShippedProviderNeeds();
    const result = runCheck([credential]);

    expect(result.status).toBe(0);
    // The core also prints its ordinary validation lines on this path; a healthy run
    // must not grow a log block for a check that found nothing.
    expect(result.stdout, "a satisfied check must say nothing").toBe("");
    // The `models: using` line is filtered: the runtime linked here may predate it.
    const lines = result.stderr.trim().split("\n").filter((line) => !line.startsWith("models: using "));
    expect(lines, "only the composed choice is printed").toEqual([
      expect.stringMatching(/^compose-agent-def: engineer runs provider \S+, model \S+$/),
    ]);
  });
});
