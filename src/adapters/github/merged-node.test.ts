/**
 * merged-node.test.ts — what the node that was just merged says about the handoff (#1149).
 *
 * The fold is pure, and it is the part with the rule in it: the newest place a tag was
 * written wins, the statement a pull request was opened with counts, and a tag quoted
 * inside a fenced sample is not a tag. The read around it — body, then thread — is pinned
 * where it is used, by `dispatch-post-merge.test.ts` (which also proves the event
 * payload's copy is no longer read) and by the merge tool's own tests.
 */
import { describe, expect, test } from "bun:test";
import { mergedNodeWord } from "./merged-node.ts";

const PARENT = "<!-- atomaton:parent-issue=17 -->";
const ORIGIN = "<!-- atomaton:origin-agent=engineer -->";
const NOTIFY = "<!-- atomaton:notify=hws-yuma-seno -->";

describe("mergedNodeWord", () => {
  test("reads all three tags out of the statement a pull request was opened with", () => {
    expect(mergedNodeWord([`${PARENT}\n${ORIGIN}\n${NOTIFY}\nPart of #17`])).toEqual({
      parentIssue: 17,
      originAgent: "engineer",
      notify: "hws-yuma-seno",
    });
  });

  test("answers nothing at all when no body carries a tag", () => {
    expect(mergedNodeWord(["Part of #17", "an ordinary remark"])).toEqual({});
  });

  /**
   * The reason the thread is read first: a tag written on the thread after the pull
   * request was opened is the newer word about the same node, and the handoff should
   * follow what the node says now rather than what it said when it was opened.
   */
  test("a tag on the thread is newer than the one in the statement", () => {
    expect(
      mergedNodeWord([
        "<!-- atomaton:origin-agent=reviewer -->",
        `${PARENT}\n${ORIGIN}`,
      ]),
    ).toEqual({ parentIssue: 17, originAgent: "reviewer" });
  });

  test("each answer is the newest body that carries it, not the newest body overall", () => {
    // The newest body carries only the origin agent: the parent is still the one the
    // statement named, and it is not lost because a later body was silent about it.
    expect(mergedNodeWord([ORIGIN, PARENT])).toEqual({ parentIssue: 17, originAgent: "engineer" });
  });

  /**
   * #304, at the source: a body quoting a tag in a fenced sample is documenting the
   * format, not carrying the tag — and a handoff decided on a quotation re-invokes
   * whoever the sample happened to name.
   */
  test("a tag inside a fenced sample is not a tag, and the next body still answers", () => {
    const quoted = ["For the record the tag looks like:", "```html", "<!-- atomaton:parent-issue=99 -->", "```"].join(
      "\n",
    );
    expect(mergedNodeWord([quoted, PARENT])).toEqual({ parentIssue: 17 });
  });
});
