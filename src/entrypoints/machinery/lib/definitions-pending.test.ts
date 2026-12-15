import { describe, expect, test } from "bun:test";
import { definitionsPendingIn } from "./definitions-pending.ts";
import { definitionsBranchFor, definitionsOrdinalOn, updateBranchFor } from "./update-branch.ts";

const PARENT = updateBranchFor("v0.45.0");

/** One row of `gh pr list --base <update> --state open`, as the fake sends it. */
function listed(number: number, headRefName: string, isCrossRepository = false) {
  return { number, headRefName, isCrossRepository };
}

describe("definitionsOrdinalOn", () => {
  test("reads the two names the update writes, backwards", () => {
    expect(definitionsOrdinalOn(PARENT, definitionsBranchFor("v0.45.0"))).toBe(1);
    expect(definitionsOrdinalOn(PARENT, definitionsBranchFor("v0.45.0", 2))).toBe(2);
  });

  test("a branch of a different update, or of no update, is not one", () => {
    expect(definitionsOrdinalOn(PARENT, definitionsBranchFor("v0.44.0"))).toBeUndefined();
    expect(definitionsOrdinalOn(PARENT, PARENT)).toBeUndefined();
    expect(definitionsOrdinalOn(PARENT, "atomaton/issue-1431")).toBeUndefined();
    // A definitions branch is not an update branch, so it has no definitions of its own.
    expect(definitionsOrdinalOn(definitionsBranchFor("v0.45.0"), definitionsBranchFor("v0.45.0", 2))).toBeUndefined();
  });
});

describe("definitionsPendingIn", () => {
  test("the open definitions pull request is the answer, by number", () => {
    expect(definitionsPendingIn([listed(44, definitionsBranchFor("v0.45.0"))], PARENT)).toBe(44);
  });

  test("nothing open means nothing pending — which is also what a merged child reads as", () => {
    // GitHub lists open pull requests only: a child that merged is not in this listing, so
    // the suppression lifts by the same read that created it.
    expect(definitionsPendingIn([], PARENT)).toBeUndefined();
  });

  test("a rebuild under the next ordinal wins over the branch it replaced", () => {
    const rows = [listed(44, definitionsBranchFor("v0.45.0", 1)), listed(51, definitionsBranchFor("v0.45.0", 2))];
    expect(definitionsPendingIn(rows, PARENT)).toBe(51);
  });

  test("a fork's same-named branch is not this repository's child", () => {
    expect(definitionsPendingIn([listed(44, definitionsBranchFor("v0.45.0"), true)], PARENT)).toBeUndefined();
  });

  test("a row whose head is not a definitions branch is not the child", () => {
    expect(definitionsPendingIn([listed(44, "atomaton/issue-1437")], PARENT)).toBeUndefined();
    expect(definitionsPendingIn([listed(44, "")], PARENT)).toBeUndefined();
  });

  test("a base that is not an update branch has no definitions sibling", () => {
    // Every sub-issue's pull request is based on its parent's issue branch, and a child
    // read as pending there would suppress a dispatch on ordinary work.
    expect(definitionsPendingIn([listed(44, definitionsBranchFor("v0.45.0"))], "atomaton/issue-1431")).toBeUndefined();
  });

  test("the definitions child itself is never a pending parent", () => {
    // The stacked pull request is where the engine is started to resolve a conflicted
    // merge and where the update's own verdict is judged: a definitions branch read as an
    // update branch would suppress exactly the dispatch that fixes it.
    const childBase = definitionsBranchFor("v0.45.0");
    expect(definitionsPendingIn([listed(44, definitionsBranchFor("v0.45.0", 2))], childBase)).toBeUndefined();
  });
});
