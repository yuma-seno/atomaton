/**
 * github-context.ts — Typed references into the GitHub Actions `github`
 * context's `event` payload (`github.event.*`), backed by the official
 * `@octokit/webhooks-types` package (the same webhook payload schema GitHub
 * itself publishes and maintains).
 *
 * `github.event.*` is populated by GitHub's own servers at workflow-run
 * time -- no TypeScript layer can ever verify the actual runtime VALUE
 * matches what we declare (that would require reaching into GitHub's
 * servers). What this DOES catch: a typo'd or renamed FIELD NAME (e.g.
 * `.mreged` instead of `.merged`, or accessing a field that doesn't exist on
 * the actual payload for this workflow's specific trigger) at authoring
 * time, instead of only discovering it's silently empty/undefined the first
 * time the workflow actually runs.
 *
 * Usage: pick the concrete webhook event type matching the workflow's exact
 * trigger (e.g. `IssuesOpenedEvent` for `on: { issues: { types: ["opened"] } }`)
 * and a selector callback -- the callback never actually runs against real
 * data (a Proxy silently records which properties were accessed and
 * discards everything else), it exists purely so `event.foo.bar` is
 * type-checked against `T`.
 *
 *   githubEvent<IssuesOpenedEvent>((e) => e.issue.number)
 *     // '${{ github.event.issue.number }}'
 *   githubEventRaw<IssuesOpenedEvent>((e) => e.issue.number)
 *     // 'github.event.issue.number' (bare, for `if:`)
 */
import { Condition, EventRef } from "./base.ts";

function pathProxy(path: string[]): unknown {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (typeof prop !== "string") return undefined;
        path.push(prop);
        return pathProxy(path);
      },
    },
  );
}

function resolvePath<T>(selector: (event: T) => unknown): string {
  const path: string[] = [];
  selector(pathProxy(path) as T);
  return path.join(".");
}

/** `${{ github.event.<path> }}`, for use as an ordinary value (`env:`, `with:`, `run:`). */
export function githubEvent<T>(selector: (event: T) => unknown): string {
  return `\${{ github.event.${resolvePath(selector)} }}`;
}

/**
 * Bare `github.event.<path>` (no `${{ }}`), for composing `if:` conditions
 * -- GitHub Actions warns that partially wrapping an `if:` expression in
 * `${{ }}` produces unpredictable results, so `if:` must stay either fully
 * bare or fully wrapped, matching the `.rawOutputs` convention used
 * elsewhere in this codebase (see `actions/base.ts`).
 *
 * An `EventRef`, not a string, so it can be handed to `JobCondition.is` and
 * friends. The event payload is readable from a job-level `if:` and from a
 * step-level one, which is why the type is in `JobRef` rather than in
 * `StepRef` alone.
 */
export function githubEventRaw<T>(selector: (event: T) => unknown): EventRef {
  return new EventRef(`github.event.${resolvePath(selector)}`);
}

/**
 * A condition asserting that a pull request's head branch lives in the
 * repository the workflow runs in, for gating a dispatch on the pull request
 * being this repository's own.
 *
 * `author_association` cannot do this job, and the trap is recorded on
 * `atomaton-sub-issue-closed.wac.ts`: an agent's pull request is authored by
 * `github-actions[bot]`, whose association is `NONE`, so an association test is
 * false for exactly the pull requests the machinery opened and true for a
 * person's -- the boundary inverted. The head repository is the signal that
 * holds both ways: a head branch inside this repository was pushed by someone
 * with write access or by the bot, a fork's was not, and an outside
 * contributor's pull request is always a fork's.
 *
 * The workflow-side half (`github.repository`) is a constant of the runner, not
 * an event field, so it stays a literal here rather than an `EventRef` -- there
 * is no selector on it to typo.
 *
 * @example
 *   isOwnPullRequest(githubEventRaw<PullRequestClosedEvent>((e) => e.pull_request.head.repo?.full_name))
 */
export function isOwnPullRequest(headRepo: EventRef): Condition<EventRef> {
  return Condition.of(`${headRepo} == github.repository`);
}
