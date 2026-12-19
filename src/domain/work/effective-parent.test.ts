import { describe, expect, test } from "bun:test";
import { effectiveParent, type ParentLinkEvent } from "./effective-parent.ts";

const BOT = "github-actions[bot]";
const C = 10;
const P = 1;
const Q = 2;

function ev(kind: "added" | "removed", parent: number, at: string, actor = "alice"): ParentLinkEvent {
  return { kind, child: C, parent, at, actor };
}
const started = (entries: [number, string][]) => new Map(entries);
const NONE = started([]);

describe("effectiveParent", () => {
  test("a person's link before anything started is effective", () => {
    expect(effectiveParent([ev("added", P, "2026-01-01T00:00:00Z")], C, NONE, BOT)).toBe(P);
  });

  test("a person's link after the parent started is ignored", () => {
    const s = started([[P, "2026-01-01T00:00:00Z"]]);
    expect(effectiveParent([ev("added", P, "2026-01-02T00:00:00Z")], C, s, BOT)).toBeUndefined();
  });

  test("a person's link after the child started is ignored", () => {
    const s = started([[C, "2026-01-01T00:00:00Z"]]);
    expect(effectiveParent([ev("added", P, "2026-01-02T00:00:00Z")], C, s, BOT)).toBeUndefined();
  });

  test("a person's removal after start is ignored, so the parent stays", () => {
    const s = started([[P, "2026-01-02T00:00:00Z"]]);
    const events = [ev("added", P, "2026-01-01T00:00:00Z", BOT), ev("removed", P, "2026-01-03T00:00:00Z")];
    expect(effectiveParent(events, C, s, BOT)).toBe(P);
  });

  test("the bot's link is effective even after start", () => {
    const s = started([[P, "2026-01-01T00:00:00Z"], [C, "2026-01-01T00:00:00Z"]]);
    expect(effectiveParent([ev("added", P, "2026-02-01T00:00:00Z", BOT)], C, s, BOT)).toBe(P);
  });

  test("a person's link at exactly the start time counts as started, so is ignored", () => {
    const s = started([[P, "2026-01-01T00:00:00Z"]]);
    expect(effectiveParent([ev("added", P, "2026-01-01T00:00:00Z")], C, s, BOT)).toBeUndefined();
  });

  test("a move away from a started parent is ignored", () => {
    const s = started([[P, "2026-01-02T00:00:00Z"]]);
    const events = [
      ev("added", P, "2026-01-01T00:00:00Z"),
      ev("removed", P, "2026-01-03T00:00:00Z"),
      ev("added", Q, "2026-01-03T00:00:00Z"),
    ];
    // The removal involves started P and is dropped; the add under unstarted Q still applies.
    expect(effectiveParent(events, C, s, BOT)).toBe(Q);
  });

  test("a move between unstarted parents is effective", () => {
    const events = [
      ev("added", P, "2026-01-01T00:00:00Z"),
      ev("removed", P, "2026-01-02T00:00:00Z"),
      ev("added", Q, "2026-01-02T00:00:00Z"),
    ];
    expect(effectiveParent(events, C, NONE, BOT)).toBe(Q);
  });

  test("remove then re-add replays in time order, whatever order the input is in", () => {
    const events = [
      ev("added", P, "2026-01-03T00:00:00Z"),
      ev("added", P, "2026-01-01T00:00:00Z"),
      ev("removed", P, "2026-01-02T00:00:00Z"),
    ];
    expect(effectiveParent(events, C, NONE, BOT)).toBe(P);
  });

  test("an effective removal leaves the child under nobody", () => {
    const events = [ev("added", P, "2026-01-01T00:00:00Z"), ev("removed", P, "2026-01-02T00:00:00Z")];
    expect(effectiveParent(events, C, NONE, BOT)).toBeUndefined();
  });

  test("events for other children are not read", () => {
    const other: ParentLinkEvent = { ...ev("added", Q, "2026-01-01T00:00:00Z"), child: 99 };
    expect(effectiveParent([other], C, NONE, BOT)).toBeUndefined();
  });
});
