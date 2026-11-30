import { readFileSync } from "node:fs";
import { globSync } from "node:fs";
const files = ["src/workflows/atomaton-runner.wac.ts", ...globSync("src/workflows/runner/*.ts").map(String)];
for (const f of files) {
  const text = readFileSync(f, "utf8");
  const importBlock = text.split("\n").filter((l) => l.startsWith("import "));
  const body = text.split("\n").filter((l) => !l.startsWith("import ")).join("\n");
  const names: string[] = [];
  for (const l of importBlock) {
    const inner = /\{ (.*) \} from/.exec(l)?.[1];
    if (!inner) continue;
    for (const part of inner.split(",")) {
      const t = part.trim().replace(/^type\s+/, "");
      names.push(t.split(/\s+as\s+/).pop()!);
    }
  }
  const unused = names.filter((n) => !new RegExp(`(?<![\\w$])${n.replace(/\$/g, "\\$")}(?![\\w$])`).test(body));
  console.log(`${f}: imports=${names.length} unused=[${unused.join(", ")}]`);
}
