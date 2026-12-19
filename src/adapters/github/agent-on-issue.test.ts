import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";

/**
 * `mostRecentAgentOn`, as `/resume` and the aggregation gate ask it of the real
 * adapter with a fake `gh` answering. The walk in `mostRecentAgent` is a pure
 * function with its own tests; what this pins is the READ, and specifically the
 * shape `gh` emits past one page: with `--paginate`, `gh` writes one response body
 * per page back to back, so the stdout is concatenated arrays rather than one
 * document. A whole-output `JSON.parse` throws there, `mostRecentAgentOn` answers
 * "" -- and "" is "nobody to start", the answer that silently skips a node whose
 * last run named an agent. `listComments` splits the pages, and this test holds that.
 */
const SRC = join(import.meta.dir, "agent-on-issue.ts");

interface ApiComment {
  id: number;
  body: string;
  user: { type: string; login?: string };
}

/** The machinery's comment, in the shape the API returns it. */
function machine(body: string, id = 1): ApiComment {
  return { id, body, user: { type: "Bot" } };
}

/**
 * A person's comment, in the same shape.
 *
 * Whether they may start a run here is the permission API's answer about `login`
 * (`mostRecentAgentOn` below stubs it): `alice` can write, so her `/<agent>` command
 * counts; `outsider` has read access only, `broken` makes the call fail, and for both the
 * command is prose the machinery never acts on.
 */
function human(body: string, login = "alice", id = 1): ApiComment {
  return { id, body, user: { type: "User", login } };
}

/** Who was last working on #9, through the real adapter with the fake `gh` answering. */
function mostRecentAgentOn(stdout: string): string {
  const script = `
    const { mostRecentAgentOn } = await import(${JSON.stringify(SRC)});
    process.stdout.write(mostRecentAgentOn("o/r", 9));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify([
        { match: ["collaborators/alice/permission"], stdout: "write" },
        { match: ["collaborators/outsider/permission"], stdout: "read" },
        { match: ["collaborators/broken/permission"], code: 1, stderr: "gh: Resource not accessible by integration (HTTP 403)" },
        { match: ["repos/o/r/issues/9/comments"], stdout },
      ]),
      // Nothing here may reach the real CLI; see `fake-gh-env.ts`.
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  const out = proc.stdout.toString();
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || out}`);
  return out.trim();
}

describe("mostRecentAgentOn", () => {
  test("answers from one page", () => {
    expect(mostRecentAgentOn(JSON.stringify([machine("<!-- atomaton:agent=engineer -->\nDone.")]))).toBe("engineer");
  });

  test("answers past one page", () => {
    const firstPage = JSON.stringify([human("just a remark")]);
    const secondPage = JSON.stringify([machine("<!-- atomaton:agent=reviewer -->\nDone.")]);
    expect(mostRecentAgentOn(firstPage + secondPage)).toBe("reviewer");
  });

  // The notice quoting a removed comment carries that comment verbatim: the
  // `/engineer` line inside it is the DELETED author's words, and reading it would
  // name the agent the guard deleted the comment to prevent naming. See
  // `isQuotation`.
  test("the notice quoting a removed comment does not name the next agent", () => {
    const notice = [
      "<!-- atomaton:llm-context=exclude -->",
      "<!-- atomaton:quotes=3 -->",
      "@octocat Your comment was removed because the ball is with an agent on this issue/PR.",
      "<details><summary>Your comment, as you wrote it</summary>",
      "",
      "```",
      "/engineer",
      "```",
      "",
      "</details>",
    ].join("\n");
    expect(
      mostRecentAgentOn(JSON.stringify([machine("<!-- atomaton:agent=atomaton -->\nDone.", 1), machine(notice, 2)])),
    ).toBe("atomaton");
  });

  // The tag decides an attribution, and the fence decides it is a sample: a person
  // quoting `atomaton:agent` in a code block is documenting the format, not reporting
  // a run (#304). The prose underneath still answers.
  test("a tag quoted in a fenced sample does not name the next agent", () => {
    const quoted = [
      "The result-comment format, for the record:",
      "```html",
      "<!-- atomaton:agent=engineer -->",
      "```",
    ].join("\n");
    expect(mostRecentAgentOn(JSON.stringify([machine(quoted)]))).toBe("");
    expect(
      mostRecentAgentOn(JSON.stringify([machine(quoted, 1), machine("<!-- atomaton:agent=atomaton -->\nDone.", 2)])),
    ).toBe("atomaton");
  });

  // A command is a request from somebody entitled to make it (#217). The entry points
  // refuse an outside contributor's, and `/resume` and the aggregation gate must not be
  // the way around that: a `/reviewer` line from a passer-by cannot name the agent a
  // later `!resume` starts or an aggregation re-invokes.
  test("an outside contributor's command names nobody; a member's names its agent", () => {
    expect(mostRecentAgentOn(JSON.stringify([human("/reviewer", "outsider")]))).toBe("");
    expect(mostRecentAgentOn(JSON.stringify([human("/reviewer", "broken")]))).toBe("");
    expect(mostRecentAgentOn(JSON.stringify([human("/reviewer")]))).toBe("reviewer");
  });

  // A tag is a record only where the machinery wrote it (#972). A person explaining the
  // format -- outside a fence, so `withoutTags` rather than `proseOnly` is what has to
  // step over it -- is writing prose, and naming them as the agent that ran would start
  // a run nobody asked for.
  test("a person's own agent tag names nobody", () => {
    expect(mostRecentAgentOn(JSON.stringify([human("<!-- atomaton:agent=engineer -->\nDone.")]))).toBe("");
    expect(
      mostRecentAgentOn(JSON.stringify([human("<!-- atomaton:agent=engineer -->", "alice", 1), machine("<!-- atomaton:agent=atomaton -->\nDone.", 2)])),
    ).toBe("atomaton");
  });

  // #1192: a report may show the removal notice's marker as a sample. Its own `agent` tag
  // still names the run -- the body is not a quotation, because a body that ends a turn
  // is never somebody else's words (`isQuotation`).
  test("a report that samples the quotes marker still names its agent", () => {
    const report = [
      "<!-- atomaton:agent=engineer -->",
      "<!-- atomaton:ended=done answers=0 run=34 -->",
      "The removal notice looks like this:",
      "```html",
      "<!-- atomaton:quotes=9 -->",
      "```",
    ].join("\n");
    expect(mostRecentAgentOn(JSON.stringify([machine(report)]))).toBe("engineer");
  });

  test("a failed read is not a name", () => {
    expect(mostRecentAgentOn("")).toBe("");
  });
});
