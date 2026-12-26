import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isQuotation } from "../../adapters/github/tags.ts";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { claim, dispatched, nodeRules, person, waiting } from "./testing/node-fixture.ts";

const RECEIVED = "受け取りました。今の run が終わったら渡します";

interface Options {
  liveRun?: boolean;
  validationRun?: boolean;
  routerRun?: boolean;
  openChild?: number;
  commands?: number;
  body?: string;
  state?: "open" | "closed";
  /** `false` when the parse step did not run for this comment. */
  parsed?: boolean;
  readBackFails?: boolean;
  noticeFails?: boolean;
  unreadableThread?: boolean;
  /** Set where the step's own success is what the test asks about, or is not pinned. */
  anyExit?: boolean;
}

/** The guard on comment #123 of #9. */
function guard(comments: object[], options: Options = {}) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-guard-"));
  const output = join(dir, "output");
  const r = runWithFakeGh(
    scriptPath("guard-comment-during-run.ts"),
    [
      "--number", "9", "--comment-id", "123", "--commenter", "octocat",
      ...(options.parsed === false ? [] : ["--parsed", "true"]),
      "--state", options.state ?? "open", "--commands", String(options.commands ?? 1),
    ],
    {
      env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output },
      rules: [
        ...(options.unreadableThread === true ? [{ match: ["api", "issues/9"], code: 1 }] : []),
        ...nodeRules(9, comments, options),
        {
          match: ["api", "issues/comments/123", "--jq"],
          stdout: options.body ?? "/reviewer",
          code: options.readBackFails === true ? 1 : 0,
        },
        { match: ["api", "DELETE"] },
        { match: ["issue", "comment"], code: options.noticeFails === true ? 1 : 0 },
      ],
    },
  );
  const written = existsSync(output) ? readFileSync(output, "utf8") : "";
  rmSync(dir, { recursive: true, force: true });
  if (options.anyExit !== true) expect(r.status).toBe(0);
  return {
    status: r.status,
    deleted: r.ghCalls.some((call) => call.includes("DELETE")),
    ghCalls: r.ghCalls,
    /** The bodies of the notices posted. */
    said: r.ghCalls
      .filter((call) => call[0] === "issue" && call[1] === "comment")
      .map((call) => call[call.indexOf("--body") + 1] ?? ""),
    blocked: written.includes("blocked=true"),
  };
}

const running = [person(100, "/engineer"), claim(101, 100)];

describe("guard-comment-during-run.ts", () => {
  test("keeps a command written during a run and says it will be handed on", () => {
    const result = guard([...running, person(123, "/reviewer")], { liveRun: true });
    expect(result.said).toHaveLength(1);
    expect(result.said[0]).toContain(RECEIVED);
    expect(result.said[0]).toContain("atomaton:pending=123");
    expect(result).toMatchObject({ deleted: false, blocked: true });
  });

  // Finding 3 (#2359): a body-started run has no dispatch/took comment yet when the guard
  // blocks a command; tagging the reply lets delivery pick it up if that run never claims.
  test("tags a command kept during an unclaimed body-started run as pending", () => {
    const result = guard([person(123, "/reviewer")], { liveRun: true });
    expect(result.said).toHaveLength(1);
    expect(result.said[0]).toContain(RECEIVED);
    expect(result.said[0]).toContain("atomaton:pending=123");
    expect(result).toMatchObject({ deleted: false, blocked: true });
  });

  test("keeps a command written while the asked run has not started", () => {
    const result = guard([dispatched(100, "engineer"), person(123, "/reviewer")]);
    expect(result).toMatchObject({ deleted: false, said: [expect.stringContaining(RECEIVED)], blocked: true });
  });

  // Nothing is delivered for a comment with no command, so no delivery is promised and no
  // snapshot read is spent.
  test("keeps a plain comment written during a run without a promise", () => {
    const result = guard([...running, person(123, "a note")], { liveRun: true, commands: 0, body: "a note" });
    expect(result).toMatchObject({ deleted: false, said: [], blocked: true });
    expect(result.ghCalls).toEqual([]);
  });

  // Finding 3 (#2359): validation and unclaimed router runs do not deliver a kept comment
  // when they finish, so they must not block one.
  test("lets a command through while only a validation or router run is live", () => {
    const validation = guard([person(123, "/engineer")], { validationRun: true });
    const router = guard([person(123, "/engineer")], { routerRun: true });
    expect(validation).toMatchObject({ deleted: false, said: [], blocked: false });
    expect(router).toMatchObject({ deleted: false, said: [], blocked: false });
  });

  // GitHub does not guarantee that a comment just posted is in the listing.
  test("keeps a command the listing does not show yet while a run holds the node", () => {
    const result = guard(running, { liveRun: true });
    expect(result).toMatchObject({ deleted: false, said: [expect.stringContaining(RECEIVED)], blocked: true });
  });

  test("lets a command on a node waiting for its children through", () => {
    const result = guard([...running, waiting(102, 100), person(123, "/engineer")], { openChild: 10 });
    expect(result).toMatchObject({ deleted: false, said: [], blocked: false });
  });

  // #217
  const two = "/engineer\n直してほしい\n\n/reviewer";
  const idle = [person(123, two)];

  test("deletes a comment carrying more than one command, and keeps its text as a quotation", () => {
    const result = guard(idle, { commands: 2, body: two });
    expect(result).toMatchObject({ deleted: true, blocked: true });
    expect(result.said).toEqual([expect.stringContaining("直してほしい")]);
    expect(result.said[0]).toContain("atomaton:quotes=123");
    // Tagged as a quotation, so the `/engineer` inside it instructs nobody (#304).
    expect(isQuotation(result.said[0]!)).toBe(true);
  });

  test("refuses several commands even when the words cannot be read back, and says so", () => {
    const result = guard(idle, { commands: 2, readBackFails: true });
    expect(result).toMatchObject({ deleted: true, blocked: true });
    expect(result.said).toEqual([expect.stringContaining("could not be read back")]);
    expect(result.said[0]).not.toContain("atomaton:quotes=");
  });

  test("a notice that could not be posted fails the step", () => {
    const result = guard(idle, { commands: 2, body: two, noticeFails: true, anyExit: true });
    expect(result.status).not.toBe(0);
  });

  test("keeps a non-writer command unread without reading the snapshot", () => {
    const result = guard([person(123, "/engineer")], { parsed: false, commands: 1 });
    expect(result).toMatchObject({ deleted: false, said: [], blocked: true });
    expect(result.ghCalls).toEqual([]);
  });

  test("keeps a comment with one command on an idle node", () => {
    expect(guard([person(123, "/engineer")])).toMatchObject({ deleted: false, said: [], blocked: false });
  });

  test("keeps two commands when the parse step never ran, or the node is closed", () => {
    expect(guard(idle, { commands: 2, parsed: false }).deleted).toBe(false);
    expect(guard(idle, { commands: 2, state: "closed" }).deleted).toBe(false);
  });

  test("keeps the comment when the thread cannot be read", () => {
    expect(guard(idle, { unreadableThread: true, anyExit: true }).deleted).toBe(false);
  });
});
