def edit(p,a,b,n=1):
    s=open(p).read(); assert s.count(a)==n,(p,a,s.count(a)); open(p,'w').write(s.replace(a,b))
p='src/domain/work/request.ts'
edit(p,''' * A request is made by an ending comment (`ended=handoff` / `ended=waiting`, or any
 * ending carrying `to=`). Its state then moves only on later comments that point at that
 * ending's comment id''',''' * A request is made by an ending comment (`ended=handoff` / `ended=waiting`, or any
 * ending carrying `to=`) or by a person's `/<agent>` comment. Its state then moves only on
 * later comments that point at that comment's id''')
edit(p,'''  /** `atomaton:next` — the agent a hand-off names. */''','''  /** The agent a person's `/<agent>` comment names, when that person may start a run. */
  readonly command?: string;
  /** `atomaton:next` — the agent a hand-off names. */''')
edit(p,'''  const entry = entries[index]!;
  const ended = entry.ended!;
  const to = ended.to ?? legacyTarget(ended.verb);''','''  const entry = entries[index]!;
  const { command } = entry;
  const ended = entry.ended;
  const to = command !== undefined ? "agent" : (ended!.to ?? legacyTarget(ended!.verb));
  const addressee = command ?? entry.next;''')
edit(p,'''stateAfter(later, entry.id, ended.answers);''','''stateAfter(later, entry.id, ended?.answers ?? 0);''')
edit(p,'''    ...(to === "agent" && entry.next !== undefined ? { addressee: entry.next } : {}),
    when: ended.checksSha === undefined''','''    ...(to === "agent" && addressee !== undefined ? { addressee } : {}),
    when: ended?.checksSha === undefined''')
edit(p,'''function makesRequest(entry: RequestEntry): boolean {
''','''function makesRequest(entry: RequestEntry): boolean {
  if (entry.command !== undefined) return true;
''')

p='src/adapters/github/request-fields.ts'
edit(p,'''/** What a machinery body says about a request: the fields of a `RequestEntry` but its id. */
export function requestFieldsOf(body: string): Omit<RequestEntry, "id"> {
''','''/** Who wrote a comment: what decides which half of it can make a request. */
export interface RequestAuthor {
  readonly isHuman: boolean;
  readonly login?: string | undefined;
}

/**
 * What one comment says about a request: the fields of a `RequestEntry` but its id.
 *
 * A person's comment carries no tag; it makes a request by its `/<agent>` line, when the
 * name has a definition and the person may write to the repository -- otherwise a stranger's
 * comment would replace a wait that a run is coming for.
 */
export function requestFieldsOf(
  body: string,
  author: RequestAuthor = { isHuman: false },
  repo: string = process.env.GITHUB_REPOSITORY ?? "",
): Omit<RequestEntry, "id"> {
  if (author.isHuman) {
    const named = parseCommentCommand(proseOnly(body)).agent;
    const agent = named === "" ? undefined : addresseeOf(agentResolver()(named));
    return agent !== undefined && authorCanWrite(repo, author.login) ? { command: addresseeName(agent) } : {};
  }
''')
p='src/adapters/github/request-thread.ts'
s=open(p).read()
i=s.index('/** One comment as a `RequestEntry`')
j=s.index('/** The newest request on the node')
s=s[:i]+'''/** One comment as a `RequestEntry`. */
export function requestEntryOf(comment: Comment, repo?: string): RequestEntry {
  const author = { isHuman: actorOfUserType(comment.user?.type) === "person", login: comment.user?.login };
  return { id: comment.id, ...requestFieldsOf(comment.body ?? "", author, repo) };
}

'''+s[j:]
s=s.replace('listComments(repo, number).map(requestEntryOf)','listComments(repo, number).map((comment) => requestEntryOf(comment, repo))')
open(p,'w').write(s)
p='src/entrypoints/machinery/lib/thread-standing.ts'
edit(p,'''      requestOf(facts.comments.map((c) => requestEntryOfBody(c.id, c.body, c.isHuman))),
    ...(source.siblings === true ? { siblings: () => siblingsOn(source.repo, Number(number)) } : {}),''','''      requestOf(facts.comments.map((c) => ({ id: c.id, ...requestFieldsOf(c.body, c, source.repo) }))),''')
edit(p,'import { requestEntryOfBody } from "../../../adapters/github/request-thread.ts";','import { requestFieldsOf } from "../../../adapters/github/request-fields.ts";')
p='src/domain/work/thread.ts'
edit(p,'requests.push({ id, ...(entry.isHuman ? {} : readers.request(entry.body)) });','requests.push({ id, ...readers.request(entry.body, { isHuman: entry.isHuman, login: entry.authorLogin }) });')
edit(p,'request: (body: string) => Omit<RequestEntry, "id">;','request: (body: string, author: { readonly isHuman: boolean; readonly login?: string | undefined }) => Omit<RequestEntry, "id">;')

p='src/entrypoints/machinery/manage-turn-labels.ts'
edit(p,'const standing = reconciled || (act === "giving-back" && askId > 0)','const standing = reconciled || act === "giving-back"')
edit(p,'''          runLiveness: reconciled,
        })''','''          runLiveness: reconciled,
          // Open work under the node keeps it running (#1850, #2060).
          siblings: true,
        })''')
p='src/entrypoints/machinery/patrol-turns.ts'
edit(p,'nodeClosed: true, runLiveness: true, runListing: runs() });','nodeClosed: true, runLiveness: true, runListing: runs(), siblings: true });')
s=open(p).read()
i=s.index('function replacedByCommand(')
i=s.rfind('\n/**',0,i)
j=s.index('\n}\n',s.index('function replacedByCommand('))+3
s=s[:i]+s[j:]
s=s.replace('''  // A command written since is a new request that replaces the wait (#2141, #2206).
  if (replacedByCommand(repo, comments, index)) return undefined;
''','')
s=s.replace('replacedByCommand(repo, comments, index) || ','')
open(p,'w').write(s)
