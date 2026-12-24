/**
 * request-thread.ts — read the request a node's thread currently holds, as `requestOf` folds it.
 *
 * Decodes each comment into a `RequestEntry` and nothing else: what a request is and how it
 * moves live in `domain/work/request.ts`. Only the machinery's and agents' comments count —
 * every tag here is written by one of them, so a person typing one is not a request, an
 * answer or a verdict.
 */
import { requestOf, type Request, type RequestEntry } from "../../domain/work/request.ts";
import { actorOfUserType } from "./actor.ts";
import { requestFieldsOf } from "./request-fields.ts";
import { listComments, type Comment } from "./thread.ts";

/** One comment as a `RequestEntry`; a person's comment carries no tag, only its id. */
export function requestEntryOf(comment: Comment): RequestEntry {
  return requestEntryOfBody(comment.id, comment.body ?? "", actorOfUserType(comment.user?.type) === "person");
}

/** The same decoding for a comment already read as `{ id, body, isHuman }`. */
export function requestEntryOfBody(id: number, body: string, isHuman: boolean): RequestEntry {
  if (isHuman) return { id };
  return { id, ...requestFieldsOf(body) };
}

/** The newest request on the node's thread. Throws when the thread cannot be read. */
export function readRequest(repo: string, number: number | string): Request | undefined {
  return requestOf(listComments(repo, number).map(requestEntryOf));
}
