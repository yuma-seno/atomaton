import { describe, expect, test } from "bun:test";
import { queueRecordBody, queueThreadOf } from "./merge-queue-thread.ts";
import type { Comment } from "./thread.ts";
import { turnCommentBody } from "./turn-comment.ts";

const record = { kind: "entered", head: "a".repeat(40), base: "main", approvedAt: 1000 } as const;
const bot = { login: "github-actions[bot]", type: "Bot" };
const comment = (body: string, user = bot): Comment => ({ id: 1, body, user, created_at: "2026-01-01T00:00:00Z" });
const records = (...comments: Comment[]) => queueThreadOf(comments).records;

describe("a place in the queue, read off a thread", () => {
  const written = queueRecordBody(record, turnCommentBody({ ended: "done", checksSha: "abc1234", audience: "model", body: "LGTM" }));

  test("is the mark merge_pr put on its report, footer or not", () => {
    expect(records(comment(written))).toEqual([record]);
    expect(records(comment(`${written}\n\n---\n_footer_`), comment(queueRecordBody({ kind: "left" }, "gone")))).toEqual([
      record,
      { kind: "left" },
    ]);
  });

  test("is not one an agent wrote into its own text", () => {
    const quoted = turnCommentBody({ ended: "done", audience: "model", body: written });
    expect(records(comment(quoted))).toEqual([]);
    expect(records(comment(`Report.\n${written}`))).toEqual([]);
  });

  test("is not one somebody else commented", () => {
    expect(records(comment(written, { login: "someone", type: "User" }))).toEqual([]);
  });
});
