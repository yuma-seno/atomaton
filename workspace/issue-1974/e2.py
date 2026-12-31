import pathlib,re
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text()
    n=s.count(old)
    if n!=count: raise SystemExit(f"{path}: {n} of {old[:70]!r}")
    p.write_text(s.replace(old,new))
f='link-cleanup.ts'
sub(f,'  mutate: GraphqlRead;\n','''  mutate(view: Fresh<NodeRef>, query: string, variables: Record<string, string | number>): void;
''')
sub(f,'  mutate: ghGraphql,\n','  mutate: (_view, query, variables) => void ghGraphql(query, variables),\n')
sub(f,'const drift = linkDrift(repo, number, io.read);','const drift = restandLinkDrift(repo, number, io.read);')
sub(f,'io.mutate(RELINK,','io.mutate(drift, RELINK,')
sub(f,'io.mutate(UNLINK,','io.mutate(drift, UNLINK,')
sub(f,'import { linkDrift } from','import { restandLinkDrift } from')
f='link-cleanup.test.ts'
sub(f,'mutate: <T>(query: string, variables: Record<string, string | number>): T => {','mutate: (_view, query, variables) => {')
sub(f,'      return {} as T;\n','')
sub(f,'commentBodies: () => state.comments,','''thread: (repo, number) => ({
      repo,
      number: String(number),
      comments: state.comments.map((body, id) => ({ id, body })),
      fresh: true,
    }),''')
s=pathlib.Path(f).read_text().replace('comment: (_repo, _n, body)','comment: (_view, body)'); pathlib.Path(f).write_text(s)
