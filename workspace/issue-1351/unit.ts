const SEPARATORS = new Set(["|", ";", "&", "\n"]);
const DOUBLE_QUOTED_ESCAPABLE = new Set(["$", "`", '"', "\\", "\n"]);
function blankQuotedSeparators(text: string): string {
  const chars = text.split("");
  const original = text.split("");
  let quote: '"' | "'" | null = null;
  let openAt = -1;
  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index]!;
    if (quote === null) {
      if (char === '"' || char === "'") {
        quote = char;
        openAt = index;
      } else if (char === "\\") {
        index += 1;
      }
      continue;
    }
    if (char === quote) {
      quote = null;
      continue;
    }
    if (quote === '"' && char === "\\" && DOUBLE_QUOTED_ESCAPABLE.has(chars[index + 1] ?? "")) {
      index += 1;
      continue;
    }
    if (SEPARATORS.has(char)) chars[index] = " ";
  }
  if (quote !== null) {
    for (let index = openAt; index < chars.length; index += 1) chars[index] = original[index]!;
  }
  return chars.join("");
}
for (const t of ["echo a\\|curl b", "grep -rn \"a|curl b\" src/", "grep -rn \"a\\|curl b\" src/"]) {
  console.log(JSON.stringify(t), "->", JSON.stringify(blankQuotedSeparators(t)), "->", JSON.stringify(blankQuotedSeparators(t).split(/\s*(?:&&|\|\||[;|&\n])\s*/)));
}
