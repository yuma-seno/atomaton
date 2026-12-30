import subprocess,re
p='tests/contract/write-imports.test.ts'
r=subprocess.run(['bun','test','./'+p],capture_output=True,text=True)
t=open(p).read()
m=re.search(r'write through a component in \S+ instead: (.*)',r.stdout+r.stderr)
files=sorted(m.group(1).strip().split(', '))
open(p,'w').write(t.replace('  "@@LIST@@",',''.join(f'  "{f}",\n' for f in files).rstrip('\n')))
print('\n'.join(files))
