import sys,re
# usage: res.py file spec...  spec: o (ours) | t (theirs) | b (both ours then theirs) | path of replacement
p=sys.argv[1]; specs=sys.argv[2:]
out=[];state=None;i=0;o=[];t=[]
for line in open(p).read().split('\n'):
    if line.startswith('<<<<<<< ') and state is None: state='o';o=[];t=[];continue
    if line=='=======' and state=='o': state='t';continue
    if line.startswith('>>>>>>> ') and state=='t':
        s=specs[i] if i<len(specs) else sys.exit('too many hunks')
        if s=='o':out+=o
        elif s=='t':out+=t
        elif s=='b':out+=o+t
        else: out+=open(s).read().rstrip('\n').split('\n')
        i+=1;state=None;continue
    if state=='o':o.append(line)
    elif state=='t':t.append(line)
    else:out.append(line)
assert i==len(specs),(i,len(specs))
open(p,'w').write('\n'.join(out))
