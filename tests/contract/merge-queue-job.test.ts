/**
 * merge-queue-job.test.ts — the shape of `atomaton-merge-queue.yml` that the queue's
 * guarantees rest on, beyond what `merge-queue.test.ts` can show in memory.
 */
import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const workflow = Bun.YAML.parse(readFileSync("dist/.github/workflows/atomaton-merge-queue.yml", "utf8")) as {
  on: { workflow_dispatch: { inputs: Record<string, unknown> } };
  jobs: Record<string, { concurrency?: unknown }>;
};

test("one run walks a base's queue at a time, and a running one is never cancelled", () => {
  expect(workflow.jobs.advance?.concurrency).toEqual({
    group: "atomaton-merge-queue-${{ inputs.base }}",
    "cancel-in-progress": false,
  });
});

// A dispatch cannot say which agent made it, so nothing dispatched may approve a pull request.
test("a dispatch names a base only, never a pull request or a head to approve", () => {
  expect(Object.keys(workflow.jobs)).toEqual(["advance"]);
  expect(Object.keys(workflow.on.workflow_dispatch.inputs)).toEqual(["base"]);
});
