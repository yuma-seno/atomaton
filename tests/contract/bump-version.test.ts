import { afterEach, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const script = join(import.meta.dir, "../../.github/atomaton/scripts/bump-version.sh");
const sample = (version: string) => `{\n  "name": "x",\n  "version": "${version}",\n  "scripts": {\n    "a": "b"\n  }\n}\n`;

const dirs: string[] = [];
afterEach(() => {
  while (dirs.length) rmSync(dirs.pop()!, { recursive: true, force: true });
});

function bump(version: string, arg?: string) {
  const dir = mkdtempSync(join(tmpdir(), "bump-"));
  dirs.push(dir);
  writeFileSync(join(dir, "package.json"), sample(version));
  const r = Bun.spawnSync(["bash", script, ...(arg === undefined ? [] : [arg])], { cwd: dir });
  return { code: r.exitCode, pkg: readFileSync(join(dir, "package.json"), "utf8"), files: readdirSync(dir) };
}

describe("bump-version.sh", () => {
  test.each([
    ["patch", "0.45.18", "0.45.19"],
    ["minor", "0.45.18", "0.46.0"],
    ["major", "0.45.18", "1.0.0"],
  ])("%s", (arg, from, to) => {
    const r = bump(from, arg);
    expect(r.code).toBe(0);
    // Only the version line differs: the rest of the file is byte-identical.
    expect(r.pkg).toBe(sample(to));
    expect(r.files).toEqual(["package.json"]);
  });

  test("an invalid or missing argument fails and changes nothing", () => {
    for (const arg of ["huge", undefined]) {
      const r = bump("1.2.3", arg);
      expect(r.code).not.toBe(0);
      expect(r.pkg).toBe(sample("1.2.3"));
    }
  });

  test("this repository declares it, with package.json as the only path", () => {
    const cfg = Bun.YAML.parse(readFileSync(join(import.meta.dir, "../../.github/atomaton/config.yaml"), "utf8")) as any;
    expect(cfg.release.bump).toEqual({ command: "./.github/atomaton/scripts/bump-version.sh", paths: ["package.json"] });
  });
});
