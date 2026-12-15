import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const DESIGN = join(process.cwd(), "src/content/skills/design");
const RENDER = join(DESIGN, "diagram/scripts/render.mjs");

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
});
