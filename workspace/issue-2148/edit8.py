p='src/entrypoints/machinery/request-stop.test.ts'
s=open(p).read()
s=s.replace('const posted = (r: ReturnType<typeof stop>) => commentWrites(r.ghCalls).map((write) => write.body);','const posted = (r: ReturnType<typeof stop>) => afterMark(r.ghCalls);')
i=s.index('describe(')
s=s[:i]+'''/** The comment bodies a stop posted, without the mark it writes on the typed issue first. */
const afterMark = (calls: string[][]) =>
  commentWrites(calls)
    .map((write) => write.body)
    .filter((body) => body !== stopRequestTagsOnly());

'''+s[i:]
s=s.replace('LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG }','LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG, stopRequestTagsOnly }')
open(p,'w').write(s)
