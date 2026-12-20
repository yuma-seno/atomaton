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
import { commentOn } from "./comments.ts";
import { AGENT_TAG, DISPATCHES_TAG, ENDED_TAG, NEXT_TAG, RED_VERDICT_TAG, TOOK_TAG } from "./tags.ts";
import { listComments, type Comment } from "./thread.ts";

/** One comment as a `RequestEntry`; a person's comment carries no tag, only its id. */
export function requestEntryOf(comment: Comment): RequestEntry {
  const id = comment.id;
  if (actorOfUserType(comment.user?.type) === "person") return { id };
  const body = comment.body ?? "";
  const agent = AGENT_TAG.readProse(body);
  const next = NEXT_TAG.readProse(body);
  const ended = ENDED_TAG.readProse(body);
  const dispatches = DISPATCHES_TAG.readProse(body);
  const took = TOOK_TAG.readProse(body);
  const red = RED_VERDICT_TAG.readProse(body);
  return {
    id,
    ...(agent === undefined ? {} : { agent }),
    ...(next === undefined ? {} : { next }),
    ...(ended === undefined
      ? {}
      : {
          ended: {
            verb: ended.verb,
            answers: ended.answers,
            ...(ended.to === undefined ? {} : { to: ended.to }),
            ...(ended.checksSha === undefined ? {} : { checksSha: ended.checksSha }),
          },
        }),
    ...(dispatches?.kind === "comment" ? { dispatchedFor: dispatches.id } : {}),
    ...(took === undefined ? {} : { tookAsk: took.ask }),
    ...(red === undefined ? {} : { redAnswers: red.answers }),
  };
}

/** The newest request on the node's thread. Throws when the thread cannot be read. */
export function readRequest(repo: string, number: number | string): Request | undefined {
  return requestOf(listComments(repo, number).map(requestEntryOf));
}

/** Say that a red validation gave the request back. Whether it landed is the answer. */
export function postRedVerdict(repo: string, number: number | string, ask: number): boolean {
  return commentOn(
    repo,
    number,
    `${RED_VERDICT_TAG.write({ answers: ask })}\nCI failed on the commit this request was waiting for, so it goes back to the agent that made it.`,
  );
}
