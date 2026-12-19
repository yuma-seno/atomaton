import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { permissionAllowsWrite } from "../../domain/work/author-membership.ts";
import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";

describe("permissionAllowsWrite", () => {
  test.each(["admin", "write", " Write\n", "ADMIN"])("'%s' is write access", (value) => {
    expect(permissionAllowsWrite(value)).toBe(true);
  });

  // `maintain` is reported as `write` by this endpoint, and `triage` as `read`.
  test.each(["read", "none", "triage", "", "owner", undefined, null, 1])("%p is not", (value) => {
    expect(permissionAllowsWrite(value)).toBe(false);
  });
});

/**
 * `authorCanWrite` through the real adapter with a fake `gh`, in a child process so the
 * per-process memory starts empty. The child asks about each login twice, which the
 * second answer being the first's is the only thing the memory shows from outside.
 */
function ask(logins: string[], responses: unknown[]): { answers: boolean[] } {
  const script = `
    const { authorCanWrite } = await import(${JSON.stringify(join(import.meta.dir, "author-can-write.ts"))});
    const answers = [];
    for (const login of ${JSON.stringify(logins)}) { answers.push(authorCanWrite("o/r", login)); answers.push(authorCanWrite("o/r", login)); }
    process.stdout.write(JSON.stringify(answers));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify(responses),
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString()}`);
  return { answers: JSON.parse(proc.stdout.toString()) as boolean[] };
}

describe("authorCanWrite", () => {
  const rules = [
    { match: ["collaborators/alice/permission"], stdout: "admin" },
    { match: ["collaborators/bob/permission"], stdout: "read" },
    { match: ["collaborators/gone/permission"], code: 1, stdout: "gh: Not Found (HTTP 404)" },
    { match: ["collaborators/denied/permission"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
  ];

  test("write access passes; read, no such user and a failed call do not", () => {
    const { answers } = ask(["alice", "bob", "gone", "denied"], rules);
    expect(answers).toEqual([true, true, false, false, false, false, false, false]);
  });

  test("a login that is not a login is refused without a call", () => {
    expect(ask(["../admin", "a b", ""], rules).answers).toEqual([false, false, false, false, false, false]);
  });
});
