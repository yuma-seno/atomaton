/**
 * request-fields.ts — what one machinery comment says about a request, as `requestOf` reads it.
 *
 * Apart from `request-thread.ts` because `thread.ts` hands it to the shaping as a reader, and
 * `request-thread.ts` imports `thread.ts`.
 */
import type { RequestEntry } from "../../domain/work/request.ts";
import { AGENT_TAG, DISPATCHES_TAG, ENDED_TAG, HOLD_TAG, NEXT_TAG, RED_VERDICT_TAG, TOOK_TAG } from "./tags.ts";

/** What a machinery body says about a request: the fields of a `RequestEntry` but its id. */
export function requestFieldsOf(body: string): Omit<RequestEntry, "id"> {
  const agent = AGENT_TAG.readProse(body);
  const next = NEXT_TAG.readProse(body);
  const ended = ENDED_TAG.readProse(body);
  const dispatches = DISPATCHES_TAG.readProse(body);
  const took = TOOK_TAG.readProse(body);
  const red = RED_VERDICT_TAG.readProse(body);
  const hold = HOLD_TAG.readProse(body);
  // Kept because `create_pr` used to write its request inside the hold (`next=`, `from=`): a
  // pull request still waiting for CI at the upgrade has no other record of its reviewer.
  // Delete this, with `HOLD_TAG`'s `next` and `from`, once no thread holds a hold with `next=`.
  const review: RequestEntry["ended"] =
    hold?.head !== undefined && hold.next !== undefined
      ? { verb: "waiting", answers: 0, to: "agent", checksSha: hold.head }
      : undefined;
  const sender = agent ?? hold?.from;
  const addressee = next ?? hold?.next;
  return {
    ...(sender === undefined ? {} : { agent: sender }),
    ...(addressee === undefined ? {} : { next: addressee }),
    ...(ended !== undefined
      ? {
          ended: {
            verb: ended.verb,
            answers: ended.answers,
            ...(ended.to === undefined ? {} : { to: ended.to }),
            ...(ended.checksSha === undefined ? {} : { checksSha: ended.checksSha }),
          },
        }
      : review === undefined
        ? {}
        : { ended: review }),
    ...(dispatches?.kind === "comment" ? { dispatchedFor: dispatches.id } : {}),
    ...(took === undefined ? {} : { tookAsk: took.ask }),
    ...(red === undefined ? {} : { redAnswers: red.answers }),
  };
}
