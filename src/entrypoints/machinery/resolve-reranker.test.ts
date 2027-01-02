import { describe, expect, test } from "bun:test";
import { DEFAULT_RERANKER } from "../../adapters/runner/config.ts";
import { resolvedCacheKey } from "./testing/reranker.ts";

const DEFAULT_MODEL_KEY = "atomaton-reranker-onnx-community-bge-reranker-v2-m3-ONNX";

describe("the reranker cache key", () => {
  // A key is never rewritten, so whatever decides the files has to be in it.
  test("names the default model's pinned commit and its dtype", () => {
    expect(resolvedCacheKey()).toMatch(new RegExp(`^${DEFAULT_MODEL_KEY}-[0-9a-f]{40}-q8$`));
    expect(resolvedCacheKey({ reranker_model: DEFAULT_RERANKER })).toBe(resolvedCacheKey());
  });

  // `actions/cache` also takes the key as a prefix, so the old key must not start with it.
  test("does not reach an entry saved under the model name alone", () => {
    const key = resolvedCacheKey();
    expect(key).not.toBe(DEFAULT_MODEL_KEY);
    expect(DEFAULT_MODEL_KEY.startsWith(key)).toBe(false);
  });

  // The default's commit does not exist in another model's repository.
  test("keys another model on main, with the characters a key cannot hold folded", () => {
    expect(resolvedCacheKey({ reranker_model: "owner/model:v2" })).toBe("atomaton-reranker-owner-model-v2-main-q8");
  });

  test("keys the revision the project names", () => {
    expect(resolvedCacheKey({ reranker_model: "owner/model", reranker_revision: "abc123" })).toBe(
      "atomaton-reranker-owner-model-abc123-q8",
    );
  });
});
