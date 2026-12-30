p="src/entrypoints/machinery/lib/open-pull-request.test.ts"
s=open(p).read()
def sub(old,new):
    global s
    assert s.count(old)==1,old
    s=s.replace(old,new)
a=s.index("/**\n * Ask the real module, with a fake `gh`"); b=s.index("function search(",a)
s=s[:a]+'''/**
 * Ask the real module, with a fake `gh` that records what it was given and answers `OURS`.
 * The token is minted the way a caller has to: through the boundary, inside the child,
 * from the secret.
 */
'''+s[b:]
sub('function search(token: string, options: { answer?: unknown[]; refuse?: boolean } = {}): Ran {','function search(token: string): Ran {')
sub('''      (options.refuse
        ? 'console.error("HTTP 403: Resource not accessible by integration");\\nprocess.exit(1);\\n'
        : `process.stdout.write(${JSON.stringify(JSON.stringify(options.answer ?? OURS))});\\n`),''','''      `process.stdout.write(${JSON.stringify(JSON.stringify(OURS))});\\n`,''')
sub('import { prOnHead, type PrOnHead } from "./open-pull-request.ts";\n','import { updateTokenFromEnv } from "../../../adapters/github/update-token.ts";\nimport { prOnHead, type PrOnHead } from "./open-pull-request.ts";\n')
open(p,"w").write(s)
