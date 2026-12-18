import { describe, expect, test } from "bun:test";
import { lastTurnText, type Session } from "./session.ts";

const user = { role: "user", content: "go" };
const says = (content: string) => ({ role: "assistant", content });
const calls = (content: string) => ({ role: "assistant", content, tool_calls: [{ id: "1" }] });
const tool = { role: "tool", content: "ok" };

describe("lastTurnText", () => {
  test("only this turn's last body is returned, not the earlier replies before the boundary", () => {
    const s: Session = { messages: [says("first reply"), user, says("second reply"), user, tool, says("now")] };
    expect(lastTurnText(s, 4)).toBe("now");
  });

  test("a turn with no assistant body is empty and does not pick up an earlier reply", () => {
    expect(lastTurnText({ messages: [says("old"), user, tool] }, 2)).toBeUndefined();
    expect(lastTurnText({ messages: [says("old")] }, 1)).toBeUndefined();
    expect(lastTurnText({ messages: [says("old"), user, says("  ")] }, 2)).toBeUndefined();
  });

  test("a last assistant message with tool calls is empty", () => {
    expect(lastTurnText({ messages: [user, calls("closing")] }, 0)).toBeUndefined();
  });

  test("compaction below the boundary falls back to the last assistant message", () => {
    expect(lastTurnText({ messages: [user, says("summary-era reply")] }, 10)).toBe("summary-era reply");
  });

  test("compaction below the boundary does not return the previous turn's reply when this turn said nothing", () => {
    const s: Session = { messages: [user, says("previous turn reply"), user, tool] };
    expect(lastTurnText(s, 10, "previous turn reply")).toBeUndefined();
  });

  test("compaction below the boundary still returns this turn's new reply", () => {
    const s: Session = { messages: [user, says("previous turn reply"), user, says("new reply")] };
    expect(lastTurnText(s, 10, "previous turn reply")).toBe("new reply");
  });

  test("without compaction, a new reply identical to the previous one is still returned", () => {
    const s: Session = { messages: [user, says("same"), user, says("same")] };
    expect(lastTurnText(s, 2, "same")).toBe("same");
  });

  test("no session is empty", () => {
    expect(lastTurnText(undefined, 0)).toBeUndefined();
  });
});
