/**
 * Loading the reranker through transformers.js, which downloads whatever the cache
 * directory does not hold. The search server and the runner's download step both come
 * here, so what the step caches is what the server asks for.
 */
import { statSync } from "node:fs";
import { join } from "node:path";

/** Which precision of the weights is loaded, and the file that choice names. */
export const RERANKER_DTYPE = "q8";
const WEIGHTS_FILE = "onnx/model_quantized.onnx";

export interface RerankerRef {
  model: string;
  revision: string;
}

export async function loadRerankerWeights({ model, revision }: RerankerRef, cacheDir: string) {
  // Imported here and not at the top: the package is large, and a search server that
  // never reranks should not pay for it.
  const { AutoTokenizer, AutoModelForSequenceClassification, env } = await import("@huggingface/transformers");
  env.cacheDir = cacheDir;
  const tokenizer = await AutoTokenizer.from_pretrained(model, { revision });
  const cross = await AutoModelForSequenceClassification.from_pretrained(model, { revision, dtype: RERANKER_DTYPE });
  return { tokenizer, cross };
}

/**
 * Throws unless every file loading needs is in the cache directory at the size the
 * repository holds at this revision.
 */
export async function verifyRerankerWeights({ model, revision }: RerankerRef, cacheDir: string): Promise<void> {
  // Without `recursive` the API leaves out everything under `onnx/`.
  const url = `https://huggingface.co/api/models/${model}/tree/${encodeURIComponent(revision)}?recursive=true`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const listed = (await response.json()) as { type: string; path: string; size: number }[];
  const sizes = new Map(listed.filter((entry) => entry.type === "file").map((entry) => [entry.path, entry.size]));

  const required = new Set([
    "config.json",
    "tokenizer.json",
    "tokenizer_config.json",
    WEIGHTS_FILE,
    // A large model keeps its weights beside the graph, as `<file>_data` and so on.
    ...[...sizes.keys()].filter((path) => path.startsWith(WEIGHTS_FILE)),
  ]);
  // transformers.js (4.4.0) files `main` under the model name, any other revision below it.
  const dir = join(cacheDir, model, revision === "main" ? "" : revision);
  for (const file of required) {
    const expected = sizes.get(file);
    const actual = statSync(join(dir, file), { throwIfNoEntry: false })?.size;
    if (expected === undefined || actual !== expected) {
      throw new Error(`${model}@${revision}: ${file} is ${actual ?? "missing"}, the repository lists ${expected ?? "no such file"}`);
    }
  }
}
