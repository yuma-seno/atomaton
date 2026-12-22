exec(open('/tmp/atomaton-workspace/edit.py').read().split("p='src/adapters/actions/dispatch.ts'")[0])
p='src/entrypoints/machinery/dispatch-agent.ts'
sub(p,''': outcome === "refused-busy"
            ? "work under the target is running, or could not be read"
            : "the target is closed or stopped";''',''': outcome === "refused-closed"
            ? "the target is closed or stopped"
            : "the dispatch was refused";''')
p='src/entrypoints/tools/mcp/mcp.test.ts'
sub(p,'''  }, 15000);
});

/**
 * The delegate server,''','''  }, 15000);

  // #2106: a rate limit on the state read was answered as "#12 is no longer open".
  test("a reload whose target state cannot be read says so rather than calling it closed", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-reload-unreadable-"));
    const log = join(dir, "gh.log");
    const rules = [
      { match: ["api", "issues/12/comments"], stdout: "[]" },
      { match: ["api", "issues/12"], code: 1, stdout: "HTTP 403: API rate limit exceeded for installation" },
      { match: ["issue", "comment", "12"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-999" },
      { match: ["api", "--method", "DELETE"], stdout: "" },
    ];
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 52, method: "tools/call",
          params: { name: "reload_environment", arguments: { reason: "a system package is missing" } },
        },
        { ...fakeGhEnv(dir, rules, log), NUMBER: "12", TYPE: "issue", AGENT: "engineer", ATOMATON_RELOAD_COUNT: "0" },
      );
      expect(r.result.isError).toBe(true);
      const text = r.result.content[0].text;
      expect(text).toContain("could not be read");
      expect(text).toContain("rate limit");
      expect(text).toContain("call reload_environment again");
      expect(text).not.toContain("no longer open");
      expect(text).not.toContain("rather than retrying");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 30000);
});

/**
 * The delegate server,''')
p='src/adapters/aggregation.test.ts'
sub(p,'''  test("a closed parent is not dispatched onto, and says so as its own answer", () => {''','''  // #2106: not knowing is not closed. The marker comes back, so a later close aggregates.
  test("a parent whose state cannot be read is not reported closed, and the marker comes back", () => {
    const { kind, ghCalls } = runGate([
      ...NO_SIBLINGS,
      PARENT_AGENT,
      NO_MARKER,
      AGGREGATION_MARKER_POST,
      DISPATCH_WORKS,
      { match: ["api", "issues"], code: 1, stdout: "HTTP 403: API rate limit exceeded" },
    ]);
    expect(kind).toBe("undetermined");
    expect(dispatched(ghCalls)).toBe(false);
    expect(ghCalls.some((c) => c.includes("DELETE") && c.join(" ").includes(`comments/${MARKER_ID}`))).toBe(true);
  }, 30_000);

  test("a closed parent is not dispatched onto, and says so as its own answer", () => {''')
