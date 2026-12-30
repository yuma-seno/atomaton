sed -i 's|^    expect(r.ghCalls.filter((call) => call\[0\] === "workflow".*|    console.log(r.stderr, r.ghCalls.filter((c) => /905/.test(c.join(" ")) \|\| c[0] === "workflow").map((c) => c.join(" ").slice(0, 110)).join("\\n"));\n&|' src/entrypoints/machinery/unfreeze-tree.test.ts
bun test src/entrypoints/machinery/unfreeze-tree.test.ts -t "waiting for CI" 2>&1 | head -80
sed -i '/console.log(r.stderr, r.ghCalls/d' src/entrypoints/machinery/unfreeze-tree.test.ts
