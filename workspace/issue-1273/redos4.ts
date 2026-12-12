const SVG_PREAMBLE = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>)/i;
const ROOT_SEARCH_CHARS = 2_048;
function rootIsSvg(body: string): boolean {
  let rest = body.slice(0, ROOT_SEARCH_CHARS);
  for (;;) {
    const next = rest.replace(SVG_PREAMBLE, "");
    if (next === rest) return /^\s*<svg[\s>:]/i.test(rest);
    rest = next;
  }
}
const body = " ".repeat(8_000) + "<html>";
for (let i = 0; i < 3; i += 1) {
  const t = performance.now();
  rootIsSvg(body);
  console.log(`8000 spaces + <html>: ${(performance.now() - t).toFixed(3)}ms`);
}
