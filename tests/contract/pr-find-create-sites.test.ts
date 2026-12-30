/**
 * pr-find-create-sites.test.ts — nothing may open a pull request, or look for one by a
 * condition, behind `adapters/github/ops/pull-request.ts`.
 *
 * Reading one by its number is the other half, held by `pr-read-sites.test.ts`. The
 * dashboard's GraphQL walk over every pull request filters on no branch and is not a
 * search for one.
 */
import { describe, expect, test } from "bun:test";
import { codeOf, productionSources } from "./source-files.ts";

const COMPONENT = "src/adapters/github/ops/pull-request.ts";

const SPELLINGS: Record<string, RegExp> = {
  "a create or list command's argv": /["'`]pr["'`]\s*,\s*["'`](create|list)["'`]/,
  "a search command's argv": /["'`]search["'`]\s*,\s*["'`]prs["'`]/,
  // An argument has to follow, so an error message naming the command is not one.
  "a shell command": /\bgh (pr (create|list)|search prs)\s+["'$-]/,
  "the REST collection": /\/pulls(?=[?"'`])/,
  "a GraphQL query or mutation": /\bassociatedPullRequests\b|\bpullRequests\([^)]*(head|base)RefName|\bcreatePullRequest\s*\(\s*input\b/,
};

describe("finding and opening pull requests", () => {
  const outside = productionSources().filter((path) => path !== COMPONENT);

  for (const [name, spelling] of Object.entries(SPELLINGS)) {
    test(`is not spelled as ${name} outside the component`, () => {
      const offenders = outside.filter((path) => spelling.test(codeOf(path)));
      expect(offenders, `call ops/pull-request.ts instead: ${offenders.join(", ")}`).toEqual([]);
    });
  }
});
