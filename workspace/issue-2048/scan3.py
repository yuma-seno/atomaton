import mmap,re,sys
f=open(sys.argv[1],'rb'); m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
seen=set()
for mt in re.finditer(sys.argv[2].encode(), m):
    s=m[max(0,mt.start()-int(sys.argv[3])):mt.end()+int(sys.argv[4])]
    if s.count(b'\0')>3 or s in seen: continue
    seen.add(s); print("--",s.decode('utf8','replace').replace('\n',' ').replace('\0',' '))
    if len(seen)>=int(sys.argv[5]): break
