import mmap,re,sys
f=open(sys.argv[1],'rb'); m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
for name in [b"CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT",b"CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS",b"process.env.MCP_TIMEOUT",b"process.env.MCP_TOOL_TIMEOUT"]:
    seen=set(); i=m.find(name)
    print("=====",name.decode())
    while i!=-1 and len(seen)<4:
        s=m[max(0,i-200):i+260]
        if s.count(b'\0')<5 and s not in seen:
            seen.add(s); print("--",s.decode('utf8','replace').replace('\n',' '))
        i=m.find(name,i+1)
