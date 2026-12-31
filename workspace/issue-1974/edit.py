import re,sys
def sub(path, old, new, count=1):
    s=open(path).read()
    n=s.count(old)
    if n!=count: sys.exit(f"{path}: expected {count} of {old!r}, got {n}")
    open(path,'w').write(s.replace(old,new))

open('adapters/github/fresh.ts','w').write('''/**
 * fresh.ts — the type a write is decided from: a node as a read made just before found it.
 *
 * Only a function that reads GitHub builds a `Fresh` value, and a write that is decided from
 * a node takes one, so a view put together from an earlier read does not compile. A `Fresh`
 * value held across other work still type-checks: the caller reads after its own last write
 * and passes the result straight on.
 *
 * A write that no view decides takes none: a notice that a read or a call failed, a request
 * for an agent (the start is judged when it is dispatched), and a run taking back its own
 * comment after a failed call.
 */

/** A value read after the caller's last write: what may be written from. */
export type Fresh<T> = T & { readonly fresh: true };

/** The node a comment, marker, claim or run is written to. */
export interface NodeRef {
  readonly repo: string;
  readonly number: string;
}
''')

p='adapters/github/node-snapshot.ts'
sub(p,'''/** A standing read after the caller's last write: what may move a label or start a run. */
export type Fresh<T> = T & { readonly fresh: true };

''','''export type { Fresh };

/** A node's comments, read now. */
export interface NodeThread extends NodeRef {
  readonly comments: Comment[];
}

/** `listComments`, as a view a write may be decided from. Throws where it does. */
export function restandThread(repo: string, number: string | number): Fresh<NodeThread> {
  return { repo, number: String(number), comments: listComments(repo, number), fresh: true };
}

''')
sub(p,'import type { Comment } from "./comment-list.ts";\n','import { listComments, type Comment } from "./comment-list.ts";\nimport type { Fresh, NodeRef } from "./fresh.ts";\n')

p='adapters/github/comments.ts'
s=open(p).read()
s+='''
/*
 * The same calls for a write that is decided from a node: they take the view and write to
 * the node that was read. The ones above stay for comments no view decides (see `fresh.ts`).
 */

export function commentFromView(view: Fresh<NodeRef>, body: string): CommentPost {
  return commentOnDetailed(view.repo, view.number, body);
}

export function commentFromViewWithId(view: Fresh<NodeRef>, body: string): CommentPostWithId {
  return commentOnWithIdDetailed(view.repo, view.number, body);
}

export function updateCommentFromView(view: Fresh<NodeRef>, commentId: number | string, body: string): CommentPost {
  return updateCommentDetailed(view.repo, commentId, body);
}

export function deleteCommentFromView(view: Fresh<NodeRef>, commentId: number | string): CommentPost {
  const result = gh("api", "--method", "DELETE", `repos/${view.repo}/issues/comments/${commentId}`);
  return { ...result, ok: result.code === 0 };
}
'''
s=re.sub(r'(\nimport [^\n]*"\./gh\.ts";\n)', r'\1import type { Fresh, NodeRef } from "./fresh.ts";\n', s, count=1)
open(p,'w').write(s)

p='adapters/github/ending-comment.ts'
s=open(p).read()
s+='''
/** `postTurnCommentDetailed` for a comment decided from a node (see `fresh.ts`). */
export function postTurnCommentFromView(
  view: Fresh<NodeRef>,
  args: Pick<TurnCommentArgs, "body" | "sessionEnds">,
): TurnCommentPost {
  return postTurnCommentDetailed({ ...args, number: view.number, repo: view.repo });
}
'''
s=re.sub(r'(\nimport [^\n]*"\./gh\.ts";\n)', r'\1import type { Fresh, NodeRef } from "./fresh.ts";\n', s, count=1)
open(p,'w').write(s)

p='adapters/github/start-chain.ts'
sub(p,'/** A pull request\'s parent: the tag','''/** `readStartChain` as a view a write may be decided from. */
export function restandStartChain(repo: string, number: number, ownRun?: number): Fresh<NodeRef & { readonly chain: ChainNode[] }> {
  return { repo, number: String(number), chain: readStartChain(repo, number, ownRun), fresh: true };
}

/** A pull request's parent: the tag''')
sub(p,'import { ghRead } from "./gh.ts";\n','import type { Fresh, NodeRef } from "./fresh.ts";\nimport { ghRead } from "./gh.ts";\n')
