import { describe, expect, test } from "bun:test";
import {
  FOLLOW_UP_MARKER_PREFIX,
  followUpBody,
  followUpBranchOf,
  isUpdateBranch,
  followUpMarker,
  followUpTitle,
  followUpTitleQuery,
  type FollowUpRequest,
  type OverwrittenPath,
} from "./update-follow-up.ts";

const OVERWRITE = "9d1c2b3a4f5e6d7c8b9a0f1e2d3c4b5a69780001";
const PARENT = "1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d";

function request(
  differences: readonly OverwrittenPath[],
  modified: readonly string[] = [],
  refused: readonly string[] = [],
): FollowUpRequest {
  return {
    pullRequest: 1401,
    branch: "atomaton/update-v0.43.0",
    tag: "v0.43.0",
    from: "v0.42.1",
    overwriteCommit: OVERWRITE,
    parentCommit: PARENT,
    differences,
    modified,
    refused,
  };
}

const EDITED: OverwrittenPath = { path: ".github/atomaton/config.yaml", upstream: "modified", inParentTree: true };
const DELETED: OverwrittenPath = { path: ".github/atomaton/skills/mine/SKILL.md", upstream: "modified", inParentTree: false };

/**
 * What makes the issue findable, and what keeps it to one.
 *
 * The marker is the identity: the search finds candidates by title, and the body is
 * what the caller checks each of them against. A marker that changed shape between the
 * write and the search would open a second issue per validation, and nothing would
 * report that it had.
 */
describe("the follow-up issue's identity", () => {
  test("the marker names the branch and the release, and the body opens with it", () => {
    const marker = followUpMarker("atomaton/update-v0.43.0", "v0.43.0");
    expect(marker).toBe("<!-- atomaton:follow-up:atomaton/update-v0.43.0@v0.43.0 -->");
    expect(marker.startsWith(FOLLOW_UP_MARKER_PREFIX)).toBe(true);
    expect(followUpBody(request([EDITED])).split("\n")[0]).toBe(marker);
  });

  test("two branches for one release are two markers", () => {
    expect(followUpMarker("atomaton/update-v0.43.0", "v0.43.0")).not.toBe(
      followUpMarker("atomaton/update-v0.43.0-2", "v0.43.0"),
    );
  });

  /**
   * The search asks for the title's words, and the title is built from the release:
   * a query built from the marker would be a query for a hidden comment, which is the
   * direction `notice-issue.ts` measured as unreliable.
   */
  test("the search asks for the title, and the title names the release", () => {
    expect(followUpTitle("v0.43.0")).toBe("Restore the local changes v0.43.0 overwrote");
    expect(followUpTitleQuery("v0.43.0")).toBe('"Restore the local changes v0.43.0 overwrote" in:title');
    expect(followUpTitleQuery("v0.43.1")).not.toBe(followUpTitleQuery("v0.43.0"));
  });
});

/**
 * The body is the work order, and the whole of what the restoring agent has.
 *
 * Each assertion is one thing a reader cannot do without: which paths, what this
 * repository had at each, where the old bytes still are, where the commits go, why
 * the first-stage check does not turn red, and what finishing means.
 */
describe("what the issue tells whoever restores it", () => {
  const body = followUpBody(request([EDITED, DELETED]));

  test("every overwritten path is listed, with the parent commit's copy beside it", () => {
    expect(body).toContain("| `.github/atomaton/config.yaml` | changed it | `1a2b3c4d5e6f:.github/atomaton/config.yaml` |");
    expect(body).toContain("| `.github/atomaton/skills/mine/SKILL.md` | changed it | nothing — removed here |");
    expect(body).toContain("2 path(s) differed from `v0.42.1`");
  });

  test("a path this repository deleted is told to be removed, not written back", () => {
    expect(body).toContain("remove it again — this repository had deleted it");
    expect(body).toContain("write this repository's copy back, over v0.43.0's");
  });

  test("the old release's own asset is named as the other side of every path", () => {
    expect(body).toContain("gh release download v0.42.1 --pattern atomaton-delivery.zip");
    expect(body).toContain("`v0.42.1`'s own release asset, at the same path");
  });

  test("the commits go on the update pull request's branch, and nowhere else", () => {
    expect(body).toContain("git switch atomaton/update-v0.43.0");
    expect(body).toContain("Not a branch of its own and not a second pull request");
  });

  test("it says the first-stage verdict is pinned to the overwrite commit", () => {
    expect(body).toContain("pinned to the overwrite commit `9d1c2b3a4f5e`");
    expect(body).toContain("does not turn that check red");
  });

  test("it says what done means: the ordinary checks and the reviewer, on that pull request", () => {
    expect(body).toContain("#1401 carries the restored paths and passes the ordinary CI and the reviewer");
  });

  /**
   * A list cut short is a count that lies and paths nobody notices are missing. The
   * update's own PR body caps its lists because they are a summary; this one is the
   * work order.
   */
  test("no path is left out, however many there are", () => {
    const many = Array.from({ length: 40 }, (_, index): OverwrittenPath => ({
      path: `.github/atomaton/file-${index}.yml`,
      upstream: "modified",
      inParentTree: true,
    }));
    const long = followUpBody(request(many));
    for (const difference of many) expect(long).toContain(`\`${difference.path}\``);
    expect(long).toContain("40 path(s) differed");
  });

  /** The release dropped a path this repository had edited: keeping it is now a choice. */
  test("a path the release dropped is named as one to keep, not to restore over", () => {
    const kept = followUpBody(request([{ path: "old/skill.md", upstream: "deleted", inParentTree: true }]));
    expect(kept).toContain("| `old/skill.md` | dropped it | `1a2b3c4d5e6f:old/skill.md` | keep it — v0.43.0 no longer ships this path |");
  });
});

describe("the branch a follow-up issue names", () => {
  test("the body written for a branch gives that branch back", () => {
    expect(followUpBranchOf(followUpBody(request([EDITED])))).toBe("atomaton/update-v0.43.0");
  });

  test("a body without the marker, or naming a branch that is not an update's, names none", () => {
    expect(followUpBranchOf("hello")).toBe("");
    expect(followUpBranchOf(`text\n${followUpMarker("atomaton/update-v1", "v1")}`)).toBe("");
    expect(followUpBranchOf(followUpMarker("main", "v1"))).toBe("");
    expect(followUpBranchOf(followUpMarker("atomaton/issue-7", "v1"))).toBe("");
    expect(followUpBranchOf(`${FOLLOW_UP_MARKER_PREFIX}atomaton/update-v1`)).toBe("");
    expect(followUpBranchOf(followUpMarker("atomaton/update-v1 x", "v1"))).toBe("");
  });

  test("update branches are told by their prefix", () => {
    expect(isUpdateBranch("atomaton/update-v0.43.0")).toBe(true);
    expect(isUpdateBranch("atomaton/issue-1")).toBe(false);
  });
});

describe("the paths left for a person to delete", () => {
  test("they are named once, under one heading, with the reason they were not deleted", () => {
    const body = followUpBody(request([EDITED], [".github/atomaton/old-a.md", ".github/atomaton/old-b.md"]));
    expect(body.match(/ここを消してください/g)).toHaveLength(1);
    expect(body).toContain("- `.github/atomaton/old-a.md`");
    expect(body).toContain("- `.github/atomaton/old-b.md`");
    expect(body).toContain("matches no release that ever shipped them");
    expect(body).toContain("git rm <path>");
  });

  test("with none left, the section is absent", () => {
    expect(followUpBody(request([EDITED]))).not.toContain("ここを消してください");
  });

  test("an update that replaced nothing still renders the deletions, without an empty overwrite table", () => {
    const body = followUpBody(request([], [".github/atomaton/old-a.md"]));
    expect(body).toContain("ここを消してください");
    expect(body).not.toContain("## What was overwritten");
  });
});

/** A deletion the push refused for want of the `workflow` scope, handed back with the reason. */
describe("the paths the update could not delete for want of permission", () => {
  const GONE = ".github/workflows/atomaton-gone.yml";
  const EDITED_LEFTOVER = ".github/atomaton/old.md";
  const DELETE_SECTION = "## Delete these (ここを消してください)";

  test("a refused path alone opens the section, with the reason", () => {
    const body = followUpBody(request([], [], [GONE]));
    expect(body).toContain(DELETE_SECTION);
    expect(body).toContain(`- \`${GONE}\` — 権限`);
    expect(body).toContain("`workflow` scope");
    expect(body).toContain("carries the restored paths and the deletions above");
  });

  test("refused and modified paths share one section", () => {
    const body = followUpBody(request([], [EDITED_LEFTOVER], [GONE]));
    expect(body.split(DELETE_SECTION)).toHaveLength(2);
    expect(body).toContain(`- \`${EDITED_LEFTOVER}\`\n`);
    expect(body).toContain(`- \`${GONE}\` — 権限`);
  });

  test("a path both refused and modified is listed once, without the reason", () => {
    const body = followUpBody(request([], [GONE], [GONE]));
    expect(body.split(`\`${GONE}\``)).toHaveLength(2);
    expect(body).not.toContain("権限");
  });

  test("no refusal leaves the body as it was", () => {
    const body = followUpBody(request([EDITED], [EDITED_LEFTOVER]));
    expect(body).not.toContain("権限");
    expect(followUpBody(request([EDITED]))).not.toContain(DELETE_SECTION);
  });
});
