const OLD = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|\s)*<svg[\s>:]/i;
const PREAMBLE = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>)/i;
function rootIsSvg(body: string): boolean {
  let rest = body;
  for (;;) {
    const next = rest.replace(PREAMBLE, "");
    if (next === rest) return /^\s*<svg[\s>:]/i.test(rest);
    rest = next;
  }
}
for (const n of [16, 20, 22, 24, 26, 28]) {
  const body = " ".repeat(n) + "<html><body>hi</body></html>";
  let t = performance.now();
  OLD.test(body);
  const oldMs = performance.now() - t;
  t = performance.now();
  rootIsSvg(body);
  const newMs = performance.now() - t;
  console.log(`spaces=${n} old=${oldMs.toFixed(2)}ms new=${newMs.toFixed(3)}ms`);
}
const big = " ".repeat(200_000) + "<html>";
let t = performance.now();
console.log("new on 200k spaces:", rootIsSvg(big), (performance.now() - t).toFixed(2) + "ms");
