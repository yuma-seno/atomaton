import re
r=lambda f:[l for l in open(f).read().splitlines() if '| exit=' in l]
for x,y in zip(r('before.txt'),r('after.txt')):
    n,eb,cb=x.split(' | ',3)[:3]; m,ea,ca=y.split(' | ',3)[:3]
    assert n==m
    b,a=int(cb[4:]),int(ca[4:])
    print(n,'|',eb[5:]+ea[5:],'|',b,'->',a,'  UP' if a>b else '')
