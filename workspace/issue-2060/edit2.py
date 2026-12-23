import re, pathlib

def sub(path, old, new, count=1):
    p = pathlib.Path(path)
    s = p.read_text()
    assert s.count(old) == count, (path, old[:60], s.count(old))
    p.write_text(s.replace(old, new))

E = "src/entrypoints/machinery/lib/thread-standing.ts"
sub(E, ''' *   - `siblings` — `issueLinks` for how the children stand, `wasLaunchedByAgentOn` for
 *     whether an AGENT started a run on each, `findSubIssueReport` for whether each has
 *     posted its report here, and `mergedPullRequestOf` for whether its own pull request
 *     merged — the three facts `childStillWorking` folds (#1278, #1283).
''', ''' *   - `siblings` — `issueLinks`, for the children and pull requests under the node and
 *     whether each is open.
''')
sub(E, 'import { findSubIssueReport } from "../../../adapters/github/sub-issue-report.ts";\n', '')
sub(E, 'import { mergedPullRequestOf } from "../../../adapters/github/sibling-check.ts";\n', '')
sub(E, 'threadOrUnreadable, wasLaunchedByAgentOn }', 'threadOrUnreadable }')

p = pathlib.Path("src/adapters/github/sibling-check.ts"); s = p.read_text()
i = s.index("export function mergedPullRequestOf(")
a = s.rfind("/**", 0, i)
doc = s[a:i]
doc = re.sub(r"\n \*\n? ?[^\n]*(?:\n \*[^\n]*)*?SiblingStanding\.merged`\)\.", "", doc) if False else doc
print(doc)

for f in ["src/domain/work/thread-standing.test.ts", "src/entrypoints/machinery/lib/thread-standing.test.ts"]:
    p = pathlib.Path(f); s = p.read_text()
    s = re.sub(r", launched: (?:true|false), reported: (?:true|false), merged: (?:true|false) \}", " }", s)
    p.write_text(s)

L = "src/domain/work/turn-labels.test.ts"
p = pathlib.Path(L); s = p.read_text()
a = s.index("type Child = {"); b = s.index("/** A standing over a fixed thread")
s = s[:a] + '''type Child = { state: "open" | "done" };
const open: Child = { state: "open" };
const closed: Child = { state: "done" };

''' + s[b:]
s = s.replace('over.children!.map((c, i) => ({ number: 100 + i, state: "open" as const, ...c })),\n            pullRequests: [],',
              'over.children!.map((c, i) => ({ number: 100 + i, ...c })),\n            pullRequests: (over.pullRequests ?? []).map((c, i) => ({ number: 200 + i, ...c })),')
s = s.replace("children?: readonly Child[] } = {},", "children?: readonly Child[]; pullRequests?: readonly Child[] } = {},")
p.write_text(s)

T = "src/domain/work/turn-standing.test.ts"
p = pathlib.Path(T); s = p.read_text()
for old in ['    launched: fact.launched ?? true,\n', '    reported: fact.reported ?? false,\n']:
    assert old in s; s = s.replace(old, "")
s = re.sub(r"    merged: fact\.merged[^\n]*\n", "", s)
p.write_text(s)
