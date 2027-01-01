/**
 * Running the two reranker steps the way the workflow does: as scripts, against a
 * project's config.yaml. Only Hugging Face is faked -- the library that downloads and
 * the API that lists a repository's files.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { CONFIG_FILE, MACHINERY_ROOT_VAR } from "../../../domain/machinery/machinery-layout.ts";
import { hermeticEnv } from "./harness.ts";

export interface SearchSettings {
  reranker_model?: string;
  reranker_revision?: string;
}

/** The files a reranker repository holds at one commit, by size. */
export const REPOSITORY_FILES: Record<string, number> = {
  "config.json": 8,
  "tokenizer.json": 20,
  "tokenizer_config.json": 12,
  "onnx/model_quantized.onnx": 100,
};

/** What a repository also holds and loading never downloads. */
const UNUSED_FILES: Record<string, number> = {
  "README.md": 30,
  "onnx/model.onnx": 40,
  "onnx/model.onnx_data": 900,
};

/**
 * `FAKE_HUB` says what the repository lists and what a download leaves on disk, laid out
 * as transformers.js 4.4.0 does: `<model>/<file>` for `main`, `<model>/<revision>/<file>`
 * for any other revision. Each load is printed, so a test can see what was asked for.
 */
const FAKE_HUGGING_FACE = `
  import { plugin } from "bun";
  import { mkdirSync, writeFileSync } from "node:fs";
  import { dirname, join } from "node:path";
  const { listed, downloaded } = JSON.parse(process.env.FAKE_HUB);
  const env = {};
  let asked;
  const from_pretrained = (model, options = {}) => {
    const revision = options.revision ?? "main";
    asked = { model, revision };
    console.log("load " + JSON.stringify({ model, revision: options.revision, dtype: options.dtype }));
    for (const [file, size] of Object.entries(downloaded)) {
      const path = join(env.cacheDir, model, revision === "main" ? "" : revision, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, "x".repeat(size));
    }
    return Promise.resolve({});
  };
  globalThis.fetch = async (input) => {
    const { pathname, searchParams } = new URL(String(input.url ?? input));
    if (listed === null || pathname !== "/api/models/" + asked.model + "/tree/" + asked.revision) {
      return new Response("not found", { status: 404 });
    }
    const files = Object.entries(listed).map(([path, size]) => ({ type: "file", path, size }));
    if (searchParams.get("recursive") === "true") return Response.json(files);
    // As the real API does: a directory is one row, and what is in it is left out.
    const dirs = new Set(files.filter((f) => f.path.includes("/")).map((f) => f.path.split("/")[0]));
    return Response.json([
      ...files.filter((f) => !f.path.includes("/")),
      ...[...dirs].map((path) => ({ type: "directory", path, size: 0 })),
    ]);
  };
  plugin({
    name: "fake-hugging-face",
    setup(build) {
      build.module("@huggingface/transformers", () => ({
        loader: "object",
        exports: {
          env,
          AutoTokenizer: { from_pretrained },
          AutoModelForSequenceClassification: { from_pretrained },
        },
      }));
    },
  });
`;

function inProject<T>(settings: SearchSettings, run: (root: string, env: NodeJS.ProcessEnv) => T): T {
  const root = mkdtempSync(join(tmpdir(), "atomaton-reranker-"));
  try {
    const config = join(root, CONFIG_FILE);
    mkdirSync(dirname(config), { recursive: true });
    writeFileSync(config, JSON.stringify({ tools: { servers: { search: { settings } } } }));
    return run(root, { ...hermeticEnv(), [MACHINERY_ROOT_VAR]: root });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/** The key the workflow restores and saves the model under. */
export function resolvedCacheKey(settings: SearchSettings = {}): string {
  return inProject(settings, (root, env) => {
    const output = join(root, "output");
    const script = join(import.meta.dir, "..", "resolve-reranker.ts");
    const { status, stderr } = spawnSync("bun", [script], { env: { ...env, GITHUB_OUTPUT: output }, encoding: "utf8" });
    if (status !== 0) throw new Error(stderr);
    return /^cache_key=(.*)$/m.exec(readFileSync(output, "utf8"))?.[1] ?? "";
  });
}

export interface FakeHub {
  /** What the API lists beside `UNUSED_FILES`; `null` when it does not answer. */
  listed?: Record<string, number> | null;
  /** What the download leaves on disk. */
  downloaded?: Record<string, number>;
}

/** The download step, whose exit status decides whether the cache is saved. */
export function fetchReranker(settings: SearchSettings = {}, hub: FakeHub = {}) {
  return inProject(settings, (root, env) => {
    const preload = join(root, "fake-hugging-face.js");
    writeFileSync(preload, FAKE_HUGGING_FACE);
    const script = join(import.meta.dir, "..", "fetch-reranker.ts");
    const { listed = REPOSITORY_FILES, downloaded = REPOSITORY_FILES } = hub;
    const { status, stdout, stderr } = spawnSync(
      "bun",
      ["--preload", preload, script, "--dir", join(root, "cache")],
      {
        env: { ...env, FAKE_HUB: JSON.stringify({ listed: listed && { ...UNUSED_FILES, ...listed }, downloaded }) },
        encoding: "utf8",
      },
    );
    const loads = stdout
      .split("\n")
      .filter((line) => line.startsWith("load "))
      .map((line) => JSON.parse(line.slice("load ".length)) as { model: string; revision?: string; dtype?: string });
    return { status, stderr, loads };
  });
}
