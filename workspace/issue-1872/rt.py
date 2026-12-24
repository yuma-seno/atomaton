import subprocess
def main_text(p): return subprocess.check_output(['git','show','origin/main:'+p]).decode()
def block(s, title):
    i=s.index('  test("%s"'%title)
    # include preceding comment
    k=s.rfind('\n\n',0,i)+2
    j=s.index('\n  });\n',i)+len('\n  });\n')
    return k,j
p='src/adapters/actions/dispatch.test.ts'
s=open(p).read(); m=main_text(p)
for old,new in [("a person's command is not an outstanding request, so the dispatch goes and leaves it","a person's command nobody is coming for is taken down, and the dispatch goes"),
                ("a command with a run for the node queued no longer refuses the dispatch","a dead ask with a run for the node queued is still refused")]:
    a,b=block(s,old); c,d=block(m,new)
    chunk=m[c:d]
    chunk=chunk.replace('user: { type: "User" }','user: { type: "User", login: "alice" }')
    chunk=chunk.replace('beforeDispatch: [','beforeDispatch: [WRITER, ',1) if 'beforeDispatch: [' in chunk else chunk.replace('beforeDispatch: listings(','beforeDispatch: [WRITER, ...listings(').replace('}) }),\n    });','}) })],\n    });')
    s=s[:a]+chunk+s[b:]
s=s.replace('''  /** The dispatch's own run: in progress,''','''  /** Only somebody who may write has a command that is a request. */
  const WRITER = { match: ["collaborators/alice/permission"], stdout: "write" };

  /** The dispatch's own run: in progress,''')
open(p,'w').write(s)
