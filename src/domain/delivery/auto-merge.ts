/**
 * auto-merge.ts — which pull requests the machinery may merge without a person.
 *
 * The machinery's merges skip the person-merger half of the gate on purpose (a release
 * bumps a version, the update rewrites `.github/**`), so what bounds them is the pull
 * request: it must be one the machinery marked for its own merge, and one an agent could
 * not have produced.
 *
 * Agent pull requests are bot-authored too, so "a bot opened it" plus a marker in the body
 * would let an agent bump `package.json` and merge its own release. The proof that cannot
 * be forged is a commit status written by the release or update job: agents hold no
 * `statuses: write`, a person can only write one under their own login, and a push changes
 * the head SHA, which drops it. The one head it follows to is the merge queue's own merge of
 * the base into a vouched head (`provenanceCarries`).
 *
 * `autoMergeEligibility` is the one answer to "is this pull request merged by the
 * machinery", asked by the validation and by the merge itself.
 *
 * Eligible only when ALL hold: the body carries a marker whose kind is in
 * `AUTO_MERGE_KINDS`; the author is a bot; the head SHA carries the provenance status from
 * `PROVENANCE_CREATOR`. CI green on the head is `decideMergeReadiness`'s, asked before
 * this.
 */

/** The commit status that says the release or update job wrote this head. */
export const PROVENANCE_CONTEXT = "atomaton/auto-merge";

/** The login a status written with `GITHUB_TOKEN` is attributed to (seen on a live head, #2116). */
export const PROVENANCE_CREATOR = "github-actions[bot]";

/** Which credential the kind merges with: the workflow's own, or the update's personal token. */
export type AutoMergeToken = "workflow" | "update";

/** The pull request, as the eligibility reads it. */
export interface AutoMergeFacts {
  /** The kind the body's marker names (`AUTO_MERGE_TAG`, read outside fences), if any. */
  readonly markerKind: string | undefined;
  readonly authoredByBot: boolean;
  readonly headSha: string;
  /**
   * `headSha`'s commit statuses, newest first, or undefined when they could not be read.
   * `creator` is undefined when the answer did not say who wrote the status.
   */
  readonly statuses?: readonly { context: string; state: string; creator: string | undefined }[];
}

/**
 * The eligibility asks no file check: whoever writes the provenance status has judged the
 * files of the head it vouches for, and a push drops the status.
 */
export const AUTO_MERGE_KINDS: Readonly<Record<string, AutoMergeToken>> = {
  release: "workflow",
  update: "update",
};

export type AutoMergeEligibility =
  | { ok: true; kind: string; token: AutoMergeToken }
  | { ok: false; detail: string };

/** The refusing condition, in a sentence a person reads off the pull request. */
export function autoMergeEligibility(facts: AutoMergeFacts): AutoMergeEligibility {
  const refuse = (why: string): AutoMergeEligibility => ({
    ok: false,
    detail: `the machinery merges only a pull request marked for auto-merge and proven by its own job: ${why}`,
  });

  const kindName = facts.markerKind;
  if (kindName === undefined) return refuse("the body carries no `atomaton:auto-merge=<kind>` marker");
  const token = Object.hasOwn(AUTO_MERGE_KINDS, kindName) ? AUTO_MERGE_KINDS[kindName] : undefined;
  if (token === undefined) return refuse(`the marker kind \`${kindName}\` is not one the machinery merges`);

  if (!facts.authoredByBot) return refuse("it was not opened by a bot");

  if (facts.statuses === undefined) return refuse("the head's commit statuses could not be read");
  const status = facts.statuses.find((s) => s.context === PROVENANCE_CONTEXT);
  if (status === undefined || status.state !== "success") {
    return refuse(`the head ${facts.headSha} has no successful \`${PROVENANCE_CONTEXT}\` status`);
  }
  if (status.creator === undefined) {
    return refuse(`who wrote the \`${PROVENANCE_CONTEXT}\` status could not be read`);
  }
  if (status.creator !== PROVENANCE_CREATOR) {
    return refuse(`the \`${PROVENANCE_CONTEXT}\` status was written by \`${status.creator}\`, not \`${PROVENANCE_CREATOR}\``);
  }

  return { ok: true, kind: kindName, token };
}

/** The head the merge queue made by merging the base into a vouched one (#2320). */
export interface CarriedHead {
  readonly kind: string;
  readonly intoDefaultBranch: boolean;
  /** The paths the pull request changes over its base; undefined when the list is unread or cut short. */
  readonly own: readonly string[] | undefined;
  /** The paths merging the base in changed, asked for an update only; undefined likewise. */
  readonly broughtIn?: readonly string[] | undefined;
}

/** Why the provenance status does not follow to `head`, or undefined when it does. */
export function provenanceCarries(head: CarriedHead): string | undefined {
  const { kind, own, broughtIn } = head;
  if (!Object.hasOwn(AUTO_MERGE_KINDS, kind)) return `no condition is known for the kind \`${kind}\``;
  if (!head.intoDefaultBranch) return "its base is not the default branch";
  const unread = "the changed files could not be read in full";
  if (own === undefined) return unread;
  if (kind === "release") {
    return own.length > 0 && own.every((path) => path === "package.json")
      ? undefined
      : "a release changes `package.json` and nothing else";
  }
  // An update's `checks` verdict is read off the two releases alone, so merging the base in
  // cannot change it. What the base can change is a file the update overwrote.
  if (broughtIn === undefined) return unread;
  const both = broughtIn.filter((path) => own.includes(path));
  return both.length === 0 ? undefined : `the base changed ${both.map((path) => `\`${path}\``).join(", ")}, which the update also changes`;
}
