import { describe, expect, test } from "bun:test";
import type { AncestorSync } from "../../../adapters/github/ancestor-sync.ts";
import { readBaseSyncHolds, writeBaseSyncHold } from "../../../adapters/github/base-sync-hold.ts";
import { gateRun, type GateEffects } from "./base-sync-gate.ts";
import { wakeHeldChildren, type HoldComment, type WakeEffects } from "./wake-held-children.ts";

/**
 * A small world: the issue tree, each issue's thread, which branches follow what they
 * follow, and which merges would conflict. Both halves — the gate and the waker — run
 * against it, so the chain is shown as one sequence rather than two unit claims.
 */
class World {
  /** child → parent; 0 is a root. */
  parents = new Map<number, number>();
  threads = new Map<number, HoldComment[]>();
  /** Branches that already hold what they follow. */
  following = new Set<number>();
  /** Ancestors whose branch would conflict when the base comes in. */
  conflicting = new Set<number>();
  dispatched: { issue: number; agent: string; by: string; pr: number }[] = [];
  resolutionRequests: number[] = [];
  refuseDispatch = false;
  private nextId = 1;

  post(issue: number, body: string): boolean {
    const thread = this.threads.get(issue) ?? [];
    thread.push({ id: this.nextId++, body });
    this.threads.set(issue, thread);
    return true;
  }

  ancestorsTopDown(issue: number): number[] {
    const chain: number[] = [];
    for (let p = this.parents.get(issue) ?? 0; p !== 0; p = this.parents.get(p) ?? 0) chain.unshift(p);
    return chain;
  }

  /** What a run on `issue` does before its agent: the gate. Returns whether it was held. */
  runGate(issue: number, agent: string, by = ""): boolean {
    const sync = (): AncestorSync => {
      const at = this.ancestorsTopDown(issue).find((a) => this.conflicting.has(a));
      return at === undefined ? { kind: "synced", advanced: [] } : { kind: "held", at };
    };
    const fx: GateEffects = {
      sync,
      threadOf: (n) => (this.threads.get(n) ?? []).map((c) => c.body),
      comment: (n, body) => this.post(n, body),
      inFlight: () => false,
      requestResolution: (ancestor) => this.resolutionRequests.push(ancestor),
      validateOpenPullRequests: () => {},
      mentionFor: () => "",
      log: () => {},
    };
    return gateRun(fx, { issue, agent, dispatchedBy: by, ask: 0, runId: 1 }).held;
  }

  /** The waker's view of the world, at the end of a run on any node. */
  wake(node: number): number[] {
    const fx: WakeEffects = {
      childrenOf: (n) => [...this.parents].filter(([, p]) => p === n).map(([c]) => c),
      holdCommentsOf: (c) => (this.threads.get(c) ?? []).filter((x) => readBaseSyncHolds(x.body).length > 0),
      followsBase: (n) => this.following.has(n),
      rewrite: (id, body) => {
        for (const thread of this.threads.values()) {
          const at = thread.findIndex((c) => c.id === id);
          if (at >= 0) thread[at] = { id, body };
        }
        return true;
      },
      redispatch: (issue, agent, by, pr) => {
        if (this.refuseDispatch) return false;
        this.dispatched.push({ issue, agent, by, pr });
        return true;
      },
      log: () => {},
    };
    return wakeHeldChildren(fx, node);
  }

  /** An engineer resolved the conflict on `issue`: its branch now follows. */
  resolve(issue: number): void {
    this.conflicting.delete(issue);
    this.following.add(issue);
  }

  holdsOn(issue: number): number {
    return (this.threads.get(issue) ?? []).reduce((n, c) => n + readBaseSyncHolds(c.body).length, 0);
  }
}

function tree(): World {
  const world = new World();
  world.parents.set(20, 10).set(30, 20).set(10, 0);
  return world;
}

describe("waking held children", () => {
  test("a node that follows its base wakes the held child as the recorded agent, and the record is gone", () => {
    const world = tree();
    world.post(30, `${writeBaseSyncHold({ on: 20, agent: "engineer", by: "atomaton" })}\nAtomaton: on hold.`);
    world.following.add(20);

    expect(world.wake(20)).toEqual([30]);
    expect(world.dispatched).toEqual([{ issue: 30, agent: "engineer", by: "atomaton", pr: 0 }]);
    expect(world.holdsOn(30)).toBe(0);
    expect(world.threads.get(30)![0]!.body).toBe("Atomaton: on hold.");
  });

  test("a hold left by a pull request run wakes the agent on that pull request", () => {
    const world = tree();
    world.post(30, `${writeBaseSyncHold({ on: 20, agent: "engineer", by: "", pr: 77 })}\nAtomaton: on hold.`);
    world.following.add(20);

    expect(world.wake(20)).toEqual([30]);
    expect(world.dispatched).toEqual([{ issue: 30, agent: "engineer", by: "", pr: 77 }]);
    expect(world.holdsOn(30)).toBe(0);
  });

  test("a node that does not follow its base wakes nobody and leaves the record", () => {
    const world = tree();
    world.post(30, writeBaseSyncHold({ on: 20, agent: "engineer", by: "" }));

    expect(world.wake(20)).toEqual([]);
    expect(world.dispatched).toEqual([]);
    expect(world.holdsOn(30)).toBe(1);
  });

  test("a child without a record is not touched", () => {
    const world = tree();
    world.post(30, "Atomaton: some other comment");
    world.following.add(20);

    expect(world.wake(20)).toEqual([]);
    expect(world.dispatched).toEqual([]);
  });

  test("a second run ending on the node finds no record, so the child is woken once", () => {
    const world = tree();
    world.post(30, writeBaseSyncHold({ on: 20, agent: "engineer", by: "" }));
    world.following.add(20);

    world.wake(20);
    world.wake(20);
    expect(world.dispatched).toHaveLength(1);
  });

  test("a refused dispatch puts the record back, so the hold is not lost", () => {
    const world = tree();
    world.post(30, `${writeBaseSyncHold({ on: 20, agent: "engineer", by: "" })}\nnote`);
    world.following.add(20);
    world.refuseDispatch = true;

    expect(world.wake(20)).toEqual([]);
    expect(world.holdsOn(30)).toBe(1);
    world.refuseDispatch = false;
    expect(world.wake(20)).toEqual([30]);
  });

  test("a node whose branch state cannot be read wakes nobody", () => {
    const world = tree();
    world.post(30, writeBaseSyncHold({ on: 20, agent: "engineer", by: "" }));
    const fx: WakeEffects = {
      childrenOf: () => [30],
      holdCommentsOf: () => world.threads.get(30),
      followsBase: () => undefined,
      rewrite: () => true,
      redispatch: () => true,
      log: () => {},
    };
    expect(wakeHeldChildren(fx, 20)).toEqual([]);
  });
});

describe("conflict, hold, resolution, wake", () => {
  test("the grandparent's conflict holds the parent, and resolving it wakes the parent and then the child", () => {
    const world = tree();
    world.conflicting.add(10);

    // The parent's run is held on the grandparent, which is asked once.
    expect(world.runGate(20, "engineer", "atomaton")).toBe(true);
    expect(world.resolutionRequests).toEqual([10]);
    expect(world.holdsOn(20)).toBe(1);

    // The grandparent is still conflicting: its run ending wakes nobody.
    expect(world.wake(10)).toEqual([]);

    // The engineer resolves it; its run ends, and the parent is started again.
    world.resolve(10);
    expect(world.wake(10)).toEqual([20]);
    expect(world.dispatched).toEqual([{ issue: 20, agent: "engineer", by: "atomaton", pr: 0 }]);
    expect(world.holdsOn(20)).toBe(0);

    // The re-dispatched run passes the gate this time, does its work, and brings its
    // own branch up; the child, held on the parent in the meantime, is next.
    expect(world.runGate(20, "engineer", "atomaton")).toBe(false);
    world.following.add(20);
    expect(world.runGate(30, "engineer", "atomaton")).toBe(false);
  });

  test("a child held on its parent's conflict is woken when the parent's run ends resolved", () => {
    const world = tree();
    world.conflicting.add(20);

    expect(world.runGate(30, "engineer", "atomaton")).toBe(true);
    expect(world.resolutionRequests).toEqual([20]);
    expect(world.wake(20)).toEqual([]);

    world.resolve(20);
    expect(world.wake(20)).toEqual([30]);
    expect(world.holdsOn(30)).toBe(0);
    // Dispatched again, the child is gated afresh and now runs.
    expect(world.runGate(30, "engineer", "atomaton")).toBe(false);
  });

  test("the whole chain: grandparent conflict, parent held, child held, then each woken in turn", () => {
    const world = tree();
    world.conflicting.add(10);

    expect(world.runGate(20, "engineer", "atomaton")).toBe(true);
    expect(world.runGate(30, "engineer", "atomaton")).toBe(true);
    expect(world.holdsOn(20)).toBe(1);
    expect(world.holdsOn(30)).toBe(1);

    world.resolve(10);
    expect(world.wake(10)).toEqual([20]);
    expect(world.dispatched.map((d) => d.issue)).toEqual([20]);

    // The parent's re-run passes the gate; its branch follows; its run's end wakes the child.
    expect(world.runGate(20, "engineer", "atomaton")).toBe(false);
    world.following.add(20);
    expect(world.wake(20)).toEqual([30]);
    expect(world.dispatched.map((d) => d.issue)).toEqual([20, 30]);
    expect(world.holdsOn(30)).toBe(0);
    expect(world.runGate(30, "engineer", "atomaton")).toBe(false);
  });
});
