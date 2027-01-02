import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFINITION_DIFF_PART_TAG, DEFINITION_DIFF_TAG, LLM_CONTEXT_TAG, proseOnly } from "../../adapters/github/tags.ts";
import type { Session } from "../../domain/work/session.ts";
import type { GithubEvent } from "./fetch-events.ts";
import { reconcileGithubSession } from "./reconcile-github-session.ts";
import { commentWrites, ghBodyOf, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { BASE_FILES, CHECK, cleanupTemps, fixtureRepo, rules, type Tree } from "./testing/update-fixture.ts";

/**
 * A definitions' diff too long for the update pull request's body: the rest goes into
 * comments on it, and the whole of it reaches the agent that reads that pull request.
 */

afterAll(cleanupTemps);

const SKILLS = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => `.github/atomaton/skills/demo-${n}/SKILL.md`);
const LINES = 700;
const BASE: Tree = { ...BASE_FILES, ...Object.fromEntries(SKILLS.map((path) => [path, "old\n"])) };
const TARGET: Tree = {
  [CHECK]: "check: two\n",
  ...Object.fromEntries(
    SKILLS.map((path, file) => [
      path,
      Array.from({ length: LINES }, (_, line) => `marker ${file}:${line}; ${"z".repeat(50)}\n`).join(""),
    ]),
  ),
};
const MARKERS = SKILLS.flatMap((_, file) => Array.from({ length: LINES }, (_, line) => `+marker ${file}:${line};`));

/** A comment as GitHub lists it. */
const listed = (body: string, index: number) => ({
  id: 100 + index,
  body,
  user: { login: "github-actions[bot]", type: "Bot" },
  created_at: `2026-01-01T00:00:${String(index).padStart(2, "0")}Z`,
});

const listing = (bodies: readonly string[]): FakeGhRule => ({
  match: ["issues/9/comments", "--paginate"],
  stdout: JSON.stringify(bodies.map(listed)),
});

function update(openPr?: number, extraRules: FakeGhRule[] = []) {
  const { dir } = fixtureRepo(BASE, "v0.1.0");
  const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
    cwd: dir,
    rules: [...extraRules, ...rules("v0.2.0", { base: BASE, target: TARGET, openPr, noPrEntry: true })],
    env: { ATOMATON_UPDATE_TOKEN: "tok" },
  });
  const bodies = r.ghCalls
    .map((call, index) => ({ call, body: ghBodyOf(call, r.ghBodies[index]) }))
    .filter(({ call }) => call[0] === "pr" && (call[1] === "create" || call[1] === "edit"))
    .map(({ body }) => body);
  return { ...r, firstBody: bodies[0] ?? "", body: bodies.at(-1) ?? "", parts: commentWrites(r.ghCalls).map((w) => w.body).filter((body) => DEFINITION_DIFF_PART_TAG.hasProse(body)) };
}

/** How many times each line the release adds appears across `texts`. */
function occurrences(texts: readonly string[]): number[] {
  const all = texts.join("\n");
  return MARKERS.map((marker) => all.split(marker).length - 1);
}

const ONCE = MARKERS.map(() => 1);
let first: ReturnType<typeof update> | undefined;
/** One run that opens the pull request, shared by the tests that only read it. */
const opened = () => (first ??= update(undefined, [listing([])]));

describe("a definitions' diff too long for the body", () => {
  test("goes on into comments, each line once, within GitHub's limit", () => {
    const r = opened();
    expect(r.status).toBe(0);
    expect(occurrences([r.body, ...r.parts])).toEqual(ONCE);
    for (const text of [r.body, ...r.parts]) expect(text.length).toBeLessThanOrEqual(65_536);
    expect(proseOnly(r.body)).toContain("コメント");
    expect(DEFINITION_DIFF_TAG.readProse(r.body)).toBeUndefined();
  });

  test("is marked missing by the body the pull request opens with, until every part is there", () => {
    expect(DEFINITION_DIFF_TAG.readProse(opened().firstBody)).toBe("incomplete");
  });

  test("is posted, and the mark taken back, before validation is started", () => {
    const calls = opened().ghCalls;
    const lastPost = calls.findLastIndex((call) => call.some((arg) => arg.includes(DEFINITION_DIFF_PART_TAG.marker)));
    const validation = calls.findIndex((call) => call[0] === "workflow" && call[1] === "run");
    expect(lastPost).toBeGreaterThanOrEqual(0);
    expect(validation).toBeGreaterThan(lastPost);
    const lastEdit = calls.findLastIndex((call) => call[0] === "pr" && call[1] === "edit");
    expect(lastEdit).toBeGreaterThan(lastPost);
    expect(validation).toBeGreaterThan(lastEdit);
  });

  test("is not posted twice by a second run: only what is missing goes", () => {
    const [present, ...missing] = opened().parts;
    const again = update(9, [listing(present === undefined ? [] : [present])]);
    expect(again.status).toBe(0);
    expect(missing.length).toBeGreaterThan(0);
    expect(again.parts).toEqual(missing);
    expect(DEFINITION_DIFF_TAG.readProse(again.body)).toBeUndefined();
  });

  test("replaces a part the machinery posted with other content, in place", () => {
    const parts = opened().parts;
    const stale = parts.map((part, index) => (index === 0 ? part.replace("+marker", "+stale") : part));
    const again = update(9, [listing(stale)]);
    expect(again.parts).toEqual([]);
    const patches = again.ghCalls.filter((call) => call.includes("PATCH") && call.some((arg) => arg.endsWith("issues/comments/100")));
    expect(patches).toHaveLength(1);
    expect(patches[0]).toContain(`body=${parts[0]}`);
  });

  test("that could not be posted is marked missing on the pull request", () => {
    const r = update(undefined, [listing([]), { match: ["issue", "comment", "9"], code: 1, stdout: "refused" }]);
    expect(r.status).toBe(0);
    expect(DEFINITION_DIFF_TAG.readProse(r.body)).toBe("incomplete");
    expect(proseOnly(r.body)).toContain("全部ではありません");
  });

  test("is marked missing when the comments cannot be read, and nothing is posted blind", () => {
    const r = update(9, [{ match: ["issues/9/comments", "--paginate"], code: 1, stdout: "HTTP 404" }]);
    expect(r.status).toBe(0);
    expect(r.parts).toEqual([]);
    expect(DEFINITION_DIFF_TAG.readProse(r.body)).toBe("incomplete");
  });

  /** The bodies written over the listed comment `id`. */
  const patched = (calls: string[][], id: number) =>
    calls
      .filter((call) => call.includes("PATCH") && call.some((arg) => arg.endsWith(`issues/comments/${id}`)))
      .map((call) => call.find((arg) => arg.startsWith("body="))?.slice("body=".length) ?? "");

  /** A rewritten comment that no agent reads and that holds none of the diff. */
  function expectRetired(bodies: string[]) {
    expect(bodies).toHaveLength(1);
    expect(LLM_CONTEXT_TAG.readProse(bodies[0] ?? "")).toBe("exclude");
    expect(bodies[0]).not.toContain("marker ");
  }

  test("that the new diff no longer needs is rewritten so that no agent reads it", () => {
    const parts = opened().parts;
    const surplus = DEFINITION_DIFF_PART_TAG.write(parts.length + 1) + "\n+marker surplus";
    const again = update(9, [listing([...parts, surplus])]);
    expect(again.status).toBe(0);
    expectRetired(patched(again.ghCalls, 100 + parts.length));
    expect(DEFINITION_DIFF_TAG.readProse(again.body)).toBeUndefined();
  });

  test("is retired too when the new diff needs no comment at all", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      rules: [listing(opened().parts.slice(0, 1)), ...rules("v0.2.0", { openPr: 9, noPrEntry: true })],
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
    });
    expect(r.status).toBe(0);
    expectRetired(patched(r.ghCalls, 100));
  });

  test("that could not be retired is marked on the pull request", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      rules: [
        { match: ["issues/comments/100", "PATCH"], code: 1, stdout: "HTTP 502" },
        listing(opened().parts.slice(0, 1)),
        ...rules("v0.2.0", { openPr: 9, noPrEntry: true }),
      ],
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
    });
    const edits = r.ghCalls
      .map((call, index) => ({ call, body: ghBodyOf(call, r.ghBodies[index]) }))
      .filter(({ call }) => call[0] === "pr" && call[1] === "edit");
    expect(DEFINITION_DIFF_TAG.readProse(edits.at(-1)?.body ?? "")).toBe("incomplete");
  });

  test("a pull request missing part of a diff is not marked for the machinery to merge", () => {
    const config = ".github/atomaton/config.yaml";
    const base = { ...BASE_FILES, [config]: "# old\n" };
    const long = Array.from({ length: 3_000 }, (_, line) => `# note ${line} ${"z".repeat(50)}\n`).join("");
    const vouched = (extraRules: FakeGhRule[]) => {
      const { dir } = fixtureRepo(base, "v0.1.0");
      const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
        cwd: dir,
        rules: [...extraRules, listing([]), ...rules("v0.2.0", { base, target: { [CHECK]: "check: two\n", [config]: long } })],
        env: { ATOMATON_UPDATE_TOKEN: "tok" },
      });
      expect(r.status).toBe(0);
      return r.ghCalls.some((call) => call.some((arg) => arg.includes("statuses/abc123")) && call.includes("POST"));
    };
    expect(vouched([])).toBe(true);
    expect(vouched([{ match: ["issue", "comment", "9"], code: 1, stdout: "refused" }])).toBe(false);
  });

  test("reaches an agent's rebuilt context whole, however many comments follow it", () => {
    const { body, parts } = opened();
    const later = [0, 1, 2, 3, 4, 5].map((n) => `later comment ${n}`);
    const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
    try {
      const out = join(dir, "events.json");
      const output = join(dir, "output");
      writeFileSync(output, "");
      const fetched = runWithFakeGh(scriptPath("fetch-events.ts"), ["--type", "pr", "--number", "9", "--out", out], {
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output },
        rules: [
          { match: ["pulls/9", "application/vnd.github.v3.diff"], stdout: "" },
          { match: ["pulls/9/reviews"], stdout: "[]" },
          { match: ["pulls/9/comments"], stdout: "[]" },
          listing([...parts, ...later]),
          {
            match: ["pulls/9"],
            stdout: JSON.stringify({
              number: 9, title: "Update", body, labels: [], head: { sha: "abc1234567" },
              user: { login: "github-actions[bot]", type: "Bot" },
              created_at: "2025-12-31T00:00:00Z", updated_at: "2025-12-31T00:00:00Z",
            }),
          },
        ],
      });
      expect(fetched.status).toBe(0);
      const events = JSON.parse(readFileSync(out, "utf8")) as GithubEvent[];
      const session: Session = { messages: [] };
      const { mergedSession } = reconcileGithubSession(session, events, "engineer", { contextLimit: 3_000 });
      const context = (mergedSession.messages ?? []).map((message) => String(message.content));
      expect(parts.length).toBeGreaterThan(0);
      expect(occurrences(context)).toEqual(ONCE);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
