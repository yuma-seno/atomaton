import { describe, expect, test } from "bun:test";
import { fetchReranker, REPOSITORY_FILES, resolvedCacheKey } from "./testing/reranker.ts";

const OTHER = { reranker_model: "owner/model" };

describe("the reranker download step", () => {
  test("loads the commit and dtype the cache key names, and succeeds on a whole download", () => {
    const [, pinned] = /-([0-9a-f]{40})-q8$/.exec(resolvedCacheKey()) ?? [];
    const { status, stderr, loads } = fetchReranker();

    expect(loads.map((load) => load.revision), stderr).toEqual([pinned ?? "a pinned commit", pinned ?? "a pinned commit"]);
    expect(loads.at(-1)?.dtype).toBe("q8");
    expect(status, stderr).toBe(0);
  });

  test.each([
    [{}, "main"],
    [{ reranker_revision: "abc123" }, "abc123"],
  ])("loads another model with %o at %s", (settings, revision) => {
    const { status, stderr, loads } = fetchReranker({ ...OTHER, ...settings });

    expect(loads.map((load) => load.revision), stderr).toEqual([revision, revision]);
    expect(status, stderr).toBe(0);
  });

  // A failed step is what keeps the workflow from saving the directory.
  test.each(Object.keys(REPOSITORY_FILES))("fails when %s is missing", (file) => {
    const { [file]: _, ...downloaded } = REPOSITORY_FILES;

    expect(fetchReranker(OTHER, { downloaded }).status).toBe(1);
  });

  test("fails when a file is shorter than the repository's", () => {
    const downloaded = { ...REPOSITORY_FILES, "onnx/model_quantized.onnx": 99 };

    expect(fetchReranker(OTHER, { downloaded }).status).toBe(1);
  });

  // A large model keeps its weights beside the graph.
  test("fails when the weights kept beside the graph are missing", () => {
    const listed = { ...REPOSITORY_FILES, "onnx/model_quantized.onnx_data": 500 };

    expect(fetchReranker(OTHER, { listed }).status).toBe(1);
  });

  test("fails when what the repository holds cannot be read", () => {
    expect(fetchReranker(OTHER, { listed: null }).status).toBe(1);
  });
});
