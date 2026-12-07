import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath, threadReadPrecedes, type FakeGhRule } from "./testing/harness.ts";

describe("notify-limit-reached.ts", () => {
  test("mentions the notify login when given", () => {
    const r = runWithFakeGh(
      scriptPath("notify-limit-reached.ts"),
      ["--number", "7", "--agent", "engineer", "--notify", "octocat"],
      { rules: [{ match: ["issue", "comment"] }] },
    );
    expect(r.status).toBe(0);
    const commentCall = r.ghCalls.find((c) => c.includes("comment"));
    expect(commentCall?.join(" ")).toContain("@octocat");
    expect(commentCall?.join(" ")).toContain("engineer");
  });

  test("omits the mention when notify is not given", () => {
    const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), ["--number", "7", "--agent", "engineer"], {
      rules: [{ match: ["issue", "comment"] }],
    });
    expect(r.status).toBe(0);
    const commentCall = r.ghCalls.find((c) => c.includes("comment"));
    expect(commentCall?.join(" ")).not.toContain("@");
  });

  /**
   * The three ways a run stops itself are one event to this notice -- the session
   * survives and a person decides whether to retry -- and three sentences, because
   * what they do next differs. A run that looped is the one where retrying is most
   * likely to work, and "ran out of time" would send them to re-scope instead.
   */
  test("names the repetition loop rather than saying it ran out of time", () => {
    const r = runWithFakeGh(
      scriptPath("notify-limit-reached.ts"),
      ["--number", "7", "--agent", "engineer", "--notify", "octocat", "--ended-because", "loop"],
      { rules: [{ match: ["issue", "comment"] }] },
    );
    expect(r.status).toBe(0);
    const commentCall = r.ghCalls.find((c) => c.includes("comment"))?.join(" ");
    expect(commentCall).toContain("got stuck repeating itself");
    expect(commentCall).not.toContain("ran out of time");
  });

  /**
   * One sentence, and nothing else. The tally lives on the result comment's footer
   * (`post-result-comment.ts`), computed once: a second script reading the same session
   * to say the same thing is the duplication this repository keeps deleting, and this
   * copy would be the one nobody reads. Pinned as the shape of the body, so re-adding
   * it here is a test failure rather than a quiet second carrier on the thread.
   */
  test("carries the sentence a person acts on, and no tally", () => {
    const r = runWithFakeGh(
      scriptPath("notify-limit-reached.ts"),
      ["--number", "7", "--agent", "engineer", "--notify", "octocat", "--ended-because", "iterations"],
      { rules: [{ match: ["issue", "comment"] }] },
    );
    expect(r.status).toBe(0);
    const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
    const text = call[call.indexOf("--body") + 1] ?? "";
    expect(text).toContain("ran out of iterations");
    expect(text).toContain("@octocat");
    expect(text).not.toContain("Spent on");
    // The tag, then the one line: no third line for a tally to live on.
    expect(text.split("\n").length).toBe(2);
  });

  test("still says ran out of time for the clock", () => {
    const r = runWithFakeGh(
      scriptPath("notify-limit-reached.ts"),
      ["--number", "7", "--agent", "engineer", "--ended-because", "runtime"],
      { rules: [{ match: ["issue", "comment"] }] },
    );
    expect(r.status).toBe(0);
    const commentCall = r.ghCalls.find((c) => c.includes("comment"))?.join(" ");
    expect(commentCall).toContain("ran out of time");
  });

  /**
   * The notice is a person-ward handover, so it passes the shared handover judgment
   * before it writes (#998), in the shape `report-cancelled-run.ts` wired: the run's
   * own #285 identity is the anchor, the reads are the thread and the node state, and
   * a stand-down posts nothing — something newer holds the turn and its flow will
   * speak for the run. `--ask`/`--run-id` are the same ids the claim and the result
   * comment carried; `--ending-comment-id` is the ending comment the result step
   * wrote when it wrote one.
   */
  describe("the judgment before the notice (#998)", () => {
    const args = ["--number", "7", "--agent", "engineer", "--notify", "octocat", "--ask", "55", "--run-id", "4359"];
    const env = { GITHUB_REPOSITORY: "owner/repo" };

    /**
     * The thread and the node state the judgment reads before the notice posts, on a
     * thread where nothing has moved since the claim: the ask is a person's command,
     * and nothing newer stands on the node.
     */
    const standingThread: FakeGhRule = {
      match: ["repos/owner/repo/issues/7/comments", "--paginate"],
      stdout: JSON.stringify([{ id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } }]),
    };
    const openNode: FakeGhRule = { match: ["api", "repos/owner/repo/issues/7"], stdout: '{"state":"open"}' };
    // The notice POST last: its argv carries `issue comment`, which is a substring of
    // the comment reads too, so the reads must have their rules first.
    const endingPost = (code = 0): FakeGhRule => ({ match: ["issue", "comment"], code });

    /**
     * The ending comment the result step wrote on the no-mention shape: the limit
     * ending on the thread, answering this run's claim. It is the word the notice
     * rides behind when it exists.
     */
    const endingThread: FakeGhRule = {
      match: ["repos/owner/repo/issues/7/comments", "--paginate"],
      stdout: JSON.stringify([
        { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } },
        { id: 900, body: "Atomaton: `engineer` ran out of time.\n<!-- atomaton:ended=limit answers=55 run=4359 -->", created_at: "2024-01-01T00:01:00Z", user: { type: "Bot" } },
      ]),
    };

    test("posts the notice behind the claim when nothing newer stands on the thread", () => {
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [standingThread, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      // Read → judge → write (#1066): the thread read precedes the notice. The script
      // makes no call before the judgment, so this records the shape — it cannot tell a
      // read at the judgment from one hoisted to the top.
      expect(threadReadPrecedes(r.ghCalls, (call) => call[0] === "issue" && call[1] === "comment")).toBe(true);
      // The judgment's two reads (the thread, the node state) precede the one POST,
      // and nothing else: the checks are not read on this path — see the script's doc
      // comment — so three calls is the whole of the notice's traffic.
      expect(r.ghCalls).toHaveLength(3);
      expect(r.ghCalls.filter((call) => call.includes("comment")).length).toBe(1);
      const call = r.ghCalls.find((c) => c.includes("comment")) ?? [];
      expect(call[call.indexOf("--body") + 1] ?? "").toContain("@octocat");
    });

    test("the ending the result step wrote anchors the notice when it is the newest word", () => {
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), [...args, "--ending-comment-id", "900"], {
        env,
        rules: [endingThread, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(true);
    });

    /**
     * A newer person's command after the ending took the turn: the ending is no
     * longer the thread's newest word, and a notice beside it would hand the node to
     * a person over a run that is coming for the new command.
     */
    test("a newer command after the ending stands the notice down", () => {
      const overtaken: FakeGhRule = {
        match: ["repos/owner/repo/issues/7/comments", "--paginate"],
        stdout: JSON.stringify([
          { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } },
          { id: 900, body: "Atomaton: `engineer` ran out of time.\n<!-- atomaton:ended=limit answers=55 run=4359 -->", created_at: "2024-01-01T00:01:00Z", user: { type: "Bot" } },
          { id: 950, body: "/engineer", created_at: "2024-01-01T00:02:00Z", user: { type: "User" } },
        ]),
      };
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), [...args, "--ending-comment-id", "900"], {
        env,
        rules: [overtaken, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
      expect(r.stderr).toContain("stands down");
    });

    /** Read lag: an ending named but not yet in the listing is the read behind, not the thread moved. */
    test("an ending named but absent from the listing still stands", () => {
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), [...args, "--ending-comment-id", "900"], {
        env,
        rules: [standingThread, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(true);
    });

    /** A separate claim beside a person's ask (#285): another run took the turn over while this one died. */
    test("a newer claim stands the notice down, and nothing posts", () => {
      const claimed: FakeGhRule = {
        match: ["repos/owner/repo/issues/7/comments", "--paginate"],
        stdout: JSON.stringify([
          { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } },
          { id: 56, body: "<!-- atomaton:took=55 run=99 -->", created_at: "2024-01-01T00:00:10Z", user: { type: "Bot" } },
        ]),
      };
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [claimed, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
      expect(r.stderr).toContain("stands down");
    });

    /**
     * The in-place shape: the ask's own marker now names the run that holds the turn.
     * The marker is the machinery's comment — the minted marker a body-started run
     * claims (#636) — because a person's comment has its tags stripped (#972): a
     * `took` line in a person's body is prose about the format, never a record.
     */
    test("a takeover on the ask's marker stands the notice down", () => {
      const takeover: FakeGhRule = {
        match: ["repos/owner/repo/issues/7/comments", "--paginate"],
        stdout: JSON.stringify([
          {
            id: 55,
            body: "Atomaton: `engineer` starting on this issue.\n<!-- atomaton:took=55 run=99 -->",
            created_at: "2024-01-01T00:00:00Z",
            user: { type: "Bot" },
          },
        ]),
      };
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [takeover, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
    });

    /** A newer dispatch is a turn event the listing read can see; the newest-event rule stands it down. */
    test("a newer dispatch on the thread stands the notice down", () => {
      const dispatched: FakeGhRule = {
        match: ["repos/owner/repo/issues/7/comments", "--paginate"],
        stdout: JSON.stringify([
          { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } },
          {
            id: 56,
            body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this issue.",
            created_at: "2024-01-01T00:00:10Z",
            user: { type: "Bot" },
          },
        ]),
      };
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [dispatched, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
    });

    /** A closed node is nobody's turn to hand to a person (#352), through the judgment. */
    test("a node that closed stands the notice down", () => {
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [standingThread, { match: ["api", "repos/owner/repo/issues/7"], stdout: '{"state":"closed"}' }, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
    });

    /** An unreadable thread stands the notice down: the step exits clean either way. */
    test("a thread nobody could read stands the notice down, and the step exits clean", () => {
      const r = runWithFakeGh(scriptPath("notify-limit-reached.ts"), args, {
        env,
        rules: [{ ...standingThread, code: 1 }, openNode, endingPost()],
      });
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((call) => call.includes("comment"))).toBe(false);
      expect(r.stderr).toContain("::warning::could not read the thread");
    });

    /**
     * A run that claimed nothing names no anchor, so the judgment is not asked and
     * the notice posts as it always did — the ids arrive as `0` from the step for the
     * claimless shape (#636).
     */
    test("a run that claimed no ask posts the notice without reading the thread", () => {
      const r = runWithFakeGh(
        scriptPath("notify-limit-reached.ts"),
        ["--number", "7", "--agent", "engineer", "--notify", "octocat"],
        { rules: [endingPost()] },
      );
      expect(r.status).toBe(0);
      expect(r.ghCalls).toHaveLength(1);
      const call = r.ghCalls[0] ?? [];
      expect(call[call.indexOf("--body") + 1] ?? "").toContain("@octocat");
    });
  });
});
