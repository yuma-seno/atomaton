import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseCommentCommand } from "../../domain/work/comment-command.ts";
import { proseOnly } from "../../adapters/github/tags.ts";
import {
  type FakeGhRule,
  parseGithubOutput,
  removeTemp,
  runWithFakeGh,
  scriptPath,
} from "./testing/harness.ts";

/**
 * What `parse-comment-command.ts` writes to `$GITHUB_OUTPUT`.
 *
 * This is the seam the guard's commands rule (#217) hangs on: the workflow passes
 * `parsed` through to `guard-comment-during-run.ts --parsed`, and the guard compares it
 * to the string `"true"`. A typo on either side would leave the rule silently off -- CI
 * green, nothing refused -- so the seam is read here rather than assumed from the
 * script's own code.
 *
 * The command comes from the comment read back by id, so every case here is a fake `gh`
 * answering that read. The id is the payload's whole contribution (#1148).
 */
const COMMENT_ID = "77";

const commentRule = (body: string): FakeGhRule => ({
  match: ["api", `issues/comments/${COMMENT_ID}`, "--jq"],
  stdout: body,
});

/** The comment's author, as the read-back answers it: `<type> <login>`. */
const authorRule = (type: string, login: string): FakeGhRule => ({
  match: ["api", `issues/comments/${COMMENT_ID}`, ".user.login"],
  stdout: `${type} ${login}`,
});

/** What the permission API says about `login`. */
const permissionRule = (login: string, answer: { permission: string } | { failure: string }): FakeGhRule =>
  "permission" in answer
    ? { match: ["api", `collaborators/${login}/permission`], stdout: answer.permission }
    : { match: ["api", `collaborators/${login}/permission`], code: 1, stdout: answer.failure };

/** A comment `alice` wrote, and the permission rules to go with it (she can write by default). */
const commentBy = (
  body: string,
  permission: FakeGhRule = permissionRule("alice", { permission: "write" }),
  author: FakeGhRule = authorRule("User", "alice"),
): FakeGhRule[] => [permission, author, commentRule(body)];

function run(
  rules: FakeGhRule[],
  env: Record<string, string> = {},
): { status: number | null; outputs: Record<string, string>; stderr: string } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
  const outputFile = join(dir, "out");
  writeFileSync(outputFile, "");
  try {
    const r = runWithFakeGh(scriptPath("parse-comment-command.ts"), [], {
      rules,
      env: { ATOMATON_COMMENT_ID: COMMENT_ID, GITHUB_OUTPUT: outputFile, GITHUB_REPOSITORY: "o/r", ...env },
    });
    return {
      status: r.status,
      outputs: parseGithubOutput(readFileSync(outputFile, "utf8")),
      stderr: r.stderr,
    };
  } finally {
    removeTemp(dir);
  }
}

/** The outputs for a comment the thread answers with `body`. */
function runOutputs(body: string): Record<string, string> {
  return run(commentBy(body)).outputs;
}

describe("parse-comment-command.ts", () => {
  test("writes parsed=true for a command, and names it", () => {
    const out = runOutputs("/engineer\nfix it");
    expect(out.parsed).toBe("true");
    expect(out.matched).toBe("true");
    expect(out.agent).toBe("engineer");
  });

  // The distinction the guard needs: a step that DID NOT RUN leaves the outputs empty,
  // and a step that ran and found no command writes parsed=true with matched=false. The
  // two must not look alike, or a non-member's comment is refused for commands nothing
  // would have read.
  test("writes parsed=true and matched=false for a comment with no command", () => {
    const out = runOutputs("just a remark");
    expect(out.parsed).toBe("true");
    expect(out.matched).toBe("false");
    expect(out.agent).toBe("");
  });

  test("a malformed command is reported, and parsed is still true", () => {
    const out = runOutputs("/engineer fix the bug\n/reviewer");
    expect(out.parsed).toBe("true");
    expect(out.error).not.toBe("");
  });

  // #311: a command inside a fenced block is somebody quoting the format. The thread
  // readers do not take it for a request, so the entry must not either -- otherwise a
  // run starts on an ask the thread cannot see, and `latestRequest` loses it.
  test("does not start a run on a command quoted inside a fence", () => {
    const out = runOutputs("The format, for reference:\n\n```html\n/engineer\n```\n\nThat is how a dispatch is written.");
    expect(out.parsed).toBe("true");
    expect(out.matched).toBe("false");
    expect(out.agent).toBe("");
  });

  // A fence is not a wall for the whole body: the first command in PROSE is read, and
  // it is the same line the thread reader would take from the same body.
  test("reads the first command in prose, and agrees with the thread reader", () => {
    const body = "```\n/engineer\n```\n\n/reviewer\n\nlook at the diff, please";
    const out = runOutputs(body);
    expect(out.matched).toBe("true");
    expect(out.agent).toBe("reviewer");
    // The thread's own reader, on the same body.
    expect(parseCommentCommand(proseOnly(body)).agent).toBe("reviewer");
  });

  /**
   * The one read the entry makes is the comment the payload names, and the words are the
   * thread's.
   *
   * The payload's copy used to be the input (`ATOMATON_COMMENT_BODY`), so a comment edited
   * between the event and this step was parsed as the version nobody can see: a `/recover`
   * deleted, an agent name corrected, the whole command crossed out. Here the snapshot is
   * still sitting in the environment saying there is no command, and the thread says
   * `/reviewer` -- the thread wins, because it is what every other reader reads (#1148).
   */
  test("reads the body the thread holds now, not the payload's snapshot of it", () => {
    const r = run(commentBy("/reviewer"), { ATOMATON_COMMENT_BODY: "an older draft with no command in it" });
    expect(r.outputs.agent).toBe("reviewer");
  });

  /**
   * A comment that could not be read is not a comment with no command in it.
   *
   * "No command" starts nothing and says nothing, so a failed read answered that way would
   * lose the ask in silence. The step stops instead -- the same judgment
   * `restore-agent-session.ts` makes over a session it could not read -- and `parsed` stays
   * empty, which is what a step that did not run looks like.
   */
  test("stops the step, writing nothing, when the comment cannot be read", () => {
    const r = run([
      { match: ["api", `issues/comments/${COMMENT_ID}`], stdout: "gh: Not Found (HTTP 404)", code: 1 },
    ]);
    expect(r.status).not.toBe(0);
    expect(r.outputs).toEqual({});
    expect(r.stderr).toContain("could not read comment");
  });

  /**
   * Who may start a run is the permission API's answer, not the event's `author_association`.
   *
   * A private organisation member arrives as `NONE` or `CONTRIBUTOR` and is a maintainer all
   * the same, so the payload's word is not read at all. For somebody who cannot write the step
   * writes nothing, which is what a step that did not run looks like: `parsed` stays empty and
   * the guard's commands rule (#217) does not refuse them for a command nothing read.
   */
  describe("who may start a run", () => {
    test.each(["write", "admin"])("a person with %s access is read, whatever association the event carried", (level) => {
      const out = run(commentBy("/engineer", permissionRule("alice", { permission: level }))).outputs;
      expect(out.parsed).toBe("true");
      expect(out.agent).toBe("engineer");
    });

    test.each(["read", "none", "triage", "", "surprise"])("a person with '%s' access is not read", (level) => {
      const r = run(commentBy("/engineer", permissionRule("alice", { permission: level })));
      expect(r.status).toBe(0);
      expect(r.outputs).toEqual({});
    });

    test("a failed or unknown-user permission call is not read", () => {
      expect(run(commentBy("/engineer", permissionRule("alice", { failure: "gh: Not Found (HTTP 404)" }))).outputs).toEqual({});
      expect(run(commentBy("/engineer", permissionRule("alice", { failure: "gh: Resource not accessible by integration (HTTP 403)" }))).outputs).toEqual({});
    });

    // The workflow's `if:` already required the dispatch marker for a bot, and a bot is no
    // collaborator, so asking about it would refuse the machinery's own hand-off.
    test("the machinery's own comment is read without asking about a permission", () => {
      const r = run([authorRule("Bot", "github-actions[bot]"), commentRule("<!-- atomaton:dispatch=engineer -->")]);
      expect(r.outputs.parsed).toBe("true");
      expect(r.outputs.agent).toBe("engineer");
    });
  });

  test("stops the step when the payload named no comment at all", () => {
    const r = run([], { ATOMATON_COMMENT_ID: "" });
    expect(r.status).not.toBe(0);
    expect(r.outputs).toEqual({});
  });
});
