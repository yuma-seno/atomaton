/**
 * Loading the reranker through transformers.js, which downloads whatever the cache
 * directory does not hold. The search server and the runner's download step both come
 * here, so what the step caches is what the server asks for.
 */

export async function loadRerankerWeights(model: string, cacheDir: string) {
  // Imported here and not at the top: the package is large, and a search server that
  // never reranks should not pay for it.
  const { AutoTokenizer, AutoModelForSequenceClassification, env } = await import("@huggingface/transformers");
  env.cacheDir = cacheDir;
  const tokenizer = await AutoTokenizer.from_pretrained(model);
  const cross = await AutoModelForSequenceClassification.from_pretrained(model, { dtype: "q8" });
  return { tokenizer, cross };
}
