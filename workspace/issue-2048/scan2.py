import mmap,re,sys
f=open(sys.argv[1],'rb'); m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
seen=set()
for mt in re.finditer(rb"\.(MCP_TIMEOUT|MCP_TOOL_TIMEOUT|CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT|CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS)\b", m):
    s=m[max(0,mt.start()-250):mt.end()+300]
    if s in seen: continue
    seen.add(s); print("--",mt.group(1).decode(),"::",s.decode('utf8','replace').replace('\n',' ').replace('\0',' '))
    if len(seen)>=10: break
