// Verbatim from src/entrypoints/tools/mcp/web.ts (same pattern, same loop).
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
const cases: [string, string][] = [
  ["200k leading spaces then <html>", " ".repeat(200_000) + "<html>"],
  ["200k spaces then <svg>", " ".repeat(200_000) + '<svg xmlns="http://www.w3.org/2000/svg">'],
  ["10k processing instructions", "<?x?>".repeat(10_000) + "<html>"],
  ["200k spaces then more spaces", " ".repeat(200_000)],
  ["plain html body", "<!DOCTYPE html>\n<html><body>hi</body></html>"],
];
for (const [name, body] of cases) {
  const t = performance.now();
  const answer = rootIsSvg(body);
  console.log(`${name}: ${answer}, ${(performance.now() - t).toFixed(3)}ms`);
}
console.log("correctness:",
  rootIsSvg('<svg xmlns="http://www.w3.org/2000/svg"/>'),
  rootIsSvg('<?xml version="1.0"?>\n<!-- c -->\n<!DOCTYPE svg PUBLIC "x">\n<svg>'),
  rootIsSvg('<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n<svg>'),
  rootIsSvg('<svg:svg xmlns:svg="x"/>'),
  rootIsSvg(""),
  rootIsSvg("<html><svg/></html>"));
