import { describe, expect, test } from "bun:test";
import { refusedAbandonedPaths } from "./refused-paths.ts";

const GONE = ".github/workflows/atomaton-gone.yml";
const OTHER = ".github/workflows/atomaton-other.yml";
const refusal = (path: string): string =>
  ` ! [remote rejected] HEAD -> branch (refusing to allow a Personal Access Token to create or update workflow \`${path}\` without \`workflow\` scope)`;

describe("the abandoned paths a push refused", () => {
  test("a refusal naming an abandoned path returns it", () => {
    expect(refusedAbandonedPaths(refusal(GONE), [GONE, OTHER])).toEqual([GONE]);
  });

  test("a refusal naming a path that is not abandoned returns nothing", () => {
    expect(refusedAbandonedPaths(refusal(".github/workflows/atomaton-check.yml"), [GONE])).toEqual([]);
  });

  test("stderr that names no path is not a refusal of one", () => {
    expect(refusedAbandonedPaths("fatal: unable to access: Could not resolve host", [GONE])).toEqual([]);
  });

  test("a line that merely mentions the path, without refusing, does not count", () => {
    expect(refusedAbandonedPaths(`remote: updating ${GONE}`, [GONE])).toEqual([]);
  });

  test("a longer path is not the abandoned one", () => {
    expect(refusedAbandonedPaths(refusal(`${GONE}.bak`), [GONE])).toEqual([]);
  });

  test("every refused path is returned", () => {
    expect(refusedAbandonedPaths(`${refusal(GONE)}\n${refusal(OTHER)}`, [OTHER, GONE])).toEqual([OTHER, GONE]);
  });
});
