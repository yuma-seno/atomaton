const re=[/["'`]pr["'`]\s*,\s*["'`](create|list)["'`]/, /\/pulls(?=[?"'`])/];
for (const f of ["src/adapters/github/issue-branches.ts","src/adapters/github/merge-queue-thread.ts","src/adapters/github/work-tree.ts","src/entrypoints/machinery/fetch-events.ts","src/entrypoints/machinery/lib/open-pull-request.ts","src/entrypoints/tools/mcp/lib/github/git.ts","src/entrypoints/tools/mcp/lib/github/pr-read.ts","src/entrypoints/tools/mcp/lib/github/pr-write.ts","src/entrypoints/machinery/update-atomaton.ts"]) {
  const old = Bun.spawnSync(["git","show",`HEAD:${f}`]).stdout.toString().replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm,"");
  console.log(f, re.some(r=>r.test(old)));
}
