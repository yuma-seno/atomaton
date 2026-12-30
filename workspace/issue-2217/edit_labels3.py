def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) == count, (p, old, s.count(old))
    open(p, "w").write(s.replace(old, new))

sub("src/domain/delivery/declared-config.ts", 'label-names.ts";\n\n\n', 'label-names.ts";\n\n')

p = "src/domain/record/issue-tree-dashboard.ts"
s = open(p).read()
i = s.index("\n */\n") + len("\n */\n")
open(p, "w").write(s[:i] + 'import { DEFAULT_LABELS } from "../work/label-names.ts";\n' + s[i:])

sub("src/entrypoints/tools/mcp/lib/github/issues.ts", 'import { closeIssue } from "../../../../../adapters/github/ops/issue.ts";\n',
    'import { closeIssue } from "../../../../../adapters/github/ops/issue.ts";\nimport { ensureLabel } from "../../../../../adapters/github/ops/label.ts";\n')
sub("docs/contributing/architecture.md", "an issue `ops/issue.ts`.", "an issue `ops/issue.ts`, a label `ops/label.ts`.")
sub("src/entrypoints/machinery/testing/label-writes.ts", "sub-issue launch still adds its own with `gh issue edit <n> --add-label`\n * (`dispatch-sub-agent.ts`).",
    "sub-issue launch still adds its own with `gh issue edit <n> --add-label`. Both are\n * spelled in `adapters/github/ops/label.ts`.")
