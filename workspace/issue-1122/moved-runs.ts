const TURN_WORKFLOWS = ["atomaton-runner.yml", "atomaton-entry.yml", "atomaton-manual-comment.yml"] as const;

/**
 * Whether GitHub lists a run for `number` that has not finished — queued or running —
 * and `read: false` when the listing could not be answered.
 *
 * Every run of those workflows is read, and the node comes out of the display title the
 * same way `parseRunTitle` reads it for the run watch: the runner's
 * "`agent` on `#N`" and the entry workflows' "`#N`". A title of any other shape is not a
 * node's run and is stepped over.
 *
 * ## The run that is asking is not a run that is coming
 *
 * `ownRunId` is the run making this read — `GITHUB_RUN_ID` — and it is excluded, because
 * the question is asked from INSIDE one of these very workflows: the guard is a step of
 * `atomaton-manual-comment`, whose issue runs are titled `#N`, and the hand-off dispatch
 * runs inside the runner. Counting the asker would answer "a run is coming" with the run
 * that is asking, always, and the device would never fire on the shape it exists for
 * (#984). It is a required argument rather than an optional one for the same reason: a
 * default here would let a caller leave the exclusion out and get a read that is quietly
 * always `live`, which is the defect and not a missing feature.
 *
 * Excluding it belongs in this function and not in the caller: a caller that filtered the
 * listing itself would be writing the second copy of "which runs are this node's".
 *
 * Fifty per workflow is enough and is not a bound on correctness: the runner's
 * concurrency group is per node (`atomaton-${{ inputs.type }}-${{ inputs.number }}`), so a
 * run queued for a node is at most one dispatch behind the node's previous run, and
 * `gh run list` answers newest first.
 *
 * A listing that failed, and one that is not the JSON it should be, are `read: false`:
 * this is the read that decides whether a dispatch's run is coming, and "the question
 * could not be asked" must not arrive as "no run exists".
 */
export function liveRunForNode(repo: string, number: number, ownRunId: number | undefined): RunPresenceRead {
  for (const workflow of TURN_WORKFLOWS) {
    const read = ghRead(
      "run",
      "list",
      "--repo",
      repo,
      "--workflow",
      workflow,
      "--limit",
      "50",
      "--json",
      "databaseId,displayTitle,status",
    );
    if (read.code !== 0) {
      return { read: false, why: (read.stderr || read.stdout || `gh exited ${read.code}`).trim().split("\n")[0] ?? "" };
    }
    let runs: unknown;
    try {
      runs = JSON.parse(read.stdout || "[]");
    } catch {
      return { read: false, why: "the run listing was not JSON" };
    }
    if (!Array.isArray(runs)) return { read: false, why: "the run listing was not a list" };
    for (const raw of runs) {
      if (typeof raw !== "object" || raw === null) continue;
      const run = raw as Record<string, unknown>;
      if (typeof run.displayTitle !== "string" || typeof run.status !== "string") continue;
      // An id the listing did not carry cannot be the asker, so it is counted: reading it
      // as ours would assume the one fact this read exists to establish.
      if (typeof run.databaseId === "number" && run.databaseId === ownRunId) continue;
      if (parseRunTitle(run.displayTitle)?.number !== number) continue;
      if (!runFinished(run.status)) return { read: true, live: true };
    }
  }
  return { read: true, live: false };
}

