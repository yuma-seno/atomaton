# usage: dbg.sh "<test name>"  — print the patrol's output and gh calls for one test
cd /home/runner/work/atomaton/atomaton
T=src/entrypoints/machinery/patrol-turns.test.ts
cp $T /tmp/atomaton-workspace/2396/pt.cur
sed -i 's/    return runWithFakeGh(scriptPath("patrol-turns.ts"), args, { cwd: configDir, rules: withNodeThreads(ghRules) });/    const r = runWithFakeGh(scriptPath("patrol-turns.ts"), args, { cwd: configDir, rules: withNodeThreads(ghRules) });\n    console.log("OUT", (r.stdout + r.stderr).split("\\n").filter((l) => !l.includes("config.yaml")).join("\\n"), "\\nCALLS\\n" + r.ghCalls.map((c) => c.join(" ").replace(\/\\s+\/g, " ").slice(0, 100)).join("\\n"));\n    return r;/' $T
ATOMATON_GH_CALLS_FILE= bun test ./$T -t "$1" 2>&1 | awk '/^OUT/{p=1} p' | head -${2:-45}
cp /tmp/atomaton-workspace/2396/pt.cur $T
