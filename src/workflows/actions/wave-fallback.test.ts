/**
 * wave-fallback.test.ts — the fallback the plan steps append, run rather than read.
 *
 * ## Why this spawns the emitted script
 *
 * The promise is about a pre-wave planner's answer being turned into wave slots, and
 * about a wave-capable planner's answer being left exactly as it was. None of that is
 * visible in the generated YAML: it is what `grep`, `jq` and the redirects do to one
 * file. An assertion that the script "contains a jq filter" would pass on a filter that
 * writes nothing, so the emitted lines are run here by `bash -eo pipefail` — the way a
 * `shell: bash` step runs — against a `$GITHUB_OUTPUT` this test made, and the result is
 * read back out of that file.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { waveFallbackRun, type WaveFallbackPolicy } from "./wave-fallback.ts";

/** A policy shaped like the deploy side's: one list becomes one slot. */
const DEPLOY: WaveFallbackPolicy = {
  probe: "w1",
  slots: [
    { output: "w1", repack: "map(. + {timeout_minutes: (.timeout_minutes // 60)})" },
    { output: "w2" },
  ],
  fixed: { wait_minutes: "75" },
  repacked: "the one list was repacked",
  unrepackable: "there was no list to repack",
};

/** A policy shaped like the check side's: the list is split, and a failure is counted. */
const CHECK: WaveFallbackPolicy = {
  probe: "w1_uncredentialled",
  slots: [
    { output: "w1_uncredentialled", repack: "[.[] | select((.secrets // []) | length == 0)]" },
    { output: "w1_credentialled", repack: "[.[] | select((.secrets // []) | length > 0)]" },
    { output: "w2_uncredentialled" },
    { output: "w2_credentialled" },
  ],
  degraded: { output: "degraded", value: "nothing was planned" },
  repacked: "the one list was repacked",
  unrepackable: "there was no list to repack",
};

type Outcome = {
  readonly exitCode: number | null;
  readonly stdout: string;
  readonly outputs: Record<string, string>;
};

/** What the planner published, as `$GITHUB_OUTPUT` holds it afterwards. */
function outputsOf(text: string): Record<string, string> {
  const values: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const at = line.indexOf("=");
    if (at > 0) values[line.slice(0, at)] = line.slice(at + 1);
  }
  return values;
}

/** Runs the emitted fallback over an output file already holding `published`. */
function run(policy: WaveFallbackPolicy, published: readonly string[]): Outcome {
  const root = mkdtempSync(join(tmpdir(), "wave-fallback-"));
  try {
    const output = join(root, "github_output");
    writeFileSync(output, published.map((line) => `${line}\n`).join(""));
    const r = spawnSync("bash", ["-e", "-o", "pipefail", "-c", waveFallbackRun(policy)], {
      encoding: "utf8",
      env: { PATH: process.env.PATH ?? "", GITHUB_OUTPUT: output },
    });
    return { exitCode: r.status, stdout: r.stdout ?? "", outputs: outputsOf(readFileSync(output, "utf8")) };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/** One deployment as the pre-wave planner published it: no `timeout_minutes`. */
const LEGACY_ENTRY = { name: "release", runs_on: '["ubuntu-latest"]', commands: ["./release.sh"], secrets: [], ref: "" };

describe("a planner older than the wave outputs", () => {
  test("one list becomes the first slot, with the timeout the entry no longer carries", () => {
    const legacy = [LEGACY_ENTRY, { ...LEGACY_ENTRY, name: "staging" }];
    const result = run(DEPLOY, [`jobs=${JSON.stringify(legacy)}`]);

    expect(result.exitCode, "an upgrade must not fail the run it is the reason for").toBe(0);
    expect(result.stdout, "and says on the log why the plan is flat").toContain("::warning::the one list was repacked");

    const first = JSON.parse(result.outputs.w1 ?? "[]") as Array<Record<string, unknown>>;
    expect(first.map((entry) => entry.name), "the entries, in the order the list had them").toEqual([
      "release",
      "staging",
    ]);
    expect(first.map((entry) => entry.timeout_minutes), "and the budget the job reads").toEqual([60, 60]);
    expect(result.outputs.w2, "a slot the list never filled is empty, not absent").toBe("[]");
    expect(result.outputs.wait_minutes, "and the wait a job reads even when it is skipped").toBe("75");
  });

  test("an entry that already named its own timeout keeps it", () => {
    const declared = { ...LEGACY_ENTRY, timeout_minutes: 15 };
    const result = run(DEPLOY, [`jobs=${JSON.stringify([declared])}`]);
    const first = JSON.parse(result.outputs.w1 ?? "[]") as Array<Record<string, unknown>>;
    expect(first[0]?.timeout_minutes, "the default fills a gap rather than replacing a value").toBe(15);
  });

  test("the list is split by whether an entry named a secret", () => {
    const legacy = [LEGACY_ENTRY, { ...LEGACY_ENTRY, name: "cloud", secrets: ["CLOUD_TOKEN"] }];
    const result = run(CHECK, [`jobs=${JSON.stringify(legacy)}`]);

    expect(result.exitCode).toBe(0);
    const plain = JSON.parse(result.outputs.w1_uncredentialled ?? "[]") as Array<Record<string, unknown>>;
    const secret = JSON.parse(result.outputs.w1_credentialled ?? "[]") as Array<Record<string, unknown>>;
    expect(plain.map((entry) => entry.name)).toEqual(["release"]);
    expect(secret.map((entry) => entry.name)).toEqual(["cloud"]);
    expect(result.outputs.w2_uncredentialled, "and the slots after the first are empty").toBe("[]");
    expect(result.outputs.degraded, "a run that planned what it could is not degraded").toBeUndefined();
  });

  test("a list that is not there publishes every slot empty and records the degrade", () => {
    const result = run(CHECK, []);
    expect(result.exitCode, "nothing to plan is not a failure the step can repair").toBe(0);
    expect(result.stdout).toContain("::warning::there was no list to repack");
    for (const output of ["w1_uncredentialled", "w1_credentialled", "w2_uncredentialled"]) {
      expect(result.outputs[output], `${output} is written even with nothing to put in it`).toBe("[]");
    }
    expect(result.outputs.degraded, "what did not run reaches the verdict as a value").toBe("nothing was planned");
  });

  test("a value that is not a list is treated the same way rather than written through", () => {
    const result = run(CHECK, ["jobs=not json"]);
    expect(result.exitCode).toBe(0);
    expect(result.outputs.w1_uncredentialled).toBe("[]");
    expect(result.outputs.degraded).toBeDefined();
  });
});

/**
 * A `::warning::` long enough to fold, and printed as one.
 *
 * The fold is `echo "…" "…"`, and `echo` writes one space between arguments — so a chunk
 * that carried a trailing space as well printed two at every fold. Both real messages
 * (the deploy repack and the check one) are past `MESSAGE_COLUMNS`, so that was the text a
 * person saw on the one upgrade where the fallback runs. Asserted byte for byte: a
 * `toContain` of the prefix passes whatever the fold does to the rest of it.
 */
describe("a warning long enough to be folded", () => {
  const LONG =
    "the planner on the default branch predates the wave outputs, and its one list was repacked as wave 1, " +
    "so every deployment in it now runs at the same time in an order GitHub picks rather than one after " +
    "another, and one failing does not stop the others";

  test("is longer than one emitted line would allow", () => {
    expect(LONG.length).toBeGreaterThan(180);
  });

  test("prints as the message it was given, with no space added at a fold", () => {
    const result = run({ ...DEPLOY, repacked: LONG }, [`jobs=${JSON.stringify([LEGACY_ENTRY])}`]);

    expect(result.exitCode, "the warning is not a failure").toBe(0);
    expect(result.stdout.trim(), "one `::warning::`, byte for byte").toBe(`::warning::${LONG}`);
  });

  test("and the same along the path where there was no list to repack", () => {
    const result = run({ ...CHECK, unrepackable: LONG }, []);

    expect(result.exitCode).toBe(0);
    expect(result.stdout.trim()).toBe(`::warning::${LONG}`);
  });
});

describe("a planner that writes the wave outputs", () => {
  test("is left exactly as it answered, probe and all", () => {
    const published = ["w1=[{\"name\":\"release\"}]", "w2=[]", "wait_minutes=20"];
    const result = run(DEPLOY, published);

    expect(result.exitCode).toBe(0);
    expect(result.stdout, "nothing was repacked, so nothing says it was").not.toContain("::warning::");
    expect(result.outputs, "byte for byte what the planner published").toEqual(
      Object.fromEntries(
        published.map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]),
      ),
    );
  });
});
