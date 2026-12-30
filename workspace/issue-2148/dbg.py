import re,sys
for f,needle in [('src/entrypoints/machinery/claim-turn.test.ts','expect(githubWrites(r.ghCalls)).toEqual([]);\n      expect(r.status).toBe(0);'),('src/entrypoints/machinery/expire-checks-wait.test.ts','expect(r.status, r.stderr).toBe(0);\n    expect(githubWrites(r.ghCalls)).toEqual([]);')]:
    s=open(f).read(); i=s.rfind(needle); assert i>0
    open(f,'w').write(s[:i]+'console.log("DBG", r.stderr.slice(0,3000), JSON.stringify(r.ghCalls.slice(-6)).slice(0,1500));\n'+s[i:])
