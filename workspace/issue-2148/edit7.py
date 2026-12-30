def sub(p, old, new, count=1):
    s=open(p).read()
    assert old in s, (p,old)
    s=s.replace(old,new,count)
    open(p,'w').write(s)
p='domain/work/work-tree.ts'
sub(p,'comment \\`!resume\\` on #${root} — that restarts everything this stop held, rather than this piece alone. A \\`/<agent>\\` comment here restarts this piece and what is under it.','comment a \\`/<agent>\\` here, or tell the agent above to go on: a \\`!resume\\` on #${root} restarts that issue only.')
p='domain/work/control-commands.ts'
s=open(p).read()
a=s.index(' * Neither stop nor resume is a label.')
b=s.index(' */\n\n/** Every control command')
s=s[:a]+''' * Neither stop nor resume is a label. A stopped run has ended and handed back to a
 * person, the same terminal state as any finished turn, so there is no `paused` label.
 *
 * The stop itself outlasts the run: it also closes the pull requests and sub-issues under
 * the node it was typed on, and until a person asks again nothing the machinery starts
 * runs there and no tool there writes to GitHub. `tree-hold.ts` says what lifts it.
'''+s[b:]
open(p,'w').write(s)
p='domain/work/work-tree.test.ts'
s=open(p).read()
a=s.index('describe("resumeCandidates and nodesToResume"')
b=s.find('\ndescribe(',a+10)
s=s[:a]+(s[b+1:] if b!=-1 else '')
s=s.replace('  nodesToResume,\n','').replace('  resumeCandidates,\n','')
open(p,'w').write(s)
