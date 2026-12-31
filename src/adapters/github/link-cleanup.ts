/**
 * link-cleanup.ts — makes GitHub's page for an issue show the parent the replay gives it.
 *
 * The replay (`link-history.ts`) decides who a node is under; GitHub's sub-issue link is only how
 * that looks. Nothing that counts reads the look, so this may run late or not at all without a
 * wrong answer — which is why there is no "to be removed" state, only a difference that is
 * either put right or not yet.
 *
 * Idempotent because the repair is the replay's own answer: the machinery's events are always
 * applied (`effective-parent.ts`), so once the page agrees with the replay the next replay still
 * agrees with the page, and there is no difference left to repair. The comment to the child is
 * keyed by the invalidated event's id and written before the repair, so a repair that failed is
 * retried without a second comment.
 *
 * Runs where a run of the machinery starts on a node (`fetch-events.ts`): `sub_issues` is not an
 * Actions trigger, so nothing can run the moment a person edits a link.
 */
import { commentFromView } from "./comments.ts";
import type { Fresh, NodeRef } from "./fresh.ts";
import { ghGraphql, ghGraphqlRead } from "./gh.ts";
import { restandLinkDrift } from "./issue-links.ts";
import type { GraphqlRead } from "./link-history.ts";
import { LINK_INVALIDATED_TAG, withLLMContext } from "./tags.ts";
import { restandThread, type NodeThread } from "./node-snapshot.ts";

/** What the child is told. Both kinds of edit read the same, because the remedy is the same: ask the parent. */
const NOTICE =
  "親が始まったあとの紐づけ（または外し）なので無効にしました。足したいなら親に頼んでください。";

/** The outside world, so a test can stand in for it. */
export interface CleanupIo {
  read: GraphqlRead;
  mutate(view: Fresh<NodeRef>, query: string, variables: Record<string, string | number>): void;
  thread(repo: string, number: number): Fresh<NodeThread>;
  comment(view: Fresh<NodeRef>, body: string): void;
}

const liveIo: CleanupIo = {
  read: ghGraphqlRead,
  mutate: (_view, query, variables) => void ghGraphql(query, variables),
  thread: restandThread,
  comment: (view, body) => {
    const posted = commentFromView(view, body);
    if (!posted.ok) throw new Error(`could not comment on #${view.number}: ${posted.stderr || posted.stdout}`);
  },
};

const NODE_IDS = `
query($owner:String!, $name:String!, $child:Int!, $parent:Int!) {
  repository(owner:$owner, name:$name) {
    child: issue(number:$child) { id }
    parent: issue(number:$parent) { id }
  }
}`;

const UNLINK = "mutation($parent:ID!,$sub:ID!){removeSubIssue(input:{issueId:$parent,subIssueId:$sub}){issue{number}}}";
// `replaceParent` takes the child out of whatever it is shown under now, so one call
// covers an invalid add and an invalid remove at once.
const RELINK =
  "mutation($parent:ID!,$sub:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$sub,replaceParent:true}){issue{number}}}";

/** Puts `number`'s shown parent right and tells it why. Returns what it did, for the log. Throws on a failed read or write. */
export function tidyLinks(repo: string, number: number, io: CleanupIo = liveIo): string[] {
  const drift = restandLinkDrift(repo, number, io.read);
  const [owner, name] = repo.split("/");
  const done: string[] = [];

  const explained = new Set<string>();
  for (const invalid of [drift.invalidAdd, drift.invalidRemove]) {
    if (!invalid || explained.has(invalid.eventId)) continue;
    explained.add(invalid.eventId);
    const view = io.thread(repo, number);
    if (view.comments.some((comment) => LINK_INVALIDATED_TAG.readProse(comment.body ?? "") === invalid.eventId)) continue;
    io.comment(view, withLLMContext("exclude", `${LINK_INVALIDATED_TAG.write(invalid.eventId)}\n${NOTICE}`));
    done.push(`commented on #${number} about ${invalid.eventId}`);
  }

  const target = drift.invalidRemove?.parent ?? drift.invalidAdd?.parent;
  if (target === undefined) return done;
  const ids = io.read<{ repository: { child: { id: string }; parent: { id: string } } }>(NODE_IDS, {
    owner: owner!,
    name: name!,
    child: number,
    parent: target,
  }).repository;
  if (drift.invalidRemove) {
    io.mutate(drift, RELINK, { parent: ids.parent.id, sub: ids.child.id });
    done.push(`put #${number} back under #${drift.invalidRemove.parent}`);
  } else {
    io.mutate(drift, UNLINK, { parent: ids.parent.id, sub: ids.child.id });
    done.push(`took #${number} out from under #${target}`);
  }
  return done;
}
