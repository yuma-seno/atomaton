/**
 * definition-diff-comments.ts — the rest of a definitions' diff, as comments on the update
 * pull request.
 */
import { commentFromView, updateCommentFromView } from "../../../adapters/github/ops/comment.ts";
import type { Fresh } from "../../../adapters/github/fresh.ts";
import { restandThread, type NodeThread } from "../../../adapters/github/node-snapshot.ts";
import { DEFINITION_DIFF_PART_TAG, LLM_CONTEXT_TAG } from "../../../adapters/github/tags.ts";
import { actorOfUserType } from "../../../adapters/github/actor.ts";
import { fencedDiff } from "./definition-diff.ts";

function commentFor(part: string, number: number, of: number): string {
  return [DEFINITION_DIFF_PART_TAG.write(number), `定義の差分の続き ${number}/${of}`, "", fencedDiff(part)].join("\n");
}

/** A part the diff no longer has: no agent reads it, and its number lets a later run reuse it. */
function retired(number: number): string {
  return [DEFINITION_DIFF_PART_TAG.write(number), LLM_CONTEXT_TAG.write("exclude"), "この続きは、今の定義の差分にはありません。"].join("\n");
}

/**
 * Put each of `parts` on pull request `pr`, once however often this runs: a comment already
 * holding the same words is left alone, and one the machinery wrote for the same place with
 * other words is rewritten, and one numbered past the last part is retired. False when any
 * of that could not be confirmed.
 */
export function postDiffComments(
  repo: string,
  pr: number,
  parts: readonly string[],
  log: (line: string) => void,
): boolean {
  let view: Fresh<NodeThread>;
  try {
    view = restandThread(repo, pr);
  } catch (error) {
    // Posting without knowing what is there could repeat every part.
    log(`WARN could not read the comments on #${pr}: ${(error as Error).message}`);
    return false;
  }
  const existing = view.comments;
  let confirmed = true;
  for (const comment of existing) {
    const number = DEFINITION_DIFF_PART_TAG.readProse(comment.body ?? "");
    if (number === undefined || number <= parts.length || actorOfUserType(comment.user?.type) === "person") continue;
    const body = retired(number);
    if (comment.body?.trimEnd() === body) continue;
    const rewritten = updateCommentFromView(view, comment.id, body);
    if (!rewritten.ok) {
      log(`WARN could not retire part ${number} of the definitions' diff on #${pr}: ${rewritten.stderr.trim()}`);
      confirmed = false;
    }
  }
  for (const [index, part] of parts.entries()) {
    const number = index + 1;
    const body = commentFor(part, number, parts.length);
    if (existing.some((comment) => comment.body?.trimEnd() === body.trimEnd())) continue;
    const stale = existing.find(
      (comment) =>
        actorOfUserType(comment.user?.type) !== "person" &&
        DEFINITION_DIFF_PART_TAG.readProse(comment.body ?? "") === number,
    );
    const posted = stale ? updateCommentFromView(view, stale.id, body) : commentFromView(view, body);
    if (!posted.ok) {
      log(`WARN could not post part ${number} of the definitions' diff on #${pr}: ${posted.stderr.trim()}`);
      return false;
    }
  }
  return confirmed;
}
