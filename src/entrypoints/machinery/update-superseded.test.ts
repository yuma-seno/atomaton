import { afterAll, describe, expect, test } from "bun:test";
import { commentWrites, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { BASE_FILES, cleanupTemps, fixtureRepo, rules } from "./testing/update-fixture.ts";

/**
 * A new update pull request supersedes the older ones: they are closed (branches kept),
 * except one that carries a commit the update did not write.
 */

afterAll(cleanupTemps);

const WAIT = 30_000;
const MACHINERY = "atomaton[bot]@users.noreply.github.com";

interface Listed {
  number: number;
  headRefName: string;
  isCrossRepository: boolean;
}

const OLD: Listed = { number: 5, headRefName: "atomaton/update-v0.1.5", isCrossRepository: false };

/** The open pull requests of the repository, as the search for older updates reads them. */
const open = (listed: Listed[]): FakeGhRule => ({
  match: ["pr", "list", "open", "number,headRefName,isCrossRepository"],
  stdout: JSON.stringify(listed),
});

const commit = (author: string, committer = author) => ({ commit: { author: { email: author }, committer: { email: committer } } });

const commits = (number: number, list: unknown[]): FakeGhRule => ({
  match: [`pulls/${number}/commits`],
  stdout: JSON.stringify(list),
});

function update(extraRules: FakeGhRule[], latest = "v0.2.0") {
  const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
  return runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
    cwd: dir,
    rules: [...extraRules, ...rules(latest)],
    env: { ATOMATON_UPDATE_TOKEN: "tok" },
  });
}

const closes = (calls: string[][]) => calls.filter((call) => call[0] === "pr" && call[1] === "close");
const commentsOn = (calls: string[][], number: number) => commentWrites(calls).filter((write) => write.number === String(number));

describe("older update pull requests, once a new one is open", () => {
  test("an older one is closed with a link to the new one, and nothing else is touched", () => {
    const r = update([
      open([
        OLD,
        { number: 6, headRefName: "atomaton/update-v0.3.0", isCrossRepository: false },
        { number: 7, headRefName: "atomaton/update-v0.1.1", isCrossRepository: true },
        { number: 8, headRefName: "atomaton/issue-8", isCrossRepository: false },
      ]),
      commits(5, [commit(MACHINERY)]),
    ]);
    expect(r.status).toBe(0);
    const closed = closes(r.ghCalls);
    expect(closed.map((call) => call[2])).toEqual(["5"]);
    expect(closed[0]?.join(" ")).toContain("#9");
    expect(closed[0], "the branch stays").not.toContain("--delete-branch");
  }, WAIT);

  test.each([
    ["a person's commit", commits(5, [commit(MACHINERY), commit("someone@example.com")])],
    ["the engineer's commit", commits(5, [commit(MACHINERY), commit("atomaton-engineer@users.noreply.github.com")])],
    ["a commit a person rewrote", commits(5, [commit(MACHINERY, "someone@example.com")])],
    ["commits that cannot be read", { match: ["pulls/5/commits"], code: 1, stdout: "HTTP 502" }],
  ] satisfies [string, FakeGhRule][])("one with %s stays open and is only told of the new one", (_what, rule) => {
    const r = update([open([OLD]), rule]);
    expect(r.status).toBe(0);
    const said = commentsOn(r.ghCalls, 5);
    expect(said).toHaveLength(1);
    expect(said[0]?.body).toContain("#9");
    expect(closes(r.ghCalls)).toEqual([]);
  }, WAIT);

  test("the news on one that stays open is said once", () => {
    const kept = [open([OLD]), commits(5, [commit("someone@example.com")])];
    const first = commentsOn(update(kept).ghCalls, 5);
    expect(first).toHaveLength(1);
    const again = update([
      ...kept,
      { match: ["issues/5/comments", "--paginate"], stdout: JSON.stringify([{ id: 1, body: first[0]?.body, user: { type: "Bot" } }]) },
    ]);
    expect(commentsOn(again.ghCalls, 5)).toEqual([]);
  }, WAIT);

  test("the follow-up issue of a closed one is closed with a link to the new one", () => {
    const r = update([
      open([OLD]),
      commits(5, [commit(MACHINERY)]),
      { match: ["pr", "close", "5"], stdout: "" },
      {
        match: ["issue", "list", `"Restore the local changes v0.1.5 overwrote" in:title`],
        stdout: JSON.stringify([
          { number: 31, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.1.5@v0.1.5 -->\n" },
        ]),
      },
    ]);
    const closed = r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close");
    expect(closed.map((call) => call[2])).toEqual(["31"]);
    expect(closed[0]?.join(" ")).toContain("#9");
  }, WAIT);

  test("the follow-up issue stands when the pull request could not be closed", () => {
    const r = update([
      open([OLD]),
      commits(5, [commit(MACHINERY)]),
      { match: ["pr", "close", "5"], code: 1, stdout: "HTTP 502" },
      {
        match: ["issue", "list", `"Restore the local changes v0.1.5 overwrote" in:title`],
        stdout: JSON.stringify([
          { number: 31, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.1.5@v0.1.5 -->\n" },
        ]),
      },
    ]);
    expect(r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close")).toEqual([]);
  }, WAIT);

  test("closing one declines that version only: a newer release is still taken", () => {
    const first = update([open([OLD]), commits(5, [commit(MACHINERY)])]);
    expect(closes(first.ghCalls).map((call) => call[2])).toEqual(["5"]);
    const later = update(
      [{ match: ["pr", "list", "atomaton/update-v0.2.0"], stdout: JSON.stringify([{ number: 9, state: "CLOSED", isCrossRepository: false }]) }],
      "v0.3.0",
    );
    expect(later.status).toBe(0);
    expect(later.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toHaveLength(1);
  }, WAIT);
});
