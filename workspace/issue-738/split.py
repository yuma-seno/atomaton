"""Mechanically split src/entrypoints/tools/mcp/github.ts into family modules.

Every moved line is copied verbatim; the only edits are (a) an `export ` prefix on
declarations another module references and (b) freshly computed import blocks.
"""
import os, re, sys

ROOT = "/home/runner/work/atomaton/atomaton"
SRC = os.path.join(ROOT, "src/entrypoints/tools/mcp/github.ts")
OUT = os.path.join(ROOT, "src/entrypoints/tools/mcp/lib/github")
ENTRY_DECLS_AT = 2584  # `const { tools: TOOLS, dispatch: rawDispatch } = buildMcpTools([`

text = open(SRC).read()
lines = text.split("\n")  # 0-based; line n -> lines[n-1]


def L(n):
    return lines[n - 1]


# ---------------------------------------------------------------- declarations
decl_re = re.compile(
    r"^(?:export\s+)?(?:async\s+)?(?:function|const|let|type|interface|class)\s+([A-Za-z_$][\w$]*)"
)
decls = []
for i, line in enumerate(lines):
    m = decl_re.match(line)
    if m:
        decls.append((i + 1, m.group(1)))
decls = [d for d in decls if d[0] < ENTRY_DECLS_AT]
starts = [s for s, _ in decls]


def block_start(decl_line):
    """First line of the doc comment immediately above `decl_line`, else decl_line."""
    j = decl_line - 2  # 0-based index of the line above
    while j >= 0:
        s = lines[j].strip()
        if s.startswith("*") or s.startswith("/**") or s.startswith("//"):
            j -= 1
            continue
        break
    return j + 2  # 1-based


blocks = {}  # name -> (start, end)
for idx, (line, name) in enumerate(decls):
    start = block_start(line)
    end = (block_start(starts[idx + 1]) - 1) if idx + 1 < len(starts) else ENTRY_DECLS_AT - 1
    blocks[name] = (start, end)

# `log`'s span currently runs to REPO's doc comment and swallows the harden call.
assert "hardenCredentialHolder(log)" in "\n".join(lines[blocks["log"][0] - 1 : blocks["log"][1]]), blocks["log"]
blocks["log"] = (blocks["log"][0], 77)

MODULES = {
    "plumbing": [
        "log", "REPO", "mcpFail", "ghJsonOrThrow", "ghJsonPagesOrThrow", "resolveIssueId",
        "ISSUE_NUMBER_ARG", "PR_NUMBER_ARG", "ISSUE_NUMBER_ARG_SCHEMA",
        "ISSUE_CONTEXT_NUMBER_ARG_SCHEMA", "PR_CONTEXT_NUMBER_ARG_SCHEMA", "ISSUE_COMMENTS_SCHEMA",
        "issueContextNumber", "prContextNumber", "ISSUE_ARGS_SCHEMA", "LIST_ISSUES_SCHEMA",
        "CREATE_PR_SCHEMA", "LIST_PRS_SCHEMA", "SEARCH_CODE_SCHEMA", "GET_BRANCH_SCHEMA",
        "GET_CHECK_RUNS_SCHEMA", "SYNC_BRANCH_SCHEMA", "COMMIT_AND_PUSH_SCHEMA",
        "BASE_FILE_EDIT_SCHEMA", "OPEN_BASE_EDIT_PR_SCHEMA", "PER_ITEM_BUDGET",
        "MIN_COMMENT_BUDGET", "pick",
    ],
    "bodies": ["notifyTagPrefix", "refuseClosingKeywords", "refuseCommandLines", "withCheckedMentions"],
    "issues": [
        "checkedIssueBody", "refuseTurnLabels", "createSubIssue", "createRootIssue", "linkToExisting",
        "startAgentOn", "shownChildren", "getIssue", "listIssues", "getIssueComments", "closeIssue",
        "closeIssueAndDispatch", "closeParentAndReport",
    ],
    "pr-write": ["injectParentIssue", "openedByLine", "createPr", "openBaseEditPr"],
    "git": [
        "mergeMessage", "unresolvedConflictPaths", "holdsConflictMarkers",
        "unresolvedConflictRefusal", "unfinishedMerge", "pushBranch", "commitAndPush",
        "syncBranch", "baseBranchForMerge", "isShallowCheckout", "mergeBaseWith",
        "deepenToMergeBase", "mergeBaseIntoBranch", "mergeBaseIntoBranchOrThrow",
    ],
    "pr-read": [
        "getPr", "getPrDiff", "listPrs", "SEARCH_WAIT_BUDGET_MS", "statedWait", "searchCode",
        "getBranch", "getCheckRuns", "getPrReviews", "listPrReviewComments", "isIssueClosed",
        "checkMergeReadiness", "stackedMergeFields",
    ],
    "merge": ["deleteMergedBranch", "mergePr"],
}
assigned = [n for names in MODULES.values() for n in names]
assert sorted(assigned) == sorted(n for n in blocks), (
    set(blocks) - set(assigned), set(assigned) - set(blocks)
)
owner = {n: m for m, names in MODULES.items() for n in names}

# --------------------------------------------------------------- import block
header = "\n".join(lines[16:73])  # lines 17..73
import_re = re.compile(r'^import\s+(type\s+)?\{([^}]*)\}\s+from\s+"([^"]+)";$', re.S | re.M)
IMPORTS = []  # (source, is_type_import, [(name, is_type_specifier)])
for m in import_re.finditer(header):
    is_type_import = bool(m.group(1))
    specs = []
    for raw in m.group(2).split(","):
        s = raw.strip()
        if not s:
            continue
        if s.startswith("type "):
            specs.append((s[5:].strip(), True))
        else:
            specs.append((s, False))
    IMPORTS.append((m.group(3), is_type_import, specs))
assert len(IMPORTS) == 46, len(IMPORTS)


# ------------------------------------------------------------- code stripping
def strip_code(src):
    """The source with comments and string/template *text* removed, `${}` kept."""
    out = []
    i, n = 0, len(src)
    while i < n:
        c = src[i]
        nxt = src[i + 1] if i + 1 < n else ""
        if c == "/" and nxt == "/":
            while i < n and src[i] != "\n":
                i += 1
        elif c == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (src[i] == "*" and src[i + 1] == "/"):
                i += 1
            i += 2
        elif c in "\"'":
            q = c
            i += 1
            while i < n and src[i] != q:
                if src[i] == "\\":
                    i += 1
                i += 1
            i += 1
        elif c == "`":
            i += 1
            depth = 0
            while i < n:
                if src[i] == "\\":
                    i += 2
                    continue
                if depth == 0 and src[i] == "`":
                    i += 1
                    break
                if src[i] == "$" and i + 1 < n and src[i + 1] == "{":
                    depth += 1
                    out.append("${")
                    i += 2
                    continue
                if depth and src[i] == "{":
                    depth += 1
                elif depth and src[i] == "}":
                    depth -= 1
                    out.append("}")
                    i += 1
                    continue
                if depth:
                    out.append(src[i])
                i += 1
        else:
            out.append(c)
            i += 1
    return "".join(out)


def uses(code, name):
    return re.search(r"(?<![\w$.])" + re.escape(name) + r"(?![\w$])", code) is not None


# ------------------------------------------------------------------- assembly
def module_span_text(mod):
    parts = []
    for name in MODULES[mod]:
        s, e = blocks[name]
        parts.append("\n".join(lines[s - 1 : e]))
        if mod == "plumbing" and name == "log":
            # the startup hardening, which stays between `log` and `REPO`
            parts.append("\n".join(lines[78:84]))
    return "\n".join(parts)


ENTRY_CODE = "\n".join(lines[ENTRY_DECLS_AT - 1 :])

module_code = {m: strip_code(module_span_text(m)) for m in MODULES}
module_code["github"] = strip_code(ENTRY_CODE)

# a declaration is exported when another module (the entry included) names it
exported = set()
for name, mod in owner.items():
    for other, code in module_code.items():
        if other != mod and uses(code, name):
            exported.add(name)
            break

# which cross-module names does each module need?
cross = {m: [] for m in MODULES}
for m in MODULES:
    for name, mod in owner.items():
        if mod != m and name in exported and uses(module_code[m], name):
            cross[m].append(name)

HEADERS = {
    "plumbing": """/**
 * plumbing.ts — what every github tool family shares: the server's own startup, the
 * `gh` invocation helpers, and the argument schemas and number resolution the tools'
 * inputs are declared with.
 *
 * ## The startup, and why it is here
 *
 * A family module cannot say which of its calls happens first, but this one can: it is
 * the entry's first dependency, so what sits at the top of it runs before any tool is
 * registered. `log`, then `hardenCredentialHolder`, then `REPO` — the order the single
 * file had, kept because the hardening narrows `PATH` and the repository resolution is
 * the call that benefits from running after it (`lib/harden.ts`). A server that
 * resolved its repository first would run one `git` before the directories a peer could
 * write to were off its `PATH`.
 *
 * IMPORTANT: this process's `process.stdout` IS the JSON-RPC transport — never
 * `console.log()` in this file or in anything it calls in-process; always
 * `console.error()` (`log()` below) for logging.
 */""",
    "bodies": """/**
 * bodies.ts — the checks a body that becomes an issue or a pull request passes before it
 * is posted: Atomaton's own tags, the labels that move a turn, closing keywords that
 * would close the wrong issue, and mentions of people the run may not call.
 *
 * Shared by both creation paths — `createSubIssue`/`createRootIssue` in `issues.ts`
 * and `createPr`/`openBaseEditPr` in `pr-write.ts` — because the same body is often
 * both things: a pull request body that names an issue closes it, and an issue body
 * that names a person asks them. One rule, applied wherever a body is posted, rather
 * than a rule per family.
 */""",
    "issues": """/**
 * issues.ts — the issue-tree family: filing an issue under the one this run is working
 * on (or as a root), reading an issue, its children and its comments, and closing one.
 *
 * `closeParentAndReport` is here rather than beside the merge that calls it because the
 * other caller is `closeIssue`: a merge's last act is an issue close, and an issue close
 * whose author must be asked instead of closed is the same handoff. Beside
 * `closeIssueAndDispatch` it is one story; in `merge.ts` the two would have to import
 * each other.
 */""",
    "pr-write": """/**
 * pr-write.ts — the pull request writing family: opening a pull request, amending this
 * repository's own machinery on the base branch, and the local `git` work a run does on
 * its branch — commit and push, sync, and bringing the base branch in.
 */""",
    "git": """/**
 * git.ts — the local `git` work a run does on its own branch: the commit-and-push that
 * carries the work, the fast-forward that recovers a rejected push, and bringing the
 * base branch in when it has moved ahead. Conflicts are declared here, so the rules for
 * what counts as unresolved live here too.
 *
 * Read as one family because the calls are one sequence: `commit_and_push` refuses on a
 * conflict, `merge_base_into_branch` leaves one, and `sync_branch` is what a rejected
 * push is recovered with. `create_pr` is the step these lead to, and it is in
 * `pr-write.ts`.
 */""",
    "pr-read": """/**
 * pr-read.ts — the reading family: a pull request and its diff, reviews and review
 * comments, branches, check runs, code search, and the readiness verdict that says
 * whether a pull request may be merged.
 */""",
    "merge": """/**
 * merge.ts — the merge itself: the gate, the merge commit, the branch it leaves behind,
 * and the handoff that follows (`closeParentAndReport`, in `issues.ts`).
 */""",
}


def emit(mod):
    code = module_span_text(mod)
    stripped = module_code[mod]
    out = [HEADERS[mod], ""]

    for source, is_type_import, specs in IMPORTS:
        keep = [(n, t) for n, t in specs if uses(stripped, n)]
        if not keep:
            continue
        path = "../../" + source if source.startswith("../") else source
        if is_type_import:
            out.append(f'import type {{ {", ".join(n for n, _ in keep)} }} from "{path}";')
        else:
            spec = ", ".join(("type " if t else "") + n for n, t in keep)
            out.append(f'import {{ {spec} }} from "{path}";')

    for dep in MODULES:
        if dep == mod:
            continue
        names = [n for n in cross[mod] if owner[n] == dep]
        if names:
            names.sort(key=lambda n: MODULES[dep].index(n))
            out.append(f'import {{ {", ".join(names)} }} from "./{dep}.ts";')

    body = code
    for name in exported:
        if owner[name] != mod:
            continue
        # prefix `export ` on the declaration's own line
        s, e = blocks[name]
        for n in range(s - 1, e):
            _ = e
            if decl_re.match(lines[n]) and re.search(
                r"\b" + re.escape(name) + r"\b", lines[n].split("(")[0]
            ):
                body = body.replace("\n" + lines[n] + "\n", "\n" + "export " + lines[n] + "\n", 1)
                break
        else:
            raise SystemExit(f"could not prefix export on {name}")

    return "\n".join(out) + "\n" + body


os.makedirs(OUT, exist_ok=True)
for mod in MODULES:
    with open(os.path.join(OUT, mod + ".ts"), "w") as f:
        f.write(emit(mod))

print("exported:", ", ".join(sorted(exported)))
for m in MODULES:
    print(m, "cross:", ", ".join(cross[m]))
