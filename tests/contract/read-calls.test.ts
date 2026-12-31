/**
 * read-calls.test.ts — `gh.ts`'s reading calls do not write.
 *
 * Anyone may import them, so `write-imports.test.ts` holds nothing about them. Each refuses a
 * writing argv when it runs, and the scan here finds one that is spelled at a call site,
 * whether or not a test ever runs that line.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { ghBytes, ghJson, ghPaginated, ghRead, ghReadAs, writeRefusal } from "../../src/adapters/github/gh.ts";
import type { UpdateToken } from "../../src/adapters/github/update-token.ts";
import { productionSources } from "./source-files.ts";

/** The reading calls, and the wrappers that pass their argv straight to one. */
const READERS = ["ghRead", "ghReadAs", "ghJson", "ghPaginated", "ghBytes", "ghJsonOrThrow", "ghJsonPagesOrThrow"];

const WRITES: string[][] = [
  ["issue", "close", "1"],
  ["issue", "comment", "1", "--body", "x"],
  ["pr", "merge", "1"],
  ["label", "create", "x"],
  ["run", "cancel", "1"],
  ["api", "repos/o/r/issues/1", "-X", "PATCH"],
  ["api", "repos/o/r/issues/1", "--method=DELETE"],
  ["api", "-XPOST", "repos/o/r/issues"],
  ["api", "repos/o/r/issues", "-f", "title=x"],
  ["api", "repos/o/r/issues", "--input", "body.json"],
  ["api", "graphql", "-f", "query=mutation($id: ID!) { closeIssue(input: {issueId: $id}) { clientMutationId } }"],
  ["api", "graphql", "-f", "query=# note\nquery { viewer { login } }\nmutation M { x }"],
];

const READS: string[][] = [
  ["api", "repos/o/r/issues/1", "--jq", ".body"],
  ["api", "-i", "user"],
  ["api", "search/issues", "--method", "GET", "-f", "q=x"],
  ["api", "graphql", "-f", "query=query { repository { mutation: id } }", "-F", "number=1"],
  ["pr", "view", "1", "--json", "title"],
  ["pr", "list", "--search", "close"],
  ["run", "view", "1", "--log-failed"],
  ["repo", "view", "--json", "nameWithOwner"],
  ["release", "download", "v1", "-D", "dir"],
];

/** Each reading call in `source` whose spelled argv is a write. */
function writesSpelledIn(path: string, source: string): string[] {
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && READERS.includes(node.expression.text)) {
      const args = node.expression.text === "ghReadAs" ? node.arguments.slice(1) : [...node.arguments];
      // An argv that opens with a spread names no command here; the call itself refuses it.
      if (args.length > 0 && !ts.isSpreadElement(args[0]!)) {
        const argv = args
          .filter((arg) => !ts.isSpreadElement(arg))
          .map((arg) =>
            ts.isStringLiteralLike(arg) ? arg.text : ts.isTemplateExpression(arg) ? arg.getText().slice(1, -1) : "?",
          );
        if (writeRefusal(argv) !== null) found.push(`${path}: ${node.getText()}`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true));
  return found;
}

/** Run `body` with nothing to spawn, so an argv that gets through reaches no `gh`. */
function withNoGh<T>(body: () => T): T {
  const before = process.env.ATOMATON_FAKE_GH;
  process.env.ATOMATON_FAKE_GH = "/nonexistent/atomaton-refused-write.ts";
  try {
    return body();
  } finally {
    if (before === undefined) delete process.env.ATOMATON_FAKE_GH;
    else process.env.ATOMATON_FAKE_GH = before;
  }
}

describe("the reading calls", () => {
  test("tell a read from a write", () => {
    expect(WRITES.filter((argv) => writeRefusal(argv) === null)).toEqual([]);
    expect(READS.filter((argv) => writeRefusal(argv) !== null)).toEqual([]);
  });

  const write = ["issue", "close", "1"];
  const calls: Record<string, () => unknown> = {
    ghRead: () => ghRead(...write),
    ghReadAs: () => ghReadAs("token" as unknown as UpdateToken, ...write),
    ghJson: () => ghJson(...write),
    ghPaginated: () => ghPaginated(...write),
    ghBytes: () => ghBytes(...write),
  };
  for (const [name, call] of Object.entries(calls)) {
    test(`${name} refuses a write`, () => {
      expect(() => withNoGh(call)).toThrow(/reading call/);
    });
  }

  test("are not handed a write at any call site", () => {
    const spelled = `ghRead("api", \`repos/\${repo}/issues/1\`, "-X", "PATCH"); ghJson("issue", "close", number);`;
    expect(writesSpelledIn("fixture.ts", spelled)).toHaveLength(2);
    expect(productionSources().flatMap((path) => writesSpelledIn(path, readFileSync(path, "utf8")))).toEqual([]);
  });
});
