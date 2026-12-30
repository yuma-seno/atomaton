import sys
def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old[:80], s.count(old))
    s=s.replace(old,new); open(p,'w').write(s)
def imp(p, line, after_marker=None):
    # add an import after the last top-level import statement
    import re
    s=open(p).read()
    ms=list(re.finditer(r'^import [\s\S]*?from "[^"]+";\n', s, re.M))
    end=ms[-1].end()
    s=s[:end]+line+"\n"+s[end:]; open(p,'w').write(s)
