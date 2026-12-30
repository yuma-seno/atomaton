import re
def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) == count, (p, old, s.count(old))
    open(p, "w").write(s.replace(old, new))
def cut(p, start, end, new=""):
    s = open(p).read()
    a, b = s.index(start), s.index(end)
    open(p, "w").write(s[:a] + new + s[b:])

p = "src/entrypoints/machinery/lib/turn-labels.ts"
cut(p, " * ## The road the writes take (#1154)", " * `with-person` also looks at",
    " * The writes themselves are `adapters/github/ops/label.ts`'s.\n *\n")
sub(p, 'import { gh, mustSucceed } from "../../../adapters/github/gh.ts";\n',
       'import { mustSucceed } from "../../../adapters/github/gh.ts";\nimport { addLabel, ensureLabel, removeLabel } from "../../../adapters/github/ops/label.ts";\n')
s = open(p).read()
a = s.index("/**\n/**\n * How `gh api` reports")
b = s.index("/**\n * Which of the three states the node should show.")
open(p, "w").write(s[:a] + s[b:])
cut(p, "  // The REST issues endpoints, which answer for", "  // What the node is wearing, from the same read",
    """  const remove = (label: string): void => {
    mustSucceed(removeLabel(repo, number, label), `remove '${label}' from #${number}`);
  };

""")
sub(p, "  if (onto !== undefined) create(onto.label, onto.color, onto.description);\n",
"""  // Created if missing, so a renamed label or a fresh config still lands. A failure is not
  // fatal here: a label already defined under this name is the ordinary case, and one that
  // really is missing surfaces as the add below failing.
  if (onto !== undefined) ensureLabel(repo, onto.label, onto.color, onto.description);
""")
sub(p, "mustSucceed(add(label), `add '${label}' to #${number}`);", "mustSucceed(addLabel(repo, number, label), `add '${label}' to #${number}`);")

p = "src/entrypoints/tools/lib/dispatch-sub-agent.ts"
sub(p, 'import { gh } from "../../../adapters/github/gh.ts";\n', 'import { addIssueLabelByEdit, ensureLabel } from "../../../adapters/github/ops/label.ts";\n')
sub(p, 'gh("label", "create", launchedLabel, "--force", "-c", "1f883d", "-d", "Atomaton has dispatched an agent for this sub-task");',
       'ensureLabel(undefined, launchedLabel, "1f883d", "Atomaton has dispatched an agent for this sub-task");')
sub(p, 'gh("issue", "edit", String(issue), "--add-label", launchedLabel);', 'addIssueLabelByEdit(issue, launchedLabel);')

p = "src/entrypoints/tools/mcp/lib/github/issues.ts"
s = open(p).read()
a = s.index('  const ensured = gh(\n    "label", "create", subIssueLabel,')
b = s.index("  if (ensured.code) mcpFail", a)
open(p, "w").write(s[:a] + '  const ensured = ensureLabel(REPO, subIssueLabel, "8250df", "Child delivery task managed by Atomaton");\n' + s[b:])

p = "tests/contract/write-imports.test.ts"
for line in ["src/entrypoints/machinery/lib/turn-labels.ts", "src/entrypoints/tools/lib/dispatch-sub-agent.ts"]:
    sub(p, f'  "{line}",\n', "")

p = "src/adapters/runner/config.ts"
s = open(p).read()
a = s.index("export const DEFAULT_LABELS")
start = s.rindex("/**", 0, a)
b = s.index("/**\n * Look up a label from", a)
print(s[start-200:a])
open(p, "w").write(s[:start] + s[b:])

p = "src/domain/delivery/declared-config.ts"
sub(p, 'export const CHAIN_LABELS = ["in_progress", "waiting_for_person", "waiting_for_retry", "sub_issue", "launched"] as const;\n\n/** One of [`CHAIN_LABELS`]. */\nexport type ChainLabelName = (typeof CHAIN_LABELS)[number];\n',
 '/** One of [`CHAIN_LABELS`]. */\nexport type ChainLabelName = keyof typeof DEFAULT_LABELS;\n\nexport const CHAIN_LABELS = Object.keys(DEFAULT_LABELS) as ChainLabelName[];\n')

p = "src/domain/record/issue-tree-dashboard.ts"
sub(p, 'export const IN_PROGRESS_LABEL = "atomaton/in-progress";\nexport const WAITING_LABEL = "atomaton/waiting-for-person";\n',
 'export const IN_PROGRESS_LABEL = DEFAULT_LABELS.in_progress;\nexport const WAITING_LABEL = DEFAULT_LABELS.waiting_for_person;\n')
