import { describe, expect, test } from "bun:test";
import { startBlocker, type ChainNode } from "./start-blocker.ts";

const open = (number: number, stopAt?: number): ChainNode => ({
  number,
  read: true,
  kind: "issue",
  state: "open",
  ...(stopAt === undefined ? {} : { stops: [{ at: stopAt }] }),
});
const ended = (number: number, state: "closed" | "merged"): ChainNode => ({ number, read: true, kind: "issue", state });
const unread = (number: number): ChainNode => ({ number, read: false, of: "state", why: "502" });

/** self = 3, parent = 2, grandparent = 1. */
const chainWith = (at: 3 | 2 | 1, node: (n: number) => ChainNode): ChainNode[] =>
  [3, 2, 1].map((n) => (n === at ? node(n) : open(n)));

describe("startBlocker", () => {
  test("an all-open chain is clear", () => {
    expect(startBlocker([open(3), open(2), open(1)], 0)).toEqual({ kind: "clear" });
  });

  for (const at of [3, 2, 1] as const) {
    describe(`node #${at}`, () => {
      test("closed blocks", () => {
        expect(startBlocker(chainWith(at, (n) => ended(n, "closed")), 0)).toEqual({ kind: "blocked", node: at, reason: "closed", toOpen: [at] });
      });
      test("merged blocks", () => {
        expect(startBlocker(chainWith(at, (n) => ended(n, "merged")), 0)).toEqual({ kind: "blocked", node: at, reason: "merged" });
      });
      test("a stop newer than since blocks", () => {
        expect(startBlocker(chainWith(at, (n) => open(n, 200)), 100)).toEqual({ kind: "blocked", node: at, reason: "stopped" });
      });
      test("a stop older than since does not", () => {
        expect(startBlocker(chainWith(at, (n) => open(n, 50)), 100)).toEqual({ kind: "clear" });
      });
      test("an unreadable node is reported, not ignored", () => {
        expect(startBlocker(chainWith(at, unread), 0)).toEqual({ kind: "unreadable", node: at, of: "state", why: "502" });
      });
    });
  }

  test("a machinery start (-Infinity) is held by any standing stop", () => {
    expect(startBlocker([open(3), open(2, 1)], Number.NEGATIVE_INFINITY)).toEqual({ kind: "blocked", node: 2, reason: "stopped" });
  });

  test("a node that blocks wins over one that could not be read", () => {
    expect(startBlocker([unread(3), ended(2, "closed")], 0)).toEqual({ kind: "blocked", node: 2, reason: "closed", toOpen: [2] });
  });
});
