/**
 * auto-merge.ts — which pull requests the machinery may merge without a person.
 *
 * The machinery's merges skip the person-merger half of the gate on purpose (the release
 * bumps `package.json`, the update rewrites `.github/**`), so what bounds them is the pull
 * request: it must be one the machinery marked for its own merge, and one an agent could
 * not have produced.
 *
 * Agent pull requests are bot-authored too, so "a bot opened it" plus a marker in the body
 * would let an agent bump `package.json` and merge its own release. The proof that cannot
 * be forged is a commit status written by the release or update job: agents hold no
 * `statuses: write`, a person can only write one under their own login, and a push changes
 * the head SHA, which drops it.
 *
 * Eligible only when ALL hold: the body carries a marker whose kind is in
 * `AUTO_MERGE_KINDS`; the author is a bot; the head SHA carries the provenance status from
 * `PROVENANCE_CREATOR`; and the kind's own file check passes. CI green on the head is
 * `decideMergeReadiness`'s, asked before this.
 */

import { pathClaimedBy } from "./path-patterns.ts";
import type { MergeDecision } from "../machinery/final-verdict.ts";

/** The commit status that says the release or update job wrote this head. */
export const PROVENANCE_CONTEXT = "atomaton/auto-merge";

/**
 * The login a status written with `GITHUB_TOKEN` is attributed to. Not verified against a
 * live repository — this is the one place to change if GitHub reports another.
 */
export const PROVENANCE_CREATOR = "github-actions[bot]";

const MARKER = /<!--\s*atomaton:auto-merge=([A-Za-z0-9_-]+)\s*-->/;

/** The kind named by the body's marker, or undefined when it carries none. */
export function autoMergeMarkerKind(body: string): string | undefined {
  return MARKER.exec(body)?.[1];
}

/** Which credential the kind merges with: the workflow's own, or the update's personal token. */
export type AutoMergeToken = "workflow" | "update";

/** What the caller knows that the pull request cannot say about itself. */
export interface AutoMergeParams {
  /** `release.bump.paths`: the only files a release pull request may change. */
  readonly releasePaths: readonly string[];
  /** The update's `updateMergeVerdict`: nothing to restore, no dropped `checks` entry. */
  readonly update?: MergeDecision;
}

/** The pull request, as the eligibility reads it. */
export interface AutoMergeFacts {
  readonly body: string;
  readonly authoredByBot: boolean;
  /** Every changed path, or undefined when the list could not be read. */
  readonly changedPaths: readonly string[] | undefined;
  readonly headSha: string;
  /** The head's commit statuses, or undefined when they could not be read. */
  readonly statuses?: {
    /** The commit the statuses belong to, as the API reported it. */
    readonly sha: string;
    readonly list: readonly { context: string; state: string; creator: string }[];
  };
}

interface AutoMergeKind {
  readonly token: AutoMergeToken;
  /** Why the files do not qualify, or "" when they do. */
  readonly filesProblem: (facts: AutoMergeFacts, params: AutoMergeParams) => string;
}

export const AUTO_MERGE_KINDS: Readonly<Record<string, AutoMergeKind>> = {
  release: {
    token: "workflow",
    filesProblem: ({ changedPaths }, { releasePaths }) => {
      if (changedPaths === undefined) return "the changed files could not be read";
      if (releasePaths.length === 0) return "`release.bump.paths` is not set";
      if (changedPaths.length === 0) return "it changes no file";
      const outside = changedPaths.filter((path) => !pathClaimedBy(path, releasePaths));
      return outside.length === 0 ? "" : `it changes files outside \`release.bump.paths\`: ${outside.join(", ")}`;
    },
  },
  update: {
    token: "update",
    filesProblem: (_facts, { update }) => {
      if (update === undefined) return "no final verdict was given for the update";
      return update.merge ? "" : update.why;
    },
  },
};

export type AutoMergeEligibility =
  | { ok: true; kind: string; token: AutoMergeToken }
  | { ok: false; detail: string };

/** The refusing condition, in a sentence a person reads off the pull request. */
export function autoMergeEligibility(facts: AutoMergeFacts, params: AutoMergeParams): AutoMergeEligibility {
  const refuse = (why: string): AutoMergeEligibility => ({
    ok: false,
    detail: `the machinery merges only a pull request marked for auto-merge and proven by its own job: ${why}`,
  });

  const kindName = autoMergeMarkerKind(facts.body);
  if (kindName === undefined) return refuse("the body carries no `atomaton:auto-merge=<kind>` marker");
  const kind = Object.hasOwn(AUTO_MERGE_KINDS, kindName) ? AUTO_MERGE_KINDS[kindName] : undefined;
  if (kind === undefined) return refuse(`the marker kind \`${kindName}\` is not one the machinery merges`);

  if (!facts.authoredByBot) return refuse("it was not opened by a bot");

  if (facts.statuses === undefined) return refuse("the head's commit statuses could not be read");
  const status = facts.statuses.sha === facts.headSha
    ? facts.statuses.list.find((s) => s.context === PROVENANCE_CONTEXT)
    : undefined;
  if (status === undefined || status.state !== "success") {
    return refuse(`the head ${facts.headSha} has no successful \`${PROVENANCE_CONTEXT}\` status`);
  }
  if (status.creator !== PROVENANCE_CREATOR) {
    return refuse(`the \`${PROVENANCE_CONTEXT}\` status was written by \`${status.creator}\`, not \`${PROVENANCE_CREATOR}\``);
  }

  const problem = kind.filesProblem(facts, params);
  if (problem !== "") return refuse(problem);
  return { ok: true, kind: kindName, token: kind.token };
}
