/**
 * launch-gate-thread.ts -- reading and writing the launch-gate records on a parent's thread.
 *
 * Shared by `launch_sub_agent` (which writes the record) and the machinery that settles it.
 * Only comments the machinery wrote are read as records: anyone may comment on a public
 * repository, and a forged record would start an agent on an issue of the commenter's choice.
 */
import { ghRead } from "./gh.ts";
import type { Comment } from "./thread.ts";
import { actorOfUserType } from "./actor.ts";
import { LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG, withLLMContext } from "./tags.ts";
import type { GateEntry, LaunchGateDoneFields, LaunchGateRecordFields } from "../../domain/work/launch-gate.ts";

/** The parent branch a launch's children are cut from. */
export const parentBranch = (parent: number): string => `atomaton/issue-${parent}`;

/** A thread's comments, read for the two tags. A person's comment never counts. */
export function gateEntries(comments: readonly Comment[]): GateEntry[] {
  return comments.map((comment) => {
    const body = comment.body ?? "";
    const record = LAUNCH_GATE_TAG.readProse(body);
    const done = LAUNCH_GATE_DONE_TAG.readProse(body);
    return {
      commentId: comment.id,
      isHuman: actorOfUserType(comment.user?.type) === "person",
      ...(comment.created_at !== undefined ? { createdAt: comment.created_at } : {}),
      ...(record !== undefined ? { record } : {}),
      ...(done !== undefined ? { done } : {}),
    };
  });
}

/** The branch's head on origin, or `undefined` when it does not exist (a 404 is an answer). Throws on a failed read. */
export function readBranchHead(repo: string, branch: string): string | undefined {
  const read = ghRead("api", `repos/${repo}/git/ref/heads/${branch}`, "--jq", ".object.sha");
  if (read.code === 0) return read.stdout.trim() || undefined;
  if (/\b404\b|Not Found/i.test(read.stderr)) return undefined;
  throw new Error(`could not read ${branch}: ${read.stderr.trim()}`);
}

/** The id a new record carries: unique per write, short enough to read. */
export function newGateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function recordBody(record: LaunchGateRecordFields, sentence: string): string {
  return withLLMContext("exclude", `${LAUNCH_GATE_TAG.write(record)}\n\n${sentence}`);
}

export function doneBody(done: LaunchGateDoneFields, text: string): string {
  return withLLMContext("exclude", `${LAUNCH_GATE_DONE_TAG.write(done)}\n\n${text}`);
}

