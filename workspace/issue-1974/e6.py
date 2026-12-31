import pathlib,re
def sub(f,a,b):
    p=pathlib.Path(f); s=p.read_text(); assert s.count(a)==1,(f,a,s.count(a)); p.write_text(s.replace(a,b))
f='lib/posted-comment.ts'
sub(f,'import { commentOnVerified } from "../../../adapters/github/comments.ts";','''import { commentOnVerified, commentOnVerifiedFromView } from "../../../adapters/github/comments.ts";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";''')
sub(f,'export interface PostCommentArgs {\n  /** `owner/name`. Required: there is no path to read the comment back on without it. */\n  repo: string;\n  number: number | string;\n  body: string;','''export type PostCommentArgs = PostTarget & {
  body: string;''')
sub(f,'   * #42", "the limit notice on #42". It completes "could not post …".\n   */\n  what: string;\n}','''   * #42", "the limit notice on #42". It completes "could not post …".
   */
  what: string;
};

/**
 * The view the write was decided from, or the node by name where the caller read nothing
 * to decide it.
 */
type PostTarget =
  | { view: Fresh<NodeRef>; repo?: never; number?: never }
  | {
      view?: never;
      /** `owner/name`. Required: there is no path to read the comment back on without it. */
      repo: string;
      number: number | string;
    };''')
sub(f,'  const repo = args.repo.trim();','  const repo = (args.view ?? args).repo.trim();\n  const number = (args.view ?? args).number;')
sub(f,'const posted = commentOnVerified(repo, args.number, args.body);','const posted = args.view ? commentOnVerifiedFromView(args.view, args.body) : commentOnVerified(repo, number, args.body);')
sub(f,'on #${args.number} (comment','on #${number} (comment')

f='post-result-comment.ts'
sub(f,'  const { standing, turn } = recordAndTurnOn({','  const view = recordAndTurnOn({')
sub(f,'  }, runId);\n  // The run\'s own account','  }, runId);\n  const { standing, turn } = view;\n  // The run\'s own account')
sub(f,'''  const posted = await postCommentVerified({
    repo: process.env.GITHUB_REPOSITORY ?? "",
    number: values.number,
    body,''','''  const posted = await postCommentVerified({
    view,
    body,''')

f='report-cancelled-run.ts'
sub(f,'import { recordStandingOn }','import { restandRecordStanding }')
sub(f,'const standing = recordStandingOn({ repo, number: values.number });','view = restandRecordStanding({ repo, number: values.number });\n    const { standing } = view;')
sub(f,'  if (askId > 0) {\n','  let view: Fresh<NodeRef> | undefined;\n  if (askId > 0) {\n')
s=pathlib.Path(f).read_text()
a=s.index('const posted = await postCommentVerified({')
b=s.index('});',a)
block=s[a:b]
new=re.sub(r'\n\s*repo,?[^\n]*\n\s*number: values\.number,',"\n    ...(view ? { view } : { repo, number: values.number }),",block)
assert new!=block,block
s=s[:a]+new+s[b:]
s=s.replace('import { restandRecordStanding }','import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";\nimport { restandRecordStanding }')
pathlib.Path(f).write_text(s)

f='notify-limit-reached.ts'
sub(f,'import { recordStandingOn }','import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";\nimport { restandRecordStanding }')
sub(f,'standing: recordStandingOn({ repo: process.env.GITHUB_REPOSITORY ?? "", number: values.number }),','standing: (view = restandRecordStanding({ repo: process.env.GITHUB_REPOSITORY ?? "", number: values.number })).standing,')
sub(f,'  if (askId > 0) {\n','  let view: Fresh<NodeRef> | undefined;\n  if (askId > 0) {\n')
s=pathlib.Path(f).read_text()
a=s.index('await postCommentVerified({')
b=s.index('});',a)
block=s[a:b]
new=re.sub(r'\n\s*repo: [^\n]*\n\s*number: values\.number,','\n    ...(view ? { view } : { repo: process.env.GITHUB_REPOSITORY ?? "", number: values.number }),',block)
assert new!=block,block
pathlib.Path(f).write_text(s[:a]+new+s[b:])
