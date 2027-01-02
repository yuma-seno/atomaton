/**
 * pull-request.test.ts — `createPullRequest` and `editPullRequest` deliver the body
 * outside argv so bodies longer than Windows' command-line limit do not hit ENAMETOOLONG.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createPullRequest, editPullRequest } from "./pull-request.ts";

/** Windows CreateProcess rejects command lines longer than 32,767 characters with ENAMETOOLONG. */
const WINDOWS_COMMAND_LINE_LIMIT = 32_767;

const START = "<!-- atomaton:start -->\n";
const END = "\n<!-- atomaton:end -->\n";
const CHUNK = "差分: .github/atomaton/skills/example.md | \"quoted\" & $VAR\n";
const LONG_BODY =
  START +
  CHUNK.repeat(Math.ceil(WINDOWS_COMMAND_LINE_LIMIT / CHUNK.length) + 10) +
  END;

interface CapturedCall {
  argv: string[];
  /** Body read from `--body-file -` (stdin) or `--body-file <path>`, or null when absent. */
  bodyFromFile: string | null;
}

/** Run `invoke` with `ATOMATON_FAKE_GH` pointing at a fake `gh` that captures argv and `--body-file`. */
function withFakeGh<T>(invoke: () => T): { value: T; call: CapturedCall } {
  const dir = mkdtempSync(join(tmpdir(), "pr-ops-test-"));
  const fake = join(dir, "fake-gh.ts");
  const seen = join(dir, "seen.json");
  // Wait for stdin only when `--body-file -` is passed so calls without stdin never block.
  writeFileSync(
    fake,
    `import { readFileSync, writeFileSync } from "node:fs";
const argv = process.argv.slice(2);
const at = argv.indexOf("--body-file");
const eq = argv.find((a) => a.startsWith("--body-file="));
const source = at !== -1 ? argv[at + 1] : eq?.slice("--body-file=".length);
const bodyFromFile =
  source === undefined
    ? null
    : source === "-"
      ? await new Response(Bun.stdin.stream()).text()
      : readFileSync(source, "utf8");
writeFileSync(${JSON.stringify(seen)}, JSON.stringify({ argv, bodyFromFile }));
process.stdout.write("https://github.com/owner/repo/pull/9\\n");
`,
  );
  const previous = process.env.ATOMATON_FAKE_GH;
  process.env.ATOMATON_FAKE_GH = fake;
  try {
    const value = invoke();
    const call = JSON.parse(readFileSync(seen, "utf8")) as CapturedCall;
    return { value, call };
  } finally {
    if (previous === undefined) delete process.env.ATOMATON_FAKE_GH;
    else process.env.ATOMATON_FAKE_GH = previous;
    rmSync(dir, { recursive: true, force: true });
  }
}

function expectBodyOutsideArgv(call: CapturedCall, expectedBody: string): void {
  expect(call.argv).not.toContain("--body");
  expect(call.argv.some((arg) => arg.startsWith("--body="))).toBe(false);
  expect(call.argv.some((arg) => arg === "-b" || arg.startsWith("-b="))).toBe(false);
  expect(call.argv.some((arg) => arg.includes("atomaton:start") || arg.includes("atomaton:end"))).toBe(false);
  expect(call.argv.join(" ").length).toBeLessThan(WINDOWS_COMMAND_LINE_LIMIT);
  expect(call.bodyFromFile).toBe(expectedBody);
}

describe("createPullRequest", () => {
  test("delivers a body longer than Windows' command-line limit outside argv", () => {
    expect(LONG_BODY.length).toBeGreaterThan(WINDOWS_COMMAND_LINE_LIMIT);
    const { value, call } = withFakeGh(() =>
      createPullRequest("owner/repo", {
        title: "chore: update atomaton",
        head: "atomaton/update-v0.2.0",
        base: "main",
        body: LONG_BODY,
      }),
    );
    expect(value.code).toBe(0);
    expect(call.argv.slice(0, 2)).toEqual(["pr", "create"]);
    expect(call.argv).toContain("--base");
    expect(call.argv).toContain("main");
    expectBodyOutsideArgv(call, LONG_BODY);
  });

  test("omits body flags when body is omitted or empty", () => {
    for (const body of [undefined, ""]) {
      const { value, call } = withFakeGh(() =>
        createPullRequest("owner/repo", {
          title: "chore: update atomaton",
          head: "atomaton/update-v0.2.0",
          ...(body === undefined ? {} : { body }),
        }),
      );
      expect(value.code).toBe(0);
      expect(call.argv).not.toContain("--body");
      expect(call.argv).not.toContain("--body-file");
      expect(call.argv.some((arg) => arg.startsWith("--body="))).toBe(false);
      expect(call.argv.some((arg) => arg.startsWith("--body-file="))).toBe(false);
      expect(call.bodyFromFile).toBeNull();
    }
  });
});

describe("editPullRequest", () => {
  test("delivers a body longer than Windows' command-line limit outside argv", () => {
    expect(LONG_BODY.length).toBeGreaterThan(WINDOWS_COMMAND_LINE_LIMIT);
    const { value, call } = withFakeGh(() =>
      editPullRequest("owner/repo", 9, { body: LONG_BODY }),
    );
    expect(value.code).toBe(0);
    expect(call.argv.slice(0, 3)).toEqual(["pr", "edit", "9"]);
    expect(call.argv).not.toContain("--title");
    expectBodyOutsideArgv(call, LONG_BODY);
  });

  test("delivers an empty body outside argv and preserves title", () => {
    const { value, call } = withFakeGh(() =>
      editPullRequest("owner/repo", 9, { title: "updated title", body: "" }),
    );
    expect(value.code).toBe(0);
    expect(call.argv).toContain("--title");
    expect(call.argv).toContain("updated title");
    expectBodyOutsideArgv(call, "");
  });
});
