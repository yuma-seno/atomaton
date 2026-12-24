import re,sys
def resolve(path, picks):
    s=open(path).read()
    pat=re.compile(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> refs/remotes/origin/main\n',re.S|re.M)
    i=iter(picks)
    def f(m):
        p=next(i)
        if p=='ours': return m[1]
        if p=='theirs': return m[2]
        if p=='none': return ''
        return p
    s,n=pat.subn(f,s)
    assert n==len(picks),(path,n)
    open(path,'w').write(s)
