import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";
import { boxFont } from "./box-font.ts";

const DESIGN = join(process.cwd(), "src/content/skills/design");
const RENDER = join(DESIGN, "diagram/scripts/render.mjs");
const DEPS = join(process.cwd(), "src/content/skills/docs/customer-doc/scripts/deps.mjs");

const ASCII = String.fromCharCode(...Array.from({ length: 95 }, (_, i) => 32 + i));

/** Screenshot a page on a machine whose only font covers ASCII and `covered`. */
function shoot(body: string, covered: string): { status: number | null; stderr: string } {
  const dir = mkdtempSync(join(tmpdir(), "shot-"));
  try {
    mkdirSync(join(dir, "fonts"));
    writeFileSync(join(dir, "fonts/box.ttf"), boxFont(ASCII + covered));
    const conf = join(dir, "fonts.conf");
    writeFileSync(conf, `<fontconfig><dir>${join(dir, "fonts")}</dir><cachedir>${join(dir, "cache")}</cachedir></fontconfig>`);
    const page = join(dir, "page.html");
    writeFileSync(page, `<!doctype html><meta charset="utf-8"><body>${body}</body>`);
    const run = spawnSync(process.execPath, [join(DESIGN, "screenshot/scripts/shot.mjs"), page, join(dir, "page.png")], {
      encoding: "utf8",
      env: { ...process.env, FONTCONFIG_FILE: conf },
    });
    return { status: run.status, stderr: run.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function render(spec: unknown): { status: number | null; stderr: string; svg: string } {
  const dir = mkdtempSync(join(tmpdir(), "render-"));
  try {
    const specPath = join(dir, "spec.json");
    const out = join(dir, "out.svg");
    writeFileSync(specPath, JSON.stringify(spec));
    const run = spawnSync(process.execPath, [RENDER, specPath, "-o", out], { encoding: "utf8" });
    let svg = "";
    try {
      svg = readFileSync(out, "utf8");
    } catch {
      /* a refused spec writes nothing */
    }
    return { status: run.status, stderr: run.stderr, svg };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("diagram render.mjs", () => {
  test("a decision spec with two nodes of one id is refused", () => {
    const result = render({
      kind: "decision",
      nodes: [
        { id: "a", text: "first" },
        { id: "a", text: "second" },
      ],
      edges: [],
    });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('duplicate node id "a"');
  });

  test("a sequence message to the sender itself is drawn with an arrow that has length", () => {
    const result = render({
      kind: "sequence",
      actors: ["A", "B"],
      messages: [{ from: "A", to: "A", text: "think" }],
    });
    expect(result.status).toBe(0);
    const line = result.svg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#6b7280"/g)?.at(-1);
    expect(line).toBeDefined();
    const [, x1, , x2] = line!.match(/x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)"/)!;
    expect(Number(x2) - Number(x1)).toBeGreaterThan(10);
  });
});

describe("explainer-video preview-plan.mjs", () => {
  test("the last frame keeps its own entry when a segment's preview lands on the same frame", async () => {
    const { previewPlan } = await import(join(DESIGN, "explainer-video/scripts/preview-plan.mjs"));
    // A 1-second video at 2fps has two frames; both segments' 65% points round onto them.
    const plan = previewPlan(
      [
        { s: 0, e: 0.5 },
        { s: 0.5, e: 1 },
      ],
      { scale: 1, fps: 2, frames: 2 },
    );
    expect(plan.map((entry: { which: unknown }) => entry.which)).toEqual([0, 1, "last"]);
    const last = plan.at(-1);
    expect(last.frame).toBe(1);
    expect(plan[1].frame).toBe(last.frame);
  });

  test("every preview frame is inside the video", async () => {
    const { previewPlan } = await import(join(DESIGN, "explainer-video/scripts/preview-plan.mjs"));
    const plan = previewPlan([{ s: 0, e: 100 }], { scale: 1, fps: 30, frames: 90 });
    for (const { frame } of plan) {
      expect(frame).toBeGreaterThanOrEqual(0);
      expect(frame).toBeLessThanOrEqual(89);
    }
  });
});

describe("screenshot shot.mjs", () => {
  test("an input path becomes a file URL that keeps #, ? and % as part of the name", async () => {
    const { inputUrl } = await import(join(DESIGN, "screenshot/scripts/shot.mjs"));
    const url = new URL(inputUrl("a#b?c%d.html", "/work/dir"));
    expect(url.hash).toBe("");
    expect(url.search).toBe("");
    expect(url.href).toBe(pathToFileURL("/work/dir/a#b?c%d.html").href);
  });

  test("--help exits 0 and prints the usage", () => {
    const run = spawnSync(process.execPath, [join(DESIGN, "screenshot/scripts/shot.mjs"), "--help"], { encoding: "utf8" });
    expect(run.status).toBe(0);
    expect(run.stdout).toContain("usage:");
  });

  test.each([
    ["Hangul", "한글"],
    ["Arabic", "العربية"],
    ["Hebrew", "עברית"],
    ["Thai", "ภาษาไทย"],
    ["Devanagari", "हिन्दी"],
  ])(
    "%s exits 1 and is named when no font draws it, and exits 0 when one does",
    (script, text) => {
      const without = shoot(`<p>${text}</p>`, "");
      expect(without.status).toBe(1);
      expect(without.stderr).toContain(script);
      expect(shoot(`<p>${text}</p>`, text).status).toBe(0);
    },
    60_000,
  );

  test(
    "Arabic at the end of a long page with more than 64 distinct Japanese characters is still found",
    () => {
      const japanese = String.fromCodePoint(...Array.from({ length: 100 }, (_, i) => 0x4e00 + i));
      const result = shoot(`<p>${japanese.repeat(50)}</p><p>العربية</p>`, japanese);
      expect(result.status).toBe(1);
      expect(result.stderr).toContain("Arabic");
    },
    60_000,
  );
});

describe("customer-doc deps.mjs cjkFonts", () => {
  /** Run `cjkFonts` where `fc-list` lists `listed` and `apt-get` cannot download. */
  function fontsStep(listed: string): string {
    const dir = mkdtempSync(join(tmpdir(), "cjk-"));
    try {
      for (const [name, body] of [
        ["fc-list", `[ "$1" = ":lang=ja" ] && printf '%s' '${listed}'\nexit 0`],
        ["apt-get", "exit 1"],
      ] as const) {
        writeFileSync(join(dir, name), `#!/bin/sh\n${body}\n`);
        chmodSync(join(dir, name), 0o755);
      }
      const run = spawnSync(
        process.execPath,
        ["-e", `const m = await import(${JSON.stringify(DEPS)}); m.cjkFonts(); console.log(JSON.stringify(m.deps));`],
        { encoding: "utf8", env: { ...process.env, XDG_CACHE_HOME: dir, PATH: `${dir}${delimiter}${process.env.PATH}` } },
      );
      return run.stdout;
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("whether to fetch fonts follows what fontconfig lists for Japanese, wherever the files are", () => {
    expect(fontsStep("")).toContain("failed");
    expect(fontsStep("/usr/local/share/fonts/atomaton/a.otf: A\n")).toContain("system");
  });
});

describe("an adopter's run can start the screenshot script", () => {
  test("the shipped package list installs playwright-core with no tools.packages", () => {
    const shipped = JSON.parse(readFileSync(join(process.cwd(), "src/entrypoints/tools/packages.json"), "utf8"));
    expect(shipped.bun).toContain("playwright-core");
  });

  test("a missing package is reported by the script, even where bun cannot write its cache", () => {
    const dir = mkdtempSync(join(tmpdir(), "shot-nopkg-"));
    const cache = join(dir, "cache");
    try {
      // Copied out of the repository, so that no `node_modules` above the scripts has the package.
      for (const skill of ["screenshot", "explainer-video"]) cpSync(join(DESIGN, skill), join(dir, skill), { recursive: true });
      writeFileSync(join(dir, "page.html"), "<p>a</p>");
      mkdirSync(cache, { mode: 0o500 });
      const run = spawnSync(process.execPath, [join(dir, "screenshot/scripts/shot.mjs"), "page.html", "page.png"], {
        encoding: "utf8",
        cwd: dir,
        env: { PATH: process.env.PATH, HOME: dir, BUN_INSTALL_CACHE_DIR: cache },
      });
      expect(run.stderr).toContain("playwright-core is not installed");
      expect(run.status).toBe(1);
    } finally {
      chmodSync(cache, 0o700);
      rmSync(dir, { recursive: true, force: true });
    }
  }, 60_000);
});
