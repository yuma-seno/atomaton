import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import { DefinedJob, SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep, startJob } from "./actions/base.ts";
import { WORKTREE_MACHINERY, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as releasePrRef } from "../entrypoints/machinery/release-pr.ts";

// Open a release: a pull request that bumps the version, and end.
//
// ## What it does not do
//
// It waits for nothing. The pull request is merged by the auto-merge job in
// `atomaton-validate-pr` once CI is green, and the repository's own CD runs after the
// merge as it does for any merge. Waiting for either is what made the release it
// replaces spend hundreds of API calls polling.
//
// ## What the repository supplies
//
// Only how its version is bumped: `release.bump.command` (run with `patch`, `minor` or
// `major` as `$1`) and `release.bump.paths` (the only files it may change). Atomaton
// knows no stack. An unset key is a refusal that names it.
//
// ## Why the pull request is trusted to merge itself
//
// The merge gate does not take the marker in the body on its word: it also wants the
// bot author, only `release.bump.paths` changed, and the `atomaton/auto-merge` commit
// status this workflow writes on the head, which an agent holds no permission to write
// (`statuses: write` is here and in no agent's token). The bump command runs in a step
// with no token and a checkout that keeps no credential; the step that has the token
// runs nothing the repository wrote.
//
// ## Why no secret
//
// Everything runs on `GITHUB_TOKEN`. That token's own events start no workflow, so the
// pull request's validation is dispatched explicitly (`dispatchPrValidation`).

const releasePr = (phase: "guard" | "bump" | "open") =>
  `${scriptCommandWithArgs(WORKTREE_MACHINERY, releasePrRef, {
    phase,
    repo: "\${REPO}",
    bump: "\${BUMP}",
  })}\n`;

const inputs = { REPO: "${{ github.repository }}", BUMP: "${{ inputs.bump }}" };

export const atomatonRelease = new Workflow("atomaton-release", {
  name: "Atomaton Release",
  on: {
    workflow_dispatch: {
      inputs: {
        bump: {
          description: "Which part of the version to bump.",
          required: true,
          type: "choice",
          options: ["patch", "minor", "major"],
        },
      },
    },
  },
  permissions: { contents: "read" },
  concurrency: { group: "atomaton-release", "cancel-in-progress": false },
}).addJobs(
  startJob(
    "refuse-bot",
    { "runs-on": runsOn("default"), "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES },
    [
      // Not needed to refuse, but every job records its gh calls with a repository script.
      defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
      ...setupBunSteps(),
      new TypedOutputsStep({
        name: "Refuse a non-human trigger",
        shell: "bash",
        env: { ACTOR: "${{ github.triggering_actor }}" },
        run: `case "$ACTOR" in
  *'[bot]'|github-actions)
    echo "::error::$ACTOR is not a person. This workflow is dispatched by hand, on purpose."
    exit 1
    ;;
esac
echo "dispatched by $ACTOR"
`,
      }),
    ],
  )
    .then(
      (refuseJob) =>
        new DefinedJob(
          "release",
          {
            "runs-on": runsOn("default"),
            "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
            needs: [refuseJob],
            permissions: { contents: "write", "pull-requests": "write", actions: "write", statuses: "write" },
          },
          [
            defaultBranchCheckout("Checkout the default branch, keeping no credential", { persistCredentials: false }),
            ...setupBunSteps(),
            new TypedOutputsStep({
              name: "Refuse when release.bump is unset or a release pull request is open",
              shell: "bash",
              env: { GH_TOKEN: "${{ github.token }}", ...inputs },
              run: releasePr("guard"),
            }),
            // No `env` token: this is the repository's command.
            new TypedOutputsStep({
              name: "Run the bump, and check what it changed",
              shell: "bash",
              env: inputs,
              run: releasePr("bump"),
            }),
            new TypedOutputsStep({
              name: "Open the release pull request and start its validation",
              shell: "bash",
              env: { GH_TOKEN: "${{ github.token }}", ...inputs },
              run: releasePr("open"),
            }),
          ],
        ),
    )
    .jobs(),
);
