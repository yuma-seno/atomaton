import re
p="src/entrypoints/machinery/lib/open-pull-request.test.ts"
s=open(p).read()
s=s.replace(''' * The seam is the fake `gh`'s own environment, one function deep (`ghReadAs` builds the
 * child's env). Nothing above it can see which token a read carried, or what GitHub
 * answered.
 */''',''' * Which answer a listing amounts to is asked with a fake of the component's listing. Which
 * token and which question it was are only visible at the fake `gh`, one process down
 * (`ghReadAs` builds the child's env).
 */''')
a=s.index('describe("prOnHead", () => {')
head, body = s[:a], s[a:]
helper='''/** The classification, over a fake of the component: what the listing answered. */
function answerTo(result: { code?: number; rows?: unknown[]; stderr?: string }): { answer: PrOnHead; stderr: string } {
  const token = updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: "the-pat" })!;
  const said: string[] = [];
  const spy = spyOn(console, "error").mockImplementation((line: string) => void said.push(line));
  try {
    const answer = prOnHead("o/r", "atomaton/update-v0.2.0", token, () => ({
      code: result.code ?? 0,
      stdout: JSON.stringify(result.rows ?? []),
      stderr: result.stderr ?? "",
    }));
    return { answer, stderr: said.join("\\n") };
  } finally {
    spy.mockRestore();
  }
}

'''
def rows(src):
    return src
# the classification cases
body=body.replace('search("the-pat", { answer: [{ number: 12, state: "OPEN", isCrossRepository: true }] })','answerTo({ rows: [{ number: 12, state: "OPEN", isCrossRepository: true }] })')
body=body.replace('search("the-pat", {\n      answer: [','answerTo({\n      rows: [')
body=re.sub(r'search\("the-pat", \{ answer: (\[\{ number: 4, state: "(?:CLOSED|MERGED)", isCrossRepository: false \}\]) \}\)',r'answerTo({ rows: \1 })',body)
body=body.replace('search("the-pat", { refuse: true })','answerTo({ code: 1, stderr: "HTTP 403: Resource not accessible by integration" })')
s=head+helper+body
s=re.sub(r'import \{ describe, expect, test \} from "bun:test";','import { describe, expect, spyOn, test } from "bun:test";',s)
open(p,"w").write(s)
