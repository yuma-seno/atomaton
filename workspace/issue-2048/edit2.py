import re
p="src/entrypoints/tools/mcp/delegate.ts"
s=open(p).read()
start=s.index("/**\n * The environment the sub-run is spawned with")
end=s.index("/** This delegate's entry in models.yaml")
block=s[start:end]
s=s[:start]+s[end:]
imp=re.search(r'^import [^\n]*RUN_CREDENTIALS[^\n]*\n',s,re.M) or re.search(r'RUN_CREDENTIALS[^;]*from "[^"]+";\n',s)
path=re.search(r'from "([^"]+)"',imp.group(0)).group(1)
print(imp.group(0), path)
last=list(re.finditer(r'from "\.\./lib/[^"]+";\n',s)) or list(re.finditer(r'from "[^"]+";\n',s))
s=s[:last[-1].end()]+'import { subRunEnv } from "../lib/sub-run-env.ts";\n'+s[last[-1].end():]
open(p,"w").write(s)
open("src/entrypoints/tools/lib/sub-run-env.ts","w").write(f'import {{ RUN_CREDENTIALS }} from "{path}";\n\n'+block.replace("export function","function").replace("function subRunEnv","export function subRunEnv").rstrip()+"\n")
p="src/entrypoints/machinery/lib/agent-env.test.ts"
s=open(p).read().replace("../../tools/mcp/delegate.ts","../../tools/lib/sub-run-env.ts")
open(p,"w").write(s)
