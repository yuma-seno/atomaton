import re
def pick(path, fns):
    s=open(path).read()
    ms=list(re.finditer(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', s, re.M|re.S))
    assert len(ms)==len(fns),(path,len(ms))
    for m,f in reversed(list(zip(ms,fns))):
        s=s[:m.start()]+f(m.group(1),m.group(2))+s[m.end():]
    open(path,'w').write(s)
pick('src/entrypoints/machinery/checkout-branch.test.ts',[
 lambda a,b: b.split('\n')[0]+'\n'+a,
 lambda a,b: a.replace('...hermeticEnv(), ','...hermeticEnv(), ATOMATON_PAUSE_CAP_MS: "0", ')])
pick('src/entrypoints/machinery/resolve-pr-branch.test.ts',[
 lambda a,b: 'import { dirname, join } from "node:path";\nimport { makeOriginFlaky } from "./testing/flaky-remote.ts";\n'+a.split('\n',1)[1],
 lambda a,b: b.replace(' },\n',', ...repositoryAt(dirname(cwd)) },\n')])
