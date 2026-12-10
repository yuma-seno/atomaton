import { describe, expect, test } from "bun:test";
import {
  DEFAULT_HANDOFF_LIMIT,
  handoffLimitReached,
  handoffsSincePerson,
  resolveHandoffLimit,
  type ChainComment,
} from "./dispatch-chain.ts";
import { AGENT_TAG, isResultComment, LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";

/**
 * These replace `manage-dispatch-loop.test.ts`, which was green and testing
 * nothing.
 *
 * Three of its four cases passed `newEventCount = 0`, an input the workflow cannot
 * produce: the agent step only runs when `new_event_count != 0`, and when it does
 * not run the loop-control step is skipped with it. So the branch that advanced the
 * counter was covered and unreachable at once, and the limit never fired in a year
 * of runs.
 *
 * The lesson shapes these: every input here is a comment list of the shape
 * `repos/{repo}/issues/{n}/comments` actually returns, built from the real tag
 * writers rather than from hand-typed HTML comments. A case that cannot happen on
 * GitHub cannot be written without noticing.
 */
const person = (body = "looks good"): ChainComment => ({ actor: "person", body });
const agent = (name = "engineer"): ChainComment => ({
  actor: "machinery",
  body: `${AGENT_TAG.write(name)}\nDone. Handing off.`,
});
const machinery = (): ChainComment => ({
  actor: "machinery",
  body: `${LLM_CONTEXT_TAG.write("include")}\nAtomaton: CI concluded failure. Nobody was dispatched to fix it.`,
});
const operational = (): ChainComment => ({
  actor: "machinery",
  body: `${LLM_CONTEXT_TAG.write("exclude")}\nLabel added.`,
});

/**
 * The tally as `manage-dispatch-loop.ts` composes the reader.
 *
 * `isResultComment` is the ONE reading of "an agent's result comment" (`tags.ts`), and
 * it is what steps over a quotation, a fenced sample and a park. The caller hands the
 * domain shaped bodies, so the domain stays a pure function of what it is given -- but
 * the test asks the same question the caller does, rather than a second, looser one
 * (`AGENT_TAG.has` over a raw body) that would accept what the caller's reader refuses.
 */
const tally = (comments: ChainComment[]): number => handoffsSincePerson(comments, isResultComment);

describe("counting agent handoffs since a person last spoke", () => {
  test("an empty issue has no handoffs", () => {
    expect(tally([])).toBe(0);
  });

  /**
   * The case the old counter got wrong. engineer hands to reviewer, reviewer hands
   * back, and so on -- each one posting a result comment. The old reset read every
   * one of those as "something new happened" and started over, so this sequence
   * counted 0 forever.
   */
  test("an engineer/reviewer ping-pong accumulates", () => {
    const chain = [person("/engineer"), agent("engineer"), agent("reviewer"), agent("engineer"), agent("reviewer")];
    expect(tally(chain)).toBe(4);
  });

  test("a person's comment ends the walk and is not counted", () => {
    const chain = [agent("engineer"), agent("reviewer"), person("hold on"), agent("engineer")];
    expect(tally(chain), "only the run after the person's comment").toBe(1);
  });

  /**
   * The whole point of counting rather than storing: the tally is a property of the
   * issue, so a re-dispatch, a new workflow run or a lost session changes nothing.
   */
  test("only the newest unbroken run of agent comments counts", () => {
    const chain = [agent(), agent(), agent(), agent(), agent(), agent(), person("try again"), agent(), agent()];
    expect(tally(chain)).toBe(2);
  });

  /**
   * A bot comment that is not an agent result -- a machinery notice about CI, a
   * label notification -- neither counts nor resets. It is noise in the middle of a
   * chain, and treating it as a person's intervention is exactly the mistake that
   * made the old limit unreachable.
   */
  test("other bot comments neither count nor reset", () => {
    const chain = [person("/engineer"), agent("engineer"), machinery(), operational(), agent("engineer")];
    expect(tally(chain)).toBe(2);
  });

  /**
   * The only question this module asks of an author is the one `actor` answers, and
   * the direction is deliberate: the machinery read as a person resets the tally and
   * hides a runaway chain, while a person read as the machinery escalates early.
   * Uncertainty goes to the side that interrupts, which is why the reading itself —
   * every `user.type` that is not `"Bot"`, and every unreadable one, is a person —
   * lives at `adapters/github/actor.ts` and is pinned by its own test.
   */
  test("a person's comment on its own breaks the chain and a machinery one does not", () => {
    expect(tally([{ actor: "person", body: "something" }, agent(), agent()])).toBe(2);
    expect(tally([agent(), { actor: "person", body: "wait" }, agent()])).toBe(1);
    expect(tally([{ actor: "machinery", body: "something" }, agent(), agent()])).toBe(2);
  });

  /**
   * An agent comment carrying no tag cannot be told from anything else, so it does
   * not count. Erring low rather than high, the same direction as a failed read:
   * this bounds wasted model runs, and refusing to hand off on a doubtful reading
   * would stop work that is going fine.
   */
  test("an untagged bot comment does not count", () => {
    expect(tally([{ actor: "machinery", body: "no tag here" }, agent()])).toBe(1);
  });

  test("a missing body is not an agent comment", () => {
    expect(tally([{ actor: "machinery" }, agent()])).toBe(1);
  });

  /**
   * The guard's notice preserving a removed comment is a bot comment, and the removed
   * text inside it is VERBATIM -- if that text was an agent's result, it carries the
   * agent tag. Counting it would read the deleted comment as a handoff the notice's
   * own line says will not be acted on. The reader the caller composes excludes it.
   */
  test("a quotation of an agent result is not a handoff", () => {
    const notice: ChainComment = {
      actor: "machinery",
      body: [
        "<!-- atomaton:quotes=9 -->",
        "@octocat Your comment was removed because the ball is with an agent on this issue/PR.",
        "<details><summary>Your comment, as you wrote it</summary>",
        "",
        "```",
        AGENT_TAG.write("engineer"),
        "```",
        "",
        "</details>",
      ].join("\n"),
    };
    expect(tally([agent(), notice])).toBe(1);
    // And the unquoted equivalent, with the tag the caller's reader would read, is
    // what the composition exists to exclude.
    expect(tally([{ actor: "machinery", body: AGENT_TAG.write("engineer") }, agent()])).toBe(2);
  });
});

describe("when the chain has to stop", () => {
  test("the limit is inclusive: the handoff that would exceed it is the one refused", () => {
    expect(handoffLimitReached(4, 5)).toBe(false);
    expect(handoffLimitReached(5, 5)).toBe(true);
    expect(handoffLimitReached(6, 5)).toBe(true);
  });
});

describe("resolving the configured limit", () => {
  test("a usable value is taken", () => {
    expect(resolveHandoffLimit(12)).toBe(12);
    expect(resolveHandoffLimit("12"), "config.yaml read as unknown").toBe(12);
    expect(resolveHandoffLimit(7.9), "floored rather than refused").toBe(7);
  });

  /**
   * Same rule as every other limit here, and as `infra::timeouts` in atoma: zero
   * and nonsense mean the default. A repository that wants no automatic handoffs
   * turns `auto_triggers` off, which says so; `0` here would be a silent
   * "nothing may ever hand off" hidden in a number.
   */
  test("nothing usable means the default", () => {
    for (const raw of [undefined, null, 0, -3, "", "  ", "abc", NaN, Infinity, {}, []]) {
      expect(resolveHandoffLimit(raw), JSON.stringify(raw) ?? String(raw)).toBe(DEFAULT_HANDOFF_LIMIT);
    }
  });
});
