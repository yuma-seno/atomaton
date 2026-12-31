import re
def edit(path, fn):
    s=open(path).read(); n=fn(s); assert n!=s,path; open(path,'w').write(n)
def sub(s,a,b,c=1):
    assert s.count(a)==c,(a,s.count(a)); return s.replace(a,b)
URL='GITHUB_SERVER_URL: pathToFileURL(dirname(cwd)).href'
def serve_after_bare(s):
    return re.sub(r'^([ \t]*)(git\(root, "init",[^\n]*"--bare"[^\n]*, remote\);)\n(?![ \t]*serveAsRepository)', lambda m: f'{m[1]}{m[2]}\n{m[1]}serveAsRepository(root, remote);\n', s, flags=re.M)
def helper(s):
    s=sub(s,'import { isAbsolute, join } from "node:path";','import { dirname, isAbsolute, join } from "node:path";\nimport { pathToFileURL } from "node:url";')
    s=sub(s,'import { hermeticEnv } from "./harness.ts";','import { hermeticEnv, serveAsRepository } from "./harness.ts";')
    s=sub(s,'env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ...env },',f'env: {{ ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", {URL}, ...env }},')
    return serve_after_bare(s)
edit('src/entrypoints/machinery/testing/mcp-server.ts', helper)
edit('src/entrypoints/tools/mcp/mcp.test.ts', serve_after_bare)
def servers(s):
    s=serve_after_bare(s)
    s=sub(s,'env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ATOMATON_MACHINERY_ROOT: configDir, ...env }, cwd },',f'env: {{ ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", {URL}, ATOMATON_MACHINERY_ROOT: configDir, ...env }}, cwd }},')
    s=sub(s,'import { hermeticEnv, makeConfigDir } from','import { hermeticEnv, makeConfigDir, serveAsRepository } from')
    if 'pathToFileURL } from "node:url"' not in s:
        s=sub(s,'import { dirname, join, relative } from "node:path";','import { dirname, join, relative } from "node:path";\nimport { pathToFileURL } from "node:url";')
    return s
edit('src/entrypoints/tools/mcp/mcp-servers.test.ts', servers)
