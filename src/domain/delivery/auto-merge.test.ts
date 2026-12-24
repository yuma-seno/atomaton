import { describe, expect, test } from "bun:test";
import {
  autoMergeEligibility,
  PROVENANCE_CONTEXT,
  PROVENANCE_CREATOR,
  type AutoMergeFacts,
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
  headSha: SHA,
  statuses: [status()],
  ...over,
});
const update = (over: Partial<AutoMergeFacts> = {}) => release({ body: "<!-- atomaton:auto-merge=update -->", ...over });

describe("autoMergeEligibility", () => {
  test("a vouched release merges with the workflow token, whatever files it changes", () => {
    expect(autoMergeEligibility(release())).toEqual({ ok: true, kind: "release", token: "workflow" });
  });

  test("a vouched update merges with the update token", () => {
    expect(autoMergeEligibility(update())).toEqual({ ok: true, kind: "update", token: "update" });
  });

  const refused = (facts: AutoMergeFacts, why: string) => {
    const answer = autoMergeEligibility(facts);
    expect(answer.ok).toBe(false);
    expect(!answer.ok && answer.detail).toContain(why);
  };

  test("a person-authored marked pull request is refused", () => refused(release({ authoredByBot: false }), "not opened by a bot"));
  test("a missing status is refused", () => refused(release({ statuses: [] }), "no successful"));
  test("a status that is not success is refused", () =>
    refused(release({ statuses: [status("pending")] }), "no successful"));
  test("the newest status of the context decides", () => {
    refused(release({ statuses: [status("failure"), status()] }), "no successful");
    expect(autoMergeEligibility(release({ statuses: [status(), status("failure")] })).ok).toBe(true);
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
