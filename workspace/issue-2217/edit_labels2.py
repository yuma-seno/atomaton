def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) == count, (p, old, s.count(old))
    open(p, "w").write(s.replace(old, new))

p = "src/adapters/runner/config.ts"
sub(p, 'import { DEFAULT_CHECK_WAIT_MINUTES,', 'import { DEFAULT_LABELS } from "../../domain/work/label-names.ts";\nimport { DEFAULT_CHECK_WAIT_MINUTES,')
sub(p, ' * The fallback comes from [`DEFAULT_LABELS`] rather than from the caller, so two callers\n * asking for the same label cannot disagree about what it is called.',
       ' * The fallback comes from [`DEFAULT_LABELS`] rather than from the caller. A default\n * written at the call site is written at every one of them, and once the writer\'s and the\n * reader\'s differ the two disagree on what the label is called, with every run green.')

p = "src/domain/delivery/declared-config.ts"
s = open(p).read()
a = s.index("/**\n * The four `chain.labels` entries")
b = s.index("/** One of [`CHAIN_LABELS`]. */")
s = s[:a] + s[b:]
a = s.index("/** One of [`CHAIN_LABELS`]. */")
b = s.index("export const CHAIN_LABELS = Object.keys", a)
b = s.index("\n", b) + 1
s = s[:a] + """/** A `chain.labels` entry the machinery reads by name. */
export type ChainLabelName = keyof typeof DEFAULT_LABELS;

/**
 * Every one of them, for `CONFIG_SCHEMA` to walk: `labels` also carries an index signature,
 * since a project may name labels of its own, so no type enumerates these.
 */
export const CHAIN_LABELS = Object.keys(DEFAULT_LABELS) as ChainLabelName[];
""" + s[b:]
i = s.find("\nimport ")
imp = 'import { DEFAULT_LABELS } from "../work/label-names.ts";\n'
if i >= 0:
    s = s[:i+1] + imp + s[i+1:]
else:
    i = s.index("*/\n") + 3
    s = s[:i] + imp + "\n" + s[i:]
open(p, "w").write(s)

p = "src/domain/record/issue-tree-dashboard.ts"
s = open(p).read()
i = s.index("\nimport ") + 1
open(p, "w").write(s[:i] + 'import { DEFAULT_LABELS } from "../work/label-names.ts";\n' + s[i:])

p = "src/entrypoints/tools/mcp/lib/github/issues.ts"
sub(p, 'import { closeIssue } from "../../../../../adapters/github/ops/issue.ts";\n',
       'import { closeIssue } from "../../../../../adapters/github/ops/issue.ts";\nimport { ensureLabel } from "../../../../../adapters/github/ops/label.ts";\n')

p = "docs/contributing/architecture.md"
sub(p, "an issue `ops/issue.ts`.", "an issue `ops/issue.ts`, a label `ops/label.ts`.")

p = "src/entrypoints/machinery/testing/label-writes.ts"
sub(p, "sub-issue launch still adds its own with `gh issue edit <n> --add-label`\n * (`dispatch-sub-agent.ts`).",
       "sub-issue launch still adds its own with `gh issue edit <n> --add-label`. Both are\n * spelled in `adapters/github/ops/label.ts`.")
