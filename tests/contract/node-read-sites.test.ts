/**
 * An issue's object and its comment listing are each read in one place, so that sharing
 * (`sharedReads`) and anything later put in front of a read reach every caller.
 *
 * Parent and sub-issue links are GraphQL (`link-history.ts`, `issue-links.ts`) and labels
 * come on the object, so neither has a REST path of its own to guard.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Glob } from "bun";

const SRC = join(import.meta.dir, "../../src");

/** A read of `…/issues/<n>` or its comment listing: the path handed to a reading wrapper. */
const READ = /\b(ghRead|ghReadAs|ghJson|ghPaginated|restGet)\b[^;]*?\/issues\/\$\{[^}]+\}(\/comments)?[`"?]/g;

const ALLOWED = [
  "adapters/github/issue-object.ts",
  "adapters/github/thread.ts",
  // Another repository, over its own unauthenticated REST client.
  "entrypoints/tools/mcp/lib/github-public/read-thread.ts",
];

describe("node read sites", () => {
  test("nobody else reads an issue object or its comments from REST", () => {
    const offenders: string[] = [];
    for (const file of new Glob("**/*.ts").scanSync(SRC)) {
      if (file.endsWith(".test.ts") || file.includes("/testing/") || ALLOWED.includes(file)) continue;
      const found = readFileSync(join(SRC, file), "utf8").match(READ);
      if (found) offenders.push(`${file}: ${found[0]}`);
    }
    expect(offenders).toEqual([]);
  });

  test("the pattern sees the shapes it guards against", () => {
    for (const shape of [
      'ghRead("api", `repos/${repo}/issues/${number}`)',
      'ghRead("api", `repos/${repo}/issues/${number}`, "--jq", ".body")',
      'ghPaginated("api", `repos/${repo}/issues/${number}/comments`)',
    ]) {
      expect(shape.match(READ), shape).not.toBeNull();
    }
  });
});
