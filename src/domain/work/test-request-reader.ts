/**
 * Test support: the `request` reader a stubbed `TurnReaders` needs, derived from the same
 * stubs, so a fake thread's hand-off, ending and claim read as the request they stand for.
 */
import type { RequestEntry } from "./request.ts";
import type { TurnReaders } from "./thread.ts";

export function requestReaderOf(stubs: Omit<TurnReaders, "request" | "now">): TurnReaders["request"] {
  return (body, author) => {
    if (author.isHuman) {
      const command = stubs.requestedAgent(body);
      return command === "" ? {} : { command };
    }
    const ending = stubs.ending(body);
    const answers = stubs.answeredAsk(body) ?? 0;
    const dispatched = stubs.dispatches(body);
    const claim = stubs.claim(body);
    const wrapped = /^WRAPPED (\d+)/.exec(body);
    const ended: RequestEntry["ended"] =
      ending === "handed-off"
        ? { verb: "handoff", answers, to: "agent" }
        : ending === "waiting"
          ? { verb: "waiting", answers, to: "subtree" }
          : ending === "returned"
            ? { verb: "done", answers }
            : undefined;
    return {
      ...(ended === undefined ? {} : { ended }),
      ...(dispatched?.kind === "comment" ? { dispatchedFor: dispatched.id } : {}),
      ...(claim === undefined ? {} : { tookAsk: claim.ask }),
      ...(wrapped === null ? {} : { wrappedAsk: Number(wrapped[1]) }),
    };
  };
}
