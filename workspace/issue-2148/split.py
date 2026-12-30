import subprocess,os,shutil
W='/tmp/atomaton-workspace/impl'
st=subprocess.check_output(['git','status','--porcelain','-uall'],text=True).splitlines()
for line in st:
    code,p=line[:2],line[3:]
    if p.endswith('.test.ts') or '/testing/' in p: continue
    os.makedirs(os.path.dirname(f'{W}/{p}'),exist_ok=True)
    shutil.copy(p,f'{W}/{p}')
    if code=='??': os.remove(p)
    else: open(p,'wb').write(subprocess.check_output(['git','show','HEAD:'+p]))
    print(code,p)
