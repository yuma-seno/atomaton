import re
def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) >= 1, (p, old)
    open(p, 'w').write(s.replace(old, new, count))

p='src/workflows/actions/cache.ts'
s=open(p).read()
a=s.index('export class CacheAction extends'); b=s.index('/** `actions/cache/restore@v4`')
s=s[:a]+s[b:]
a=s.index('/**\n * cache.ts'); b=s.index('import { CustomAction')
s='''/**
 * cache.ts — Typed wrappers for `actions/cache`'s restore and save halves.
 *
 * There is no wrapper for `actions/cache@v4` itself: it saves when the job ends, which in
 * a job that runs a pull request's code stores whatever that code left at the path, under
 * a key later runs restore from. A save is a step of its own, placed before such code.
 */
'''+s[b:]
open(p,'w').write(s)

p='src/workflows/actions/environment-setup.ts'
sub(p,'import { CacheAction, CacheRestoreAction } from "./cache.ts";','import { CacheRestoreAction, CacheSaveAction } from "./cache.ts";')
sub(p,'import { TypedOutputsStep } from "./base.ts";','import { Condition, TypedOutputsStep } from "./base.ts";')
s=open(p).read()
a=s.index(' * `restoreOnly` is for a job'); b=s.index(' */\nexport function systemSetupSteps')
s=s[:a]+''' * The cache is saved as soon as the setup has run, before any code of the job's tree.
 * `restoreOnly` leaves the save out, for a job that may only read the cache.
'''+s[b:]
a=s.index('  const Cache = restoreOnly'); b=s.index('  const setup = new TypedOutputsStep<"names">')
s=s[:a]+'''  const cached = { path: plan.outputs["cache-paths"], key: plan.outputs["cache-key"] };
  const cache = new CacheRestoreAction({
    name: "Restore the environment extras' cache",
    id: "environment-extras-cache",
    if: `${plan.rawOutputs["cache-key"]} != ''`,
    with: cached,
  });
'''+s[b:]
s=s.replace('''  return [plan, cache, setup];''','''  if (restoreOnly) return [plan, cache, setup];
  // The key is asked too: a skipped restore leaves `cache-hit` empty, which is not 'true'.
  const save = new CacheSaveAction({
    name: "Save the environment extras' cache",
    if: Condition.isNot(plan.rawOutputs["cache-key"], "").and(Condition.isNot(cache.rawOutputs["cache-hit"], "true")),
    with: cached,
  });
  return [plan, cache, setup, save];''')
open(p,'w').write(s)

p='src/workflows/atomaton-runner.wac.ts'
s=open(p).read()
a=s.index('  new CacheAction({\n    name: "Cache MCP'); b=s.index('  new TypedOutputsStep({\n    name: "Install MCP server packages"')
block=s[a:b]
s=s[:a]+'  restoreNpmCache,\n'+s[b:]
a=s.index('  new CacheAction({\n    name: "Cache the reranker')
b=s.index('  // Hooks are the one part',a)
s=s[:a]+'  restoreRerankerCache,\n'+s[b:]
sub_old='  ...systemSetupSteps(EXPORTED_MACHINERY, { agent: "${{ inputs.agent }}" }),\n'
assert sub_old in s
s=s.replace(sub_old, sub_old+'''  // Saved here, while nothing of the pull request's tree has run; nothing saves after it
  // does (#2503).
  saveNpmCache,
  fetchRerankerStep,
  saveRerankerCache,
''')
s=s.replace('  rerankerModelStep,\n  restoreRerankerCache,','  rerankerModelStep,\n  restoreRerankerCache,')
open(p,'w').write(s)
