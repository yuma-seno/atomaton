def sub(p,a,b):
    s=open(p).read(); assert s.count(a)==1,(p,a,s.count(a)); open(p,"w").write(s.replace(a,b))
f="src/entrypoints/machinery/testing/fake-gh-env.ts"
sub(f,'  logPath: string,\n): Record<string, string> {','  logPath: string,\n  pauseCapMs = "1",\n): Record<string, string> {')
sub(f,'    [PAUSE_CAP_VAR]: "1",\n','    [PAUSE_CAP_VAR]: pauseCapMs,\n')
sub(f," * has nothing of the developer's to read even if it is somehow reached.\n"," * has nothing of the developer's to read even if it is somehow reached. `pauseCapMs` is the\n * cap on the child's retry pauses; `\"\"` leaves them at their production length.\n")
h="src/entrypoints/machinery/testing/harness.ts"
sub(h,"...fakeGhEnv(dir, withReadBack(opts.rules), logPath),\n      },\n    });\n    const ghCalls = readFileSync","...fakeGhEnv(dir, withReadBack(opts.rules), logPath, opts.env?.[PAUSE_CAP_VAR]),\n      },\n    });\n    const ghCalls = readFileSync")
sub(h,'import { fakeGhEnv } from "./fake-gh-env.ts";','import { fakeGhEnv } from "./fake-gh-env.ts";\nimport { PAUSE_CAP_VAR } from "../../../adapters/runner/pause.ts";')
t="tests/contract/pause-cap.test.ts"
sub(t,'    expect(runWithFakeGh(script).stdout).toBe("1");\n','    expect(runWithFakeGh(script).stdout).toBe("1");\n    // A test that wants the production lengths says so, and is heard.\n    expect(runWithFakeGh(script, [], { env: { [PAUSE_CAP_VAR]: "" } }).stdout).toBe("");\n')
