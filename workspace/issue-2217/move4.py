import pathlib
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text(); n=s.count(old)
    assert n==count,(path,old,n); p.write_text(s.replace(old,new))
B="src/adapters/github/branch-reads.test.ts"
sub(B,'''    const read = ask([{ match: ["matching-refs"], code: 1, stdout: "", stderr: "HTTP 502" }]);
    expect(read.remains).toBe(true);
    expect(read.branches).toEqual([]);
    expect(read.unreadable).toContain("HTTP 502");
  });
''','''    // A refusal no retry clears, so the read gives up at once.
    const read = ask([{ match: ["matching-refs"], code: 1, stdout: "", stderr: "HTTP 403" }]);
    expect(read.remains).toBe(true);
    expect(read.branches).toEqual([]);
    expect(read.unreadable).toContain("HTTP 403");
  });

  test("one transient failure of the list is read again", () => {
    const read = ask([
      { match: ["matching-refs"], attempt: 1, code: 1, stdout: "", stderr: "HTTP 502" },
      ownsBranches(12, ["atomaton/issue-12"]),
    ]);
    expect(read).toEqual({ branches: ["atomaton/issue-12"], remains: true });
  });
''')
for f in ["src/entrypoints/machinery/reopen-if-branch-remains.test.ts","src/entrypoints/machinery/close-with-remove-branch.test.ts"]:
    sub(f,'{ match: ["matching-refs"], code: 1, stderr: "HTTP 502" }','{ match: ["matching-refs"], code: 1, stderr: "HTTP 403" }')
M="src/entrypoints/tools/mcp/mcp.test.ts"
sub(M,'test("a server error is still an error, not a missing branch"','test("a refusal that is not a 404 is still an error, not a missing branch"')
sub(M,'{ match: ["branches/main"], code: 1, stdout: "gh: Server Error (HTTP 500)" },','{ match: ["branches/main"], code: 1, stdout: "gh: Forbidden (HTTP 403)" },')
