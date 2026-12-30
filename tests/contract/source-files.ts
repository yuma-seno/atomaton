import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** Every `.ts` under `src/` that is not a test or a test's support. */
export function productionSources(): string[] {
  return readdirSync("src", { recursive: true })
    .map(String)
    .map((name) => join("src", name).replaceAll("\\", "/"))
    .filter((path) => path.endsWith(".ts") && !path.endsWith(".test.ts") && !path.includes("/testing/"));
}

/** A file's text without its comments, so prose that names a command is not a use of it. */
export function codeOf(path: string): string {
  return readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "");
}
