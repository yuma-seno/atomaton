/**
 * request-fields.ts — what one comment says about a request, as `requestOf` reads it.
 *
 * Apart from `request-thread.ts` because `thread.ts` hands it to the shaping as a reader, and
 * `request-thread.ts` imports `thread.ts`.
 */
import { acceptedAddressee, addresseeName } from "../../domain/work/addressee.ts";
import { parseCommentCommand } from "../../domain/work/comment-command.ts";
import type { RequestEntry } from "../../domain/work/request.ts";
import { agentResolver } from "../runner/agent-definitions.ts";
import { authorCanWrite } from "./author-can-write.ts";
import { AGENT_TAG, DISPATCH_TAG, DISPATCHES_TAG, ENDED_TAG, FROZEN_COMMAND_TAG, HANDOVER_TAG, HOLD_TAG, NEXT_ON_RED_TAG, NEXT_TAG, proseOnly, TOOK_TAG } from "./tags.ts";

/** Who wrote a comment: what decides which half of it can make a request. */
export interface RequestAuthor {
  readonly isHuman: boolean;
  readonly login?: string | undefined;
}

/** The agent a person's `/<agent>` line names, whether or not they may start it. */
export function commandNamedBy(body: string): string | undefined {
  const named = parseCommentCommand(proseOnly(body)).agent;
  // An unreadable roster turns nothing away: recording a request starts nothing, and
  // whoever starts one resolves the name again.
  const agent = acceptedAddressee(agentResolver()(named));
  return agent === undefined ? undefined : addresseeName(agent);
}

/**
 * What one comment says about a request: the fields of a `RequestEntry` but its id.
 *
 * A person's comment carries no tag; it makes a request by its `/<agent>` line, when the
 * name has a definition and the person may write to the repository -- otherwise a stranger's
 * comment would replace a wait that a run is coming for.
 */
export function requestFieldsOf(
  body: string,
  author: RequestAuthor = { isHuman: false },
  repo: string = process.env.GITHUB_REPOSITORY ?? "",
): Omit<RequestEntry, "id"> {
  if (author.isHuman) {
    const command = commandNamedBy(body);
    return command !== undefined && authorCanWrite(repo, author.login) ? { command } : {};
  }
  const agent = AGENT_TAG.readProse(body);
  const next = NEXT_TAG.readProse(body);
  const ended = ENDED_TAG.readProse(body);
  const nextOnRed = NEXT_ON_RED_TAG.readProse(body);
  const dispatches = DISPATCHES_TAG.readProse(body);
  const took = TOOK_TAG.readProse(body);
  const frozenCommand = FROZEN_COMMAND_TAG.readProse(body);
  const hold = HOLD_TAG.readProse(body);
  const handover = HANDOVER_TAG.readProse(body);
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
    ...(nextOnRed === undefined ? {} : { nextOnRed }),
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
    ...(DISPATCH_TAG.readProse(body) === undefined ? {} : { dispatches: true as const }),
    ...(dispatches?.kind === "comment" ? { dispatchedFor: dispatches.id } : {}),
    ...(took === undefined ? {} : { tookAsk: took.ask }),
    ...(frozenCommand === undefined ? {} : { frozenCommand }),
    ...(handover === undefined ? {} : { wrappedAsk: handover.ask }),
  };
}
