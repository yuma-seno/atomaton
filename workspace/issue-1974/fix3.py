p='/tmp/atomaton-workspace/labels3.py'
s=open(p).read()
a=s.index('# every remaining projection'); b=s.index("s=s.replace('import")
s=s[:a]+'''def convert(s):
    out=[]; i=0; key='projectTurnLabels('
    while True:
        j=s.find(key,i)
        if j<0: out.append(s[i:]); return ''.join(out)
        k=j+len(key); depth=0; args=[]; last=k; q=None
        while True:
            c=s[k]
            if q:
                if c==q: q=None
            elif c in '"`': q=c
            elif c in '([{': depth+=1
            elif c in ')]}':
                if depth==0: break
                depth-=1
            elif c==',' and depth==0: args.append(s[last:k]); last=k+1
            k+=1
        args.append(s[last:k]); args=[x for x in args if x.strip()]
        if len(args)>1 and args[1].strip()=='"reconciling"':
            out.append(s[i:j]+'claimOpenLabels('+args[0].strip()+')')
        else:
            out.append(s[i:k+1])
        i=k+1
s=convert(s)
'''+s[b:]
open(p,'w').write(s)
