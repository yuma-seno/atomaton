import { runsOn } from "./actions/runs-on.ts";
import { Workflow, Step } from "@github-actions-workflow-ts/lib";
import type { IssuesOpenedEvent } from "@octokit/webhooks-types";
import { SCRIPT_JOB_TIMEOUT_MINUTES, startJob, TypedOutputsStep } from "./actions/base.ts";
import { githubEvent } from "./actions/github-context.ts";
import { ATOMATON_WORKFLOW_PERMISSIONS } from "./actions/permissions.ts";
import { WORKTREE_MACHINERY, scriptCommand } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { dispatchToAtomaRunner } from "./atomaton-runner.wac.ts";
import { ref as resolveEntryAgentRef } from "../entrypoints/machinery/resolve-entry-agent.ts";

// Fires when a new issue is opened. Resolves which agent (if any) should
// handle it from the issue body's first line, then hands off to the shared
// atomaton-runner reusable workflow.
//
// Job graph:
//   route --> run (atomaton-runner.yml, reusable)

const resolveStep = new TypedOutputsStep(
  {
    name: "Resolve agent and context",
    id: "resolve",
    shell: "bash",
    env: {
      // The issue is read back by number rather than taken from `issues.opened`: an issue
      // edited between opening and this step dispatches what the thread shows now (#1148).
      GH_TOKEN: "${{ github.token }}",
      NUMBER: githubEvent<IssuesOpenedEvent>((e) => e.issue.number),
      SENDER: githubEvent<IssuesOpenedEvent>((e) => e.sender.login),
    },
    run: `${scriptCommand(WORKTREE_MACHINERY, resolveEntryAgentRef)}\n`,
  },
  ["agent", "number", "type", "notify"] as const,
);

export const atomatonEntry = new Workflow("atomaton-entry", {
  name: "Atomaton Entry",
  // The run's own name, carrying the node. The run watch (atomaton-run-watch)
  // triggers on this workflow's completion, and a `workflow_run` event carries no
  // inputs — the display title is how it learns the node. `run-name` is evaluated
  // before any job runs, so the agent the route would choose is not available
  // here, and a title naming this workflow instead ("Atomaton Entry on #N") would
  // read as an agent called "Atomaton Entry" — a name no person could resume with.
  // The title carries the node alone; the watch reads the agent off the thread
  // when its notice needs one. (`issues.opened` never fires for a pull request,
  // so no PR-shaped title can arrive from here.)
  "run-name": "#${{ github.event.issue.number }}",
  on: {
    issues: { types: ["opened"] },
  },
  permissions: ATOMATON_WORKFLOW_PERMISSIONS,
}).addJobs(
  startJob(
    "route",
    {
      ghCalls: "data-branch",
      "runs-on": runsOn("default"),
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
      // No `if:` on who opened the issue. Only an author who can write to the repository
      // starts an agent, and that is asked of the API by the resolve step: a job's `if:`
      // can only read the event's `author_association`, which says `CONTRIBUTOR` or `NONE`
      // for a private organisation member. An outside contributor's issue starts this job
      // and the step writes nothing, so nothing spends model budget or hands an agent
      // instructions from someone without write access.
      outputs: {
        agent: resolveStep.outputs.agent,
        number: resolveStep.outputs.number,
        type: resolveStep.outputs.type,
        notify: resolveStep.outputs.notify,
      },
    },
    [
      defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
      // Required by the "Resolve agent and context" step below, which runs
      // resolve-entry-agent.ts via `bun run` -- not preinstalled on
      // GitHub-hosted runners.
      ...setupBunSteps(),
      resolveStep,
    ],
  )
    .then((routeJob) => dispatchToAtomaRunner(routeJob, "inherit"))
    .jobs(),
);
