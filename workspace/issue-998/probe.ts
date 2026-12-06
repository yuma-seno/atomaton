const { readRunWatchThread, readers } = await import("/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts");
const { handbackStands } = await import("/home/runner/work/atomaton/atomaton/src/domain/work/handback.ts");
const t = readRunWatchThread("owner/repo", "42").entries;
console.error("ENTRIES", JSON.stringify(t));
console.error("VERDICT", JSON.stringify(handbackStands({ thread: t, readers, checks: undefined, checksScope: "none", nodeClosed: false, anchor: { newest: 900, ask: 55, run: 4359 }, justWritten: false })));
