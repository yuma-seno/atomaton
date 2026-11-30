import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
const SRC = join(process.cwd(), "src");
function sources(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) sources(path, out);
    else if (entry.name.endsWith(".ts")) out.push(path);
  }
  return out;
}
function named(file) { return relative(SRC, file).split(sep).join("/"); }
function importsOf(file) {
  const text = readFileSync(file, "utf8");
  const found = [];
  for (const [, specifier] of text.matchAll(/from\s+"(\.[^"]+)"/g)) {
    if (specifier !== undefined) found.push(named(resolve(dirname(file), specifier)));
  }
  return found;
}
const FILES = sources(SRC);
const bad = [];
const segments = new Map(); // from -> Set(to)
for (const file of FILES.filter((f) => !f.endsWith(".test.ts"))) {
  for (const target of importsOf(file)) {
    const from = named(file).split("/")[0];
    const to = target.split("/")[0];
    if (to === "...") { bad.push(`${named(file)} -> ${target} (outside src)`); continue; }
    if (to !== from) {
      (!segments.has(from)) && segments.set(from, new Set());
      segments.get(from).add(to);
    }
  }
}
for (const [from, tos] of [...segments].sort()) console.log(`${from} -> [${[...tos].sort().join(", ")}]`);
console.log("outside-src:", bad);
console.log("top-level entries:", readdirSync(SRC, { withFileTypes: true }).map((e) => e.isDirectory() ? e.name + "/" : e.name).sort().join(", "));
console.log("ts files in content:", sources(join(SRC, "content")).length);
