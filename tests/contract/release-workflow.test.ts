/**
 * release-workflow.test.ts — the shipped release workflow stays a workflow that opens a
 * marked pull request and ends.
 *
 * Pinned because each of these is one edit from being lost without a red run: a
 * secret, a wait, or a widened permission would still produce a green release.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { PROVENANCE_CONTEXT, autoMergeMarkerKind } from "../../src/domain/delivery/auto-merge.ts";
import { RELEASE_MARKER } from "../../src/entrypoints/machinery/release-pr.ts";

type Step = { name?: string; run?: string; env?: Record<string, string>; uses?: string; with?: Record<string, unknown> };
type Doc = {
  on?: { workflow_dispatch?: { inputs?: Record<string, { options?: string[] }> } } & Record<string, unknown>;
  permissions?: Record<string, string>;
  jobs?: Record<string, { permissions?: Record<string, string>; steps?: Step[]; needs?: string[] }>;
};

const TEXT = readFileSync("dist/.github/workflows/atomaton-release.yml", "utf8");
const doc = Bun.YAML.parse(TEXT) as Doc;
const release = doc.jobs?.release;
const steps = (release?.steps ?? []) as Step[];
const SOURCE = readFileSync("src/entrypoints/machinery/release-pr.ts", "utf8");

describe("the release workflow", () => {
  test("it is dispatched by hand with one input, the bump", () => {
    expect(Object.keys(doc.on ?? {})).toEqual(["workflow_dispatch"]);
    const inputs = doc.on?.workflow_dispatch?.inputs ?? {};
    expect(Object.keys(inputs)).toEqual(["bump"]);
    expect(inputs.bump?.options).toEqual(["patch", "minor", "major"]);
  });

  test("it has a bot refusal and the release job, in that order", () => {
    expect(Object.keys(doc.jobs ?? {})).toEqual(["refuse-bot", "release"]);
    expect(release?.needs).toEqual(["refuse-bot"]);
  });

  test("the release job can write contents, pull requests, statuses and dispatch, and nothing else", () => {
    expect(release?.permissions).toEqual({
      contents: "write",
      "pull-requests": "write",
      actions: "write",
      statuses: "write",
    });
    expect(doc.permissions).toEqual({ contents: "read" });
  });

  test("no secret is read", () => {
    expect(TEXT).not.toContain("secrets.");
  });

  test("the checkout keeps no credential", () => {
    const checkout = steps.find((step) => step.uses?.startsWith("actions/checkout"));
    expect(checkout?.with?.["persist-credentials"]).toBe(false);
  });

  test("the step that runs the repository's bump command holds no token", () => {
    const bump = steps.find((step) => step.run?.includes('--phase "bump"'));
    expect(bump).toBeDefined();
    expect(Object.keys(bump?.env ?? {}).filter((name) => /TOKEN/.test(name))).toEqual([]);
    const withToken = steps.filter((step) => step.env?.GH_TOKEN !== undefined).map((step) => step.run);
    expect(withToken.every((run) => !run?.includes('--phase "bump"'))).toBe(true);
  });

  test("nothing polls, watches or sleeps, and no raw gh call is made from bash", () => {
    // Only what bash runs: step names and the per-job gh-call recording say "gh" in prose.
    const bash = Object.values(doc.jobs ?? {})
      .flatMap((job) => job.steps ?? [])
      .map((step) => step.run ?? "")
      .join("\n");
    expect(bash).not.toMatch(/--watch|\bsleep\b|\bwhile\b|\buntil\b|(^|[;&|]\s*)gh\s/m);
  });
});

describe("the pull request it opens", () => {
  test("carries the marker the merge gate reads, of kind release", () => {
    expect(RELEASE_MARKER).toBe("<!-- atomaton:auto-merge=release -->");
    expect(autoMergeMarkerKind(RELEASE_MARKER)).toBe("release");
  });

  test("is vouched for by the provenance status, and started through gh.ts", () => {
    expect(SOURCE).toContain("PROVENANCE_CONTEXT");
    expect(PROVENANCE_CONTEXT).toBe("atomaton/auto-merge");
    expect(SOURCE).toContain("dispatchPrValidation");
    expect(SOURCE).not.toMatch(/Bun\.spawn(Sync)?\(\["gh"|--watch|setTimeout|sleep/);
  });
});
