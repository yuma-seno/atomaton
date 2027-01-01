# #2552 implementation notes (tests committed first)
- Pin: onnx-community/bge-reranker-v2-m3-ONNX @ 6f5ff65298512715a1e669753bc754d2bc8f367b (HF API, model main sha)
- transformers.js 4.4.0, measured with a real download: revision != main -> <cacheDir>/<model>/<revision>/<file>
  q8 files: config.json 848, tokenizer.json 17082900, tokenizer_config.json 1203, onnx/model_quantized.onnx 570727094; real scoring worked
- Plan: config.ts getReranker() -> {model, revision, dtype} (replaces getRerankerModel; DEFAULT revision constant only when model == DEFAULT_RERANKER,
  settings.reranker_revision overrides, else "main"); pass revision to both from_pretrained (explicitly, also "main")
- Key: atomaton-reranker-<model>-<revision>-<dtype>; drop restore-keys (and its comment) in workflows/runner/caches.ts
- fetch-reranker: after load, compare required files with GET huggingface.co/api/models/<m>/tree/<rev>?recursive=true
  (config.json, tokenizer.json, tokenizer_config.json, onnx/model_quantized.onnx + anything starting with that, e.g. _data); exit 1 on mismatch
- docs/reference/tools.md: add reranker_revision; say an unpinned other model keeps first downloaded `main`; also say so in PR body (update_pr)
