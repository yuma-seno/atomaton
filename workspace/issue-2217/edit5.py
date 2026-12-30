def sub(path, old, new):
    s = open(path, encoding="utf-8").read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(path, "w", encoding="utf-8").write(s.replace(old, new))
p="tests/contract/pr-read-sites.test.ts"
sub(p,'''import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
''','''import { readFileSync } from "node:fs";
import { productionSources } from "./source-files.ts";
''')
sub(p,''' * about the I/O: one endpoint, one retry, one place.
 */''',''' * about the I/O: one endpoint, one retry, one place.
 *
 * Opening a pull request, and looking for one by a condition, are not reads by number:
 * `pr-find-create-sites.test.ts` holds those to `ops/pull-request.ts`.
 */''')
sub("src/adapters/github/pull-request.ts"," * pull-request.ts — read a pull request by number, once.\n",''' * pull-request.ts — read a pull request by number, once. Opening one, and looking for one
 * by a condition, are `ops/pull-request.ts`.
''')
sub("docs/contributing/architecture.md",'''`ops/comment.ts`, an issue `ops/issue.ts`, a label `ops/label.ts`. A component is a set of functions, not a class.''','''`ops/comment.ts`, an issue `ops/issue.ts`, a label `ops/label.ts`, a pull request
`ops/pull-request.ts`, which also holds the searches for one. A component is a set of functions, not a class.''')
