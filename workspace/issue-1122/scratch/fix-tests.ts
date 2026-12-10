import { readFileSync, writeFileSync } from "node:fs";

const path = "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/decide-turn-ending.test.ts";
let body = readFileSync(path, "utf8");

function replaceOnce(old: string, next: string): void {
  const at = body.indexOf(old);
  if (at < 0) throw new Error(`not found:\n${old}`);
  if (body.indexOf(old, at + 1) >= 0) throw new Error(`found more than once:\n${old}`);
  body = body.slice(0, at) + next + body.slice(at + old.length);
}

// The fixture nothing uses once its test goes.
replaceOnce(
  `const noRun = { match: ["run", "list", "atomaton-runner.yml"], stdout: "[]" };\n`,
  "",
);

replaceOnce(
  `    test("a failed outcome releases the guard, whatever the thread says", () => {
      const r = run(["--outcome", "failure"], [thread(result("handoff", { next: "engineer" }))]);
      expect(r.status).toBe(0);
      expect(r.out.ended).toBe("failed");
      expect(r.out.should_release).toBe("true");
      expect(r.out.dispatch_to, "a failed run's message is a fragment, not a hand-off").toBe("");
`,
  `    test("a failed outcome is \`failed\`, whatever the thread says", () => {
      const r = run(["--outcome", "failure"], [thread(result("handoff", { next: "engineer" }))]);
      expect(r.status).toBe(0);
      expect(r.out.ended).toBe("failed");
      expect(r.out.dispatch_to, "a failed run's message is a fragment, not a hand-off").toBe("");
`,
);

replaceOnce(
  `    test("a run that said nothing is published as such, and releases", () => {
      const r = run(["--outcome", "success", "--reported", "false"], [thread()]);
      expect(r.out.ended).toBe("no-report");
      expect(r.out.should_release).toBe("true");
    });
`,
  `    test("a run that said nothing is published as such", () => {
      const r = run(["--outcome", "success", "--reported", "false"], [thread()]);
      expect(r.out.ended).toBe("no-report");
    });
`,
);

replaceOnce(
  `    /** A person stopping it releases the guard: the node is theirs to comment on. */
    test("a stopped run hands back, even with a run on its way", () => {
      const r = run(["--outcome", "success", "--ended-because", "stopped"], [thread(asking), liveRun("in_progress")]);
      expect(r.out.ended).toBe("stopped");
      expect(r.out.should_release).toBe("true");
    });

    test("a run that reached its limit releases even mid-chain", () => {
      const r = run(["--outcome", "success", "--ended-because", "runtime"], [thread(asking), liveRun("in_progress")]);
      expect(r.out.should_release).toBe("true");
    });
`,
  `    /** A person's stop outranks a run on its way: the ending is the stop. */
    test("a stopped run is \`stopped\`, even with a run on its way", () => {
      const r = run(["--outcome", "success", "--ended-because", "stopped"], [thread(asking), liveRun("in_progress")]);
      expect(r.out.ended).toBe("stopped");
    });
`,
);

replaceOnce(
  `      expect(r.out.ended).toBe("handed-off");
      expect(r.out.dispatch_to).toBe("engineer");
      expect(r.out.should_release).toBe("false");
    });
`,
  `      expect(r.out.ended).toBe("handed-off");
      expect(r.out.dispatch_to).toBe("engineer");
    });
`,
);

replaceOnce(
  `      expect(r.out.dispatch_to).toBe("");
      expect(r.out.should_release).toBe("true");
    });

    test("an ending that named nobody dispatches nobody", () => {
`,
  `      expect(r.out.dispatch_to).toBe("");
    });

    test("an ending that named nobody dispatches nobody", () => {
`,
);

replaceOnce(
  `      expect(r.out.chain_over_to).toBe("engineer");
      expect(r.out.should_release).toBe("true");
`,
  `      expect(r.out.chain_over_to).toBe("engineer");
`,
);

replaceOnce(
  `      expect(r.out.ended, "a run on another node is not a hand-off here (#449)").toBe("finished");
      expect(r.out.should_release).toBe("false");
      expect(r.out.dispatch_to).toBe("");
`,
  `      expect(r.out.ended, "a run on another node is not a hand-off here (#449)").toBe("finished");
      expect(r.out.dispatch_to).toBe("");
`,
);

replaceOnce(
  `    test("an ask nothing has taken up, with no run listed, is nothing coming", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(asking), noRun]);
      expect(r.out.should_release).toBe("true");
    });

    /** "Nobody could tell" is not "nothing is coming" (#1105): the direction is the hold. */
    test("a listing that could not be read holds instead of handing back", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(asking), runListingRefused]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.should_release).toBe("false");
    });

    test("a thread that asks nothing holds nothing", () => {
      expect(run(["--outcome", "success", "--reported", "true"], [thread(), liveRun("queued")]).out.should_release).toBe("true");
    });
`,
  `    /** "Nobody could tell" is not "nothing is coming" (#1105): the ending is still the run's own. */
    test("a listing that could not be read does not change the ending", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(asking), runListingRefused]);
      expect(r.out.ended).toBe("finished");
    });
`,
);

replaceOnce(
  `    test("work open under the node keeps the guard", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), childrenOpen(2)]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.should_release).toBe("false");
      expect(r.out.held_by_open_work).toBe("true");
    });
`,
  `    test("work open under the node keeps the guard", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), childrenOpen(2)]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.held_by_open_work).toBe("true");
    });
`,
);

replaceOnce(
  `    test("a tree nobody could read parks, and releases nothing", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), treeRefused]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.should_release).toBe("false");
      expect(r.out.held_by_open_work).toBe("true");
    });
`,
  `    test("a tree nobody could read parks, and holds the node", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), treeRefused]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.held_by_open_work).toBe("true");
    });
`,
);

replaceOnce(
  `      expect(r.out.dispatch_to).toBe("engineer");
      expect(r.out.should_release).toBe("false");
      expect(r.out.held_by_open_work).toBe("true");
`,
  `      expect(r.out.dispatch_to).toBe("engineer");
      expect(r.out.held_by_open_work).toBe("true");
`,
);

replaceOnce(
  `      expect(r.out.ended).toBe("awaiting-checks");
      expect(r.out.arm_checks).toBe("true");
      expect(r.out.should_release).toBe("false");
`,
  `      expect(r.out.ended).toBe("awaiting-checks");
      expect(r.out.arm_checks).toBe("true");
`,
);

replaceOnce(
  `      expect(r.out.ended).toBe("finished");
      expect(r.out.arm_checks).toBe("false");
      expect(r.out.should_release).toBe("true");
`,
  `      expect(r.out.ended).toBe("finished");
      expect(r.out.arm_checks).toBe("false");
`,
);

replaceOnce(
  `  /**
   * It runs under \`if: always()\`, and \`should_release\` decides whether a lock comes off.
   * Exiting before writing it leaves the label stuck forever, so nothing here may throw.
   */
  test("a node nobody could read still publishes a release rather than failing", () => {
    const r = run(["--outcome", "success"], [threadRefused(), runListingRefused, treeRefused]);
    expect(r.status).toBe(0);
    expect(r.out.should_release).toBe("false");
    // The park, not a finish: a tree nobody could read may hold work, and releasing a
    // node whose subtree is working is the error nothing collects (#1118).
    expect(r.out.ended).toBe("parked");
    expect(r.out.held_by_open_work).toBe("true");
  });
`,
  `  /**
   * It runs under \`if: always()\`, and the dispatch, the wait's arm and the limit's notice
   * all hang off the outputs it writes, so nothing here may throw.
   */
  test("a node nobody could read still decides an ending rather than failing", () => {
    const r = run(["--outcome", "success"], [threadRefused(), runListingRefused, treeRefused]);
    expect(r.status).toBe(0);
    // The park, not a finish: a tree nobody could read may hold work, and handing a node
    // back whose subtree is working is the error nothing collects (#1118).
    expect(r.out.ended).toBe("parked");
    expect(r.out.held_by_open_work).toBe("true");
  });
`,
);

writeFileSync(path, body);
console.log("ok", body.includes("should_release") ? "STILL HAS should_release" : "clean");
