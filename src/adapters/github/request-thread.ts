/**
 * request-thread.ts — read the request a node's thread currently holds, as `requestOf` folds it.
 *
 * Decodes each comment into a `RequestEntry` and nothing else: what a request is and how it
 * moves live in `domain/work/request.ts`. Every tag is written by the machinery or an agent,
 * so a person typing one says nothing by it; a person's `/<agent>` line is a request.
 */
import { requestOf, type Request, type RequestEntry } from "../../domain/work/request.ts";
import { actorOfUserType } from "./actor.ts";
import { requestFieldsOf } from "./request-fields.ts";
import { listComments, type Comment } from "./thread.ts";

/** One comment as a `RequestEntry`. `repo` is where a person's permission is asked about. */
export function requestEntryOfBody(id: number, body: string, isHuman: boolean, login?: string, repo?: string): RequestEntry {
  return { id, ...requestFieldsOf(body, { isHuman, login }, repo) };
}

/** The same for a comment as the listing carries it. */
export function requestEntryOf(comment: Comment): RequestEntry {
  return entryOfComment(comment);
}

export function entryOfComment(comment: Comment, repo?: string): RequestEntry {
  const isHuman = actorOfUserType(comment.user?.type) === "person";
  return requestEntryOfBody(comment.id, comment.body ?? "", isHuman, comment.user?.login, repo);
}

/** The newest request on the node's thread. Throws when the thread cannot be read. */
export function readRequest(repo: string, number: number | string, list = listComments): Request | undefined {
  return requestOf(list(repo, number).map((comment) => entryOfComment(comment, repo)));
}
