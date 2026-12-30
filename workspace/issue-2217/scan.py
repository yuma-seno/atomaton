import re,glob
for f in sorted(glob.glob('**/*.ts',recursive=True)):
    if f.endswith('.test.ts') or '/testing/' in f or f.startswith('workflows/'): continue
    s=open(f).read()
    for m in re.finditer(r'\b(gh|ghAs|ghGraphql)\(',s):
        d=1;i=m.end()
        while d and i<len(s):
            d+={'(':1,')':-1}.get(s[i],0); i+=1
        c=s[m.start():i]
        if re.search(r'comment|Comment|"review"',c): print(f"{f}:{s[:m.start()].count(chr(10))+1}: {' '.join(c.split())[:260]}")
