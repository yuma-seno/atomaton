import { describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  importable,
  nodeThreadRule,
  removeTemp,
  runWithFakeGh,
  type FakeGhRule,
  type NodeThreadComment,
} from "../../entrypoints/machinery/testing/harness.ts";

const HEAD = "a".repeat(40);
const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const bot = (id: number, body: string, minutes = 5): NodeThreadComment => ({
  id,
  body,
  user: { login: "github-actions[bot]", type: "Bot" },
  created_at: ago(minutes),
});
const person = (id: number, body: string, minutes = 5): NodeThreadComment => ({
  id,
  body,
  user: { login: "owner", type: "User" },
  created_at: ago(minutes),
});
const HOLD = `<!-- atomaton:hold=validation head=${HEAD} next=reviewer -->\nAtomaton: CI is running.`;
const CLAIM = "<!-- atomaton:took=1 run=7 -->";

/** `restand` on #7 in a subprocess, with what it asked GitHub. */
function restandWith(rules: FakeGhRule[], options: { before?: number; endingRun?: number } = {}, asking = 500) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-restand-"));
  const shim = join(dir, "restand.ts");
  writeFileSync(
    shim,
    `import { restand } from "${importable(join(import.meta.dir, "node-snapshot.ts"))}";
console.log(JSON.stringify(restand("owner/repo", 7, ${JSON.stringify(options)})));\n`,
  );
  try {
    const run = runWithFakeGh(shim, [], { env: { GITHUB_RUN_ID: String(asking) }, rules });
    expect(run.status).toBe(0);
    return { standing: JSON.parse(run.stdout), calls: run.ghCalls.map((argv) => argv.join(" ")) };
  } finally {
    removeTemp(dir);
  }
}

const settled = (turn: object, due: object = { kind: "nothing" }) => ({ kind: "settled", turn, due, fresh: true });
const runStatus = (id: number, status: string): FakeGhRule => ({
  match: [`repos/owner/repo/actions/runs/${id}`],
  stdout: JSON.stringify({ status, conclusion: status === "completed" ? "success" : "", created_at: ago(5) }),
});
const runsSince = (...runs: object[]): FakeGhRule => ({
  match: ["actions/runs?created="],
  stdout: JSON.stringify({ workflow_runs: runs }),
});
const canWrite: FakeGhRule = { match: ["collaborators/owner/permission"], stdout: "write" };
const PR = { pullRequest: { head: HEAD, base: "main" } };

describe("restand", () => {
  test("an idle node is one read", () => {
    const { standing, calls } = restandWith([nodeThreadRule(7, [person(1, "a note")])]);
    expect(standing).toEqual(settled({ holder: "person" }));
    expect(calls).toHaveLength(1);
  });

  test("a claim adds the read of its run alone", () => {
    const { standing, calls } = restandWith([
      nodeThreadRule(7, [bot(1, "<!-- atomaton:dispatch=engineer -->"), bot(2, CLAIM)]),
      runStatus(7, "in_progress"),
    ]);
    expect(standing).toEqual(settled({ holder: "machine", on: "run" }));
    expect(calls).toHaveLength(2);
  });

  test("a claim whose run is over holds nothing", () => {
    const { standing } = restandWith([
      nodeThreadRule(7, [bot(1, "<!-- atomaton:dispatch=engineer -->"), bot(2, CLAIM)]),
      runStatus(7, "completed"),
    ]);
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
  });

  test("a claim's run that cannot be read is unreadable", () => {
    const { standing } = restandWith([
      nodeThreadRule(7, [bot(1, "<!-- atomaton:dispatch=engineer -->"), bot(2, CLAIM)]),
      { match: ["actions/runs/7"], code: 1 },
    ]);
    expect(standing.kind).toBe("unreadable");
    expect(standing.why).not.toBe("");
  });

  test("a thread that cannot be read is unreadable", () => {
    const { standing } = restandWith([{ match: ["graphql", "NodeThread"], code: 1 }]);
    expect(standing.kind).toBe("unreadable");
    expect(standing.why).not.toBe("");
  });

  test("a command from a writer is waiting to start", () => {
    const { standing, calls } = restandWith([nodeThreadRule(7, [person(1, "/engineer", 0)]), canWrite]);
    expect(standing).toEqual(settled({ holder: "machine", on: "start" }));
    expect(calls).toHaveLength(2);
  });

  test("an older request reads the runs since it in one call", () => {
    const { standing, calls } = restandWith([
      nodeThreadRule(7, [person(1, "/engineer", 120)]),
      canWrite,
      runsSince(
        { id: 500, display_title: "#7", status: "in_progress", created_at: ago(1), path: ".github/workflows/atomaton-manual-comment.yml" },
      ),
    ]);
    // The run asking is not the run asked for.
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
    expect(calls).toHaveLength(3);
  });

  test("a skipped run does not stand in the way of a restart", () => {
    const skipped = (id: number, workflow: string) => ({
      id,
      display_title: "#7",
      status: "completed",
      conclusion: "skipped",
      created_at: ago(1),
      path: `.github/workflows/${workflow}`,
    });
    const { standing } = restandWith([
      nodeThreadRule(7, [person(1, "/engineer", 120)]),
      canWrite,
      runsSince(skipped(8, "atomaton-manual-comment.yml"), skipped(9, "atomaton-entry.yml")),
    ]);
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
  });

  test("a queued run since the request is coming", () => {
    const { standing } = restandWith([
      nodeThreadRule(7, [person(1, "/engineer", 120)]),
      canWrite,
      runsSince({ id: 8, display_title: "#7", status: "queued", created_at: ago(1), path: ".github/workflows/atomaton-runner.yml" }),
    ]);
    expect(standing).toEqual(settled({ holder: "machine", on: "start" }));
  });

  test("a pull request's wait for CI, with the queue and head from the one read", () => {
    const { standing, calls } = restandWith([nodeThreadRule(7, [bot(1, HOLD, 0)], PR)]);
    expect(standing).toEqual(settled({ holder: "machine", on: "checks" }));
    expect(calls).toHaveLength(1);
  });

  test("a queue record under a bot's GraphQL login is honoured", () => {
    const entered = `<!-- atomaton:queue=entered at=1 head=${HEAD} base=main -->\nAtomaton: queued.`;
    const { standing } = restandWith([nodeThreadRule(7, [bot(1, entered)], PR)]);
    expect(standing).toEqual(settled({ holder: "machine", on: "checks" }));
  });

  test("an issue whose child launch waits for CI", () => {
    const record = `<!-- atomaton:launch-gate=g1 sha=${HEAD} by=atomaton reds=0 tasks=12:engineer -->\nAtomaton: held.`;
    const waiting = "<!-- atomaton:ended=waiting answers=1 run=7 -->";
    const { standing } = restandWith([nodeThreadRule(7, [bot(1, CLAIM), bot(2, record), bot(3, waiting)])]);
    expect(standing).toEqual(settled({ holder: "machine", on: "checks" }));
  });

  test("a queued run with no jobs is not coming", () => {
    const { standing } = restandWith([
      nodeThreadRule(7, [person(1, "/engineer", 120)]),
      canWrite,
      runsSince({ id: 8, display_title: "#7", status: "queued", created_at: ago(30), path: ".github/workflows/atomaton-runner.yml" }),
      { match: ["actions/runs/8/jobs"], stdout: JSON.stringify({ total_count: 0, jobs: [] }) },
    ]);
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
  });

  test("a closed node with leftover requests is a person's, in one read", () => {
    const { standing, calls } = restandWith([nodeThreadRule(7, [bot(1, "<!-- atomaton:dispatch=atomaton -->")], { closed: true })]);
    expect(standing).toEqual(settled({ holder: "person" }));
    expect(calls).toHaveLength(1);
  });

  test("comments from the named one on are not judged", () => {
    const { standing } = restandWith([nodeThreadRule(7, [person(1, "a note"), person(2, "/engineer", 0)]), canWrite], { before: 2 });
    expect(standing).toEqual(settled({ holder: "person" }));
  });
});

/** A run's own ending is handled from inside it, while GitHub still lists it as running. */
describe("restand for a run that is ending", () => {
  const ownRun = {
    id: 7,
    path: ".github/workflows/atomaton-runner.yml",
    display_title: "engineer on #7",
    status: "in_progress",
    created_at: ago(0),
  };

  test("the claim of the ending run holds nothing", () => {
    const { standing, calls } = restandWith(
      [nodeThreadRule(7, [bot(1, "<!-- atomaton:dispatch=engineer -->"), bot(2, CLAIM)]), runStatus(7, "in_progress")],
      { endingRun: 7 },
      7,
    );
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
    expect(calls).toHaveLength(1);
  });

  test("a request the ending run never claimed is a person's", () => {
    const { standing, calls } = restandWith(
      [nodeThreadRule(7, [person(1, "/engineer", 10)]), canWrite, runsSince(ownRun)],
      { endingRun: 7 },
      7,
    );
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
    expect(calls).toHaveLength(3);
  });

  test("a run that ends within the grace for an unlisted run does not wait for itself", () => {
    const { standing } = restandWith(
      [nodeThreadRule(7, [person(1, "/engineer", 0)]), canWrite, runsSince(ownRun)],
      { endingRun: 7 },
      7,
    );
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
  });

  test("a request written as the ending run finishes still waits for its own run", () => {
    const { standing } = restandWith(
      [nodeThreadRule(7, [person(1, "/engineer", 0)]), canWrite, runsSince({ ...ownRun, id: 8, status: "completed" })],
      { endingRun: 7 },
      7,
    );
    expect(standing).toEqual(settled({ holder: "machine", on: "start" }));
  });
});
