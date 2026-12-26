import sys
p=sys.argv[1]; s=open(p).read()
a="    return { status: r.status, stdout: r.stdout, stderr: r.stderr, ghCalls };"
s=s.replace(a,'''    if (process.env.CALL_LOG)
      require("node:fs").appendFileSync(process.env.CALL_LOG, `${scriptAbsPath.split("/").at(-1)}\\t${ghCalls.length}\\t${ghCalls.filter((c) => c[0] === "api" || c[0] === "pr" || c[0] === "issue" || c[0] === "run" || c[0] === "label").length}\\t${args.join(" ").includes("--type pr") || ghCalls.some((c) => c[0] === "pr" && c[1] === "view") ? "PR" : "Issue"}\\n`);
'''+a)
open(p,'w').write(s)
