import { describe, expect, test } from "bun:test";
import {
  autoMergeEligibility,
  PROVENANCE_CONTEXT,
  PROVENANCE_CREATOR,
  type AutoMergeFacts,
  type AutoMergeParams,
} from "./auto-merge.ts";

const SHA = "abc123";
const status = (state = "success", creator: string | undefined = PROVENANCE_CREATOR) => ({
  context: PROVENANCE_CONTEXT,
  state,
  creator,
});

const release = (over: Partial<AutoMergeFacts> = {}): AutoMergeFacts => ({
  body: "<!-- atomaton:auto-merge=release -->",
  authoredByBot: true,
  changedPaths: ["package.json"],
  headSha: SHA,
  statuses: [status()],
  ...over,
});
const update = (over: Partial<AutoMergeFacts> = {}) =>
  release({ body: "<!-- atomaton:auto-merge=update -->", changedPaths: [".github/workflows/x.yml", "a.ts"], ...over });

const params: AutoMergeParams = { releasePaths: ["package.json"], update: { merge: true, why: "" } };

describe("autoMergeEligibility", () => {
  test("a release inside release.bump.paths merges with the workflow token", () => {
    expect(autoMergeEligibility(release(), params)).toEqual({ ok: true, kind: "release", token: "workflow" });
  });

  test("an update with nothing to restore and no dropped check merges with the update token", () => {
    expect(autoMergeEligibility(update(), params)).toEqual({ ok: true, kind: "update", token: "update" });
  });

  test("an update the final verdict held back is refused with its reason", () => {
    const held = { releasePaths: [], update: { merge: false, why: "2 path(s) were replaced" } };
    const answer = autoMergeEligibility(update(), held);
    expect(answer.ok).toBe(false);
    expect(!answer.ok && answer.detail).toContain("2 path(s) were replaced");
  });

  test("an update with no final verdict given is refused", () => {
    expect(autoMergeEligibility(update(), { releasePaths: [] }).ok).toBe(false);
  });

  const refused = (facts: AutoMergeFacts, why: string, p: AutoMergeParams = params) => {
    const answer = autoMergeEligibility(facts, p);
    expect(answer.ok).toBe(false);
    expect(!answer.ok && answer.detail).toContain(why);
  };

  test("a person-authored marked pull request is refused", () => refused(release({ authoredByBot: false }), "not opened by a bot"));
  test("a marked release touching other files is refused", () =>
    refused(release({ changedPaths: ["package.json", ".github/x.yml"] }), ".github/x.yml"));
  test("a release that changes nothing is refused", () => refused(release({ changedPaths: [] }), "no file"));
  test("a release whose files could not be read is refused", () =>
    refused(release({ changedPaths: undefined }), "could not be read"));
  test("a release with no release.bump.paths is refused", () => refused(release(), "not set", { releasePaths: [] }));
  test("a missing status is refused", () => refused(release({ statuses: [] }), "no successful"));
  test("a status that is not success is refused", () =>
    refused(release({ statuses: [status("pending")] }), "no successful"));
  test("the newest status of the context decides", () => {
    refused(release({ statuses: [status("failure"), status()] }), "no successful");
    expect(autoMergeEligibility(release({ statuses: [status(), status("failure")] }), params).ok).toBe(true);
  });
  test("a status created by another login is refused", () =>
    refused(release({ statuses: [status("success", "engineer")] }), "written by `engineer`"));
  test("a status whose writer could not be read is refused as that", () =>
    refused(release({ statuses: [{ ...status(), creator: undefined }] }), "who wrote"));
  test("unreadable statuses are refused", () => refused(release({ statuses: undefined }), "could not be read"));
  test("an unknown marker kind is refused", () =>
    refused(release({ body: "<!-- atomaton:auto-merge=deploy -->" }), "`deploy`"));
  test("an inherited property name is not a kind", () =>
    refused(release({ body: "<!-- atomaton:auto-merge=constructor -->" }), "`constructor`"));
  test("no marker is refused", () => refused(release({ body: "" }), "no `atomaton:auto-merge"));
});
