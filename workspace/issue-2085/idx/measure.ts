const r = process.cwd();
const { withDerived } = await import(r + "/src/adapters/github/issue-index.ts");
const j = JSON.parse(await Bun.file("/tmp/atomaton-workspace/idx/issue-index.json").text());
const mb = (s: string) => (Buffer.byteLength(s)/1e6).toFixed(2) + " MB";
for (const k of ["issues","chunks","bm25"]) console.log(k, mb(JSON.stringify(j[k] ?? null)));
const { bm25, chunks, ...core } = j;
const s = JSON.stringify(core);
console.log("core", mb(s), "gzip", mb(Buffer.from(Bun.gzipSync(Buffer.from(s))).toString("latin1")), "n", j.issues.length);
for (let i=0;i<3;i++){ let t=performance.now(); const c = JSON.parse(s); const p=performance.now()-t; t=performance.now(); withDerived(c); console.log("parse core",p.toFixed(0),"derive",(performance.now()-t).toFixed(0),"ms"); }
const full = await Bun.file("/tmp/atomaton-workspace/idx/issue-index.json").text();
let t=performance.now(); JSON.parse(full); console.log("parse full",(performance.now()-t).toFixed(0),"ms");
