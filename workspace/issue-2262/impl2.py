p='src/workflows/atomaton-runner.wac.ts'
s=open(p).read()
s=s.replace('import { CacheAction } from "./actions/cache.ts";\n','import {\n  fetchRerankerStep,\n  restoreNpmCache,\n  restoreRerankerCache,\n  saveNpmCache,\n  saveRerankerCache,\n} from "./runner/caches.ts";\n')
open(p,'w').write(s)
p='src/entrypoints/tools/mcp/search.ts'
s=open(p).read()
a=s.index('  const { AutoTokenizer, AutoModelForSequenceClassification, env: transformersEnv }')
b=s.index('  // Concurrent jobs sharing this directory', a)
s=s[:a]+s[b:]
a=s.index('  transformersEnv.cacheDir = cacheDirectory();')
b=s.index('  log(`reranker ${model} loaded', a)
s=s[:a]+'''  const cacheDir = cacheDirectory();
  log(`model cache: ${cacheDir}`);
  const started = Date.now();
  const { tokenizer, cross } = await loadRerankerWeights(model, cacheDir);
'''+s[b:]
s=s.replace('// `@huggingface/transformers` is NOT imported here. See `loadRerankerOnce`.','// `@huggingface/transformers` is NOT imported here. See `loadRerankerWeights`.')
s=s.replace('import { MODEL_CACHE_DIR }','import { loadRerankerWeights } from "../../../adapters/runner/reranker-weights.ts";\nimport { MODEL_CACHE_DIR }')
open(p,'w').write(s)
p='tests/contract/generated-workflows.test.ts'
s=open(p).read()
s=s.replace('step(steps, "Cache the reranker model")','step(steps, "Restore the reranker model")')
open(p,'w').write(s)
