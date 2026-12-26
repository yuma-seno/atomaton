const nf = "https://raw.githubusercontent.com/notofonts/notofonts.github.io/fd17544827d0f0b9bb0c4c062f157bc2b324eea2/fonts";
const cjk = "https://raw.githubusercontent.com/notofonts/noto-cjk/523d033d6cb47f4a80c58a35753646f5c3608a78/Sans/OTC";
const urls: string[] = [];
for (const w of ["Regular", "Bold"]) urls.push(`${cjk}/NotoSansCJK-${w}.ttc`);
for (const s of ["Arabic","Hebrew","Thai","Devanagari","Bengali","Tamil","Telugu"]) for (const w of ["Regular","Bold"]) urls.push(`${nf}/NotoSans${s}/hinted/ttf/NotoSans${s}-${w}.ttf`);
const t0 = performance.now();
let total = 0;
await Promise.all(urls.map(async (u) => {
  const t = performance.now();
  const r = await fetch(u);
  if (!r.ok) return console.log("FAIL", r.status, u);
  const b = new Uint8Array(await r.arrayBuffer());
  await Bun.write(process.argv[2] + "/" + u.split("/").pop(), b);
  total += b.length;
  console.log(u.split("/").pop(), b.length, new Bun.CryptoHasher("sha256").update(b).digest("hex"), ((performance.now()-t)/1000).toFixed(2));
}));
console.log("total", total, "seconds", ((performance.now()-t0)/1000).toFixed(2));
