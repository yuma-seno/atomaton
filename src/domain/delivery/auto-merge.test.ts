import { describe, expect, test } from "bun:test";
import {
  autoMergeEligibility,
  PROVENANCE_CONTEXT,
  PROVENANCE_CREATOR,
  type AutoMergeFacts,
} from "./auto-merge.ts";

const SHA = "abc123";
const vouched = (sha = SHA, creator = PROVENANCE_CREATOR) => ({
  sha,
  list: [{ context: PROVENANCE_CONTEXT, state: "success", creator }],
});

const release = (over: Partial<AutoMergeFacts> = {}): AutoMergeFacts => ({
  body: "<!-- atomaton:auto-merge=release -->",
  authoredByBot: true,
  headSha: SHA,
  statuses: vouched(),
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
  test("a missing status is refused", () => refused(release({ statuses: { sha: SHA, list: [] } }), "no successful"));
  test("a status that is not success is refused", () =>
    refused(release({ statuses: { sha: SHA, list: [{ context: PROVENANCE_CONTEXT, state: "pending", creator: PROVENANCE_CREATOR }] } }), "no successful"));
  test("a status created by another login is refused", () =>
    refused(release({ statuses: vouched(SHA, "engineer") }), "engineer"));
  test("a status on a stale SHA is refused", () => refused(release({ statuses: vouched("old999") }), "no successful"));
  test("unreadable statuses are refused", () => refused(release({ statuses: undefined }), "could not be read"));
  test("an unknown marker kind is refused", () =>
    refused(release({ body: "<!-- atomaton:auto-merge=deploy -->" }), "`deploy`"));
  test("an inherited property name is not a kind", () =>
    refused(release({ body: "<!-- atomaton:auto-merge=constructor -->" }), "`constructor`"));
  test("no marker is refused", () => refused(release({ body: "" }), "no `atomaton:auto-merge"));
});
