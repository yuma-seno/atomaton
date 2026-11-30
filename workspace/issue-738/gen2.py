"""Split src/entrypoints/tools/mcp/github.ts into family modules, compiler-driven.

Bodies are moved verbatim by line range. The import block of each module, and the
`export` on each declaration another module needs, are decided by what `tsc` reports:
an unresolved name is a cross-module reference, a name the entry cannot reach is one
that must be exported, and a never-read import is one to drop.

  python3 gen2.py                                   # emit a first draft
  bunx tsc --noEmit --noUnusedLocals > tsc.txt      # let the compiler answer
  python3 gen2.py --report tsc.txt                  # apply its answers, re-emit
"""
import json, os, re, subprocess, sys
from collections import defaultdict

ROOT = "/home/runner/work/atomaton/atomaton"
SRC = os.path.join(ROOT, "src/entrypoints/tools/mcp/github.ts")
OUT = os.path.join(ROOT, "src/entrypoints/tools/mcp/lib/github")
ENTRY_TAIL = 2584  # `const { tools: TOOLS, ... } = buildMcpTools([`

HEADERS = {
    "plumbing": """/**
 * plumbing.ts — what every github tool family shares: the process's own startup, the
 * `gh` invocation helpers, and the argument schemas the tools are defined with.
 *
 * ## The startup, and why it lives here
 *
 * A family module cannot say which of its calls happens first, but this one can: it is
 * the entry's first dependency, so what sits at the top of it runs before a tool is
 * registered. `log`, then `hardenCredentialHolder`, then `REPO` — the order the single
 * file had, kept because the hardening narrows `PATH` and resolving the repository is
 * the call that benefits from running after it (`lib/harden.ts`). Resolved first, one
 * `git` would run while a directory a peer can write to was still on this `PATH`.
 *
 * IMPORTANT: this process's `process.stdout` IS the JSON-RPC transport — never
 * `console.log()` in this file or in anything it calls in-process; always
 * `console.error()` (`log()` below) for logging.
 */""",
    "bodies": """/**
 * bodies.ts — what a body posted as an issue or a pull request has to survive first:
 * Atomaton's own tags, the mention rules, closing keywords that would close the wrong
 * issue, and command lines that are a directive rather than prose.
 *
 * Shared by both creation paths — `createSubIssue`/`createRootIssue` in `issues.ts` and
 * `createPr`/`openBaseEditPr` in `pr-write.ts` — because one body is often both things:
 * a pull request body that names an issue closes it, and an issue body that names a
 * person asks them. One rule, applied wherever a body is posted.
 */""",
    "issues": """/**
 * issues.ts — the issue-tree family: filing an issue under the one this run is working
 * on (or as a root), reading an issue, its children and its comments, and closing one.
 *
 * `closeParentAndReport` is here rather than beside the merge that calls it because its
 * other caller is `closeIssue`: a merge's last act is an issue close, and an issue close
 * whose author must be asked instead of closed is the same handoff. Beside
 * `closeIssueAndDispatch` it is one story; in `merge.ts` the two files would have to
 * import each other.
 */""",
    "pr-write": """/**
 * pr-write.ts — opening a pull request, and amending this repository's own machinery on
 * the base branch. Both build a body out of `bodies.ts` and both leave the branch alone
 * for `git.ts` to push.
 */""",
    "git": """/**
 * git.ts — the local `git` work a run does on its own branch: the commit and push that
 * carry the work, the fast-forward that recovers a rejected push, and bringing the base
 * branch in when it has moved ahead. Conflicts are declared here, so the rules for what
 * counts as unresolved live here too.
 *
 * One family because the calls are one sequence: `commit_and_push` refuses on a
 * conflict, `merge_base_into_branch` leaves one, and `sync_branch` is what a rejected
 * push is recovered with. `create_pr` is the step these lead to, and it is in
 * `pr-write.ts`.
 */""",
    "pr-read": """/**
 * pr-read.ts — the reading family: a pull request and its diff, its reviews and review
 * comments, branches, check runs, code search, and the readiness verdict that says
 * whether a pull request may be merged.
 */""",
    "merge": """/**
 * merge.ts — the merge itself: the gate, the merge commit, the branch it leaves behind,
 * and the handoff that follows (`closeParentAndReport`, in `issues.ts`).
 */""",
}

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
        "mergeMessage", "unresolvedConflictPaths", "holdsConflictMarkers", "unresolvedConflictRefusal",
        "unfinishedMerge", "pushBranch", "commitAndPush", "syncBranch", "baseBranchForMerge",
        "isShallowCheckout", "mergeBaseWith", "deepenToMergeBase", "mergeBaseIntoBranch",
        "mergeBaseIntoBranchOrThrow",
    ],
    "pr-read": [
        "getPr", "getPrDiff", "listPrs", "SEARCH_WAIT_BUDGET_MS", "statedWait", "searchCode",
        "getBranch", "getCheckRuns", "getPrReviews", "listPrReviewComments", "isIssueClosed",
        "checkMergeReadiness", "stackedMergeFields",
    ],
    "merge": ["deleteMergedBranch", "mergePr"],
}

# the pre-split file, from the base branch: the worktree already holds the new entry
text = subprocess.run(["git", "-C", ROOT, "show", "HEAD:src/entrypoints/tools/mcp/github.ts"],
                      capture_output=True, text=True, check=True).stdout
lines = text.split("\n")
decl_re = re.compile(
    r"^(?:export\s+)?(?:async\s+)?(?:function|const|let|type|interface|class)\s+([A-Za-z_$][\w$]*)"
)

decls = [(i + 1, m.group(1)) for i, l in enumerate(lines) if (m := decl_re.match(l))]
decls = [d for d in decls if d[0] < ENTRY_TAIL]
starts = [s for s, _ in decls]


def block_start(decl_line):
    j = decl_line - 2
    while j >= 0 and (lines[j].strip().startswith(("*", "/**", "//"))):
        j -= 1
    return j + 2


blocks, decl_line = {}, {}
for idx, (line, name) in enumerate(decls):
    end = (block_start(starts[idx + 1]) - 1) if idx + 1 < len(starts) else ENTRY_TAIL - 1
    blocks[name] = (block_start(line), end)
    decl_line[name] = line

assert "hardenCredentialHolder(log)" in "\n".join(lines[75:85])
HARDEN = [""] + lines[78:84]  # the comment and the call, between `log` and `REPO`
blocks["log"] = (blocks["log"][0], 77)

owner = {n: m for m, names in MODULES.items() for n in names}
assert sorted(owner) == sorted(blocks), (set(blocks) ^ set(owner))

# ------------------------------------------------------------------ state file
STATE = "/tmp/atomaton-workspace/split-state.json"


def source_imports():
    header = "\n".join(lines[16:73])
    out = []
    for m in re.finditer(r'^import\s+(type\s+)?\{([^}]*)\}\s+from\s+"([^"]+)";$', header, re.S | re.M):
        specs = []
        for raw in m.group(2).split(","):
            s = raw.strip()
            if not s:
                continue
            specs.append([s[5:].strip(), True] if s.startswith("type ") else [s, False])
        out.append({"source": m.group(3), "type_only": bool(m.group(1)), "specs": specs})
    return out


if "--report" not in sys.argv:
    state = {
        "external": {m: json.loads(json.dumps(source_imports())) for m in MODULES},
        "cross": {m: [] for m in MODULES},
        "exports": {m: [] for m in MODULES},
    }
else:
    state = json.load(open(STATE))
    report = open(sys.argv[sys.argv.index("--report") + 1]).read()

    for line in report.splitlines():
        m = re.match(r"^(.*?)\((\d+),(\d+)\): error TS(\d+): (.*)$", line)
        if not m:
            continue
        path, msg, code = m.group(1), m.group(5), m.group(4)
        if path.endswith("mcp/github.ts"):
            # the entry naming a family function it needs exported
            m59 = re.match(r"Module '[^']*' declares '([^']+)' locally, but it is not exported", msg)
            if code == "2459" and m59:
                name = m59.group(1)
                assert name in owner, (path, name)
                if name not in state["exports"][owner[name]]:
                    state["exports"][owner[name]].append(name)
            continue
        if "/lib/github/" not in path:
            continue
        mod = os.path.basename(path)[:-3]
        if mod not in MODULES:
            continue

        m4 = re.match(r"Cannot find name '([^']+)'", msg)
        if code in ("2304", "2552") and m4:
            name = m4.group(1)
            assert name in owner, (mod, name)
            if name not in state["cross"][mod]:
                state["cross"][mod].append(name)
                if name not in state["exports"][owner[name]]:
                    state["exports"][owner[name]].append(name)
            continue

        m59 = re.match(r"Module '[^']*' declares '([^']+)' locally, but it is not exported", msg)
        if code == "2459" and m59:
            # the entry naming a family function it needs exported
            name = m59.group(1)
            assert name in owner, (mod, name)
            if name not in state["exports"][owner[name]]:
                state["exports"][owner[name]].append(name)
            continue

        if code == "6192":
            # the whole declaration is unused: find which one by its line
            src_line = open(path).read().split("\n")[int(m.group(2)) - 1]
            found = re.search(r'from "([^"]+)"', src_line)
            assert found, src_line
            want = found.group(1)
            want = want[6:] if want.startswith("../../") else want
            brace = re.search(r"\{([^}]*)\}", src_line)
            assert brace, src_line
            names = {n.strip()[5:].strip() if n.strip().startswith("type ") else n.strip()
                     for n in brace.group(1).split(",") if n.strip()}
            for i, imp in enumerate(state["external"][mod]):
                if imp["source"] == want and {x[0] for x in imp["specs"]} == names:
                    del state["external"][mod][i]
                    print(f"dropped unused import line {want} from {mod}")
                    break
            else:
                raise SystemExit(f"{mod}: no import declaration matched {want} {sorted(names)}")
            continue

        m33 = re.match(r"'([^']+)' is declared but [^.]*never (?:read|used)", msg)
        if code in ("6133", "6196", "6192") and m33:
            name = m33.group(1)
            for imp in state["external"][mod]:
                imp["specs"] = [s for s in imp["specs"] if s[0] != name]
            print(f"dropped unused import {name} from {mod}")

json.dump(state, open(STATE, "w"), indent=1)


# ---------------------------------------------------------------------- emit
def body_of(mod):
    parts = []
    for name in MODULES[mod]:
        s, e = blocks[name]
        chunk = list(lines[s - 1 : e])
        if mod == "plumbing" and name == "log":
            chunk = chunk + HARDEN
        if name in state["exports"][mod]:
            for i, l in enumerate(chunk):
                if decl_re.match(l) and name in l.split("(")[0]:
                    chunk[i] = "export " + l
                    break
            else:
                raise SystemExit(f"{mod}: no declaration line to export for {name}")
        parts.append("\n".join(chunk))
    return "\n".join(parts)


def emit(mod):
    out = [HEADERS[mod], ""]
    for imp in state["external"][mod]:
        if not imp["specs"]:
            continue
        path = ("../../" + imp["source"]) if imp["source"].startswith(".") else imp["source"]
        if imp["type_only"]:
            out.append(f'import type {{ {", ".join(s[0] for s in imp["specs"])} }} from "{path}";')
        else:
            spec = ", ".join(("type " if t else "") + n for n, t in imp["specs"])
            out.append(f'import {{ {spec} }} from "{path}";')

    by_dep = defaultdict(list)
    for name in state["cross"][mod]:
        by_dep[owner[name]].append(name)
    for dep in MODULES:
        names = by_dep.get(dep)
        if not names:
            continue
        names.sort(key=lambda n: MODULES[dep].index(n))
        out.append(f'import {{ {", ".join(names)} }} from "./{dep}.ts";')

    return "\n".join(out) + "\n\n" + body_of(mod)


os.makedirs(OUT, exist_ok=True)
for mod in MODULES:
    open(os.path.join(OUT, mod + ".ts"), "w").write(emit(mod))
print("wrote", ", ".join(m + ".ts" for m in MODULES))
for mod in MODULES:
    if state["cross"][mod]:
        print(mod, "cross:", ", ".join(state["cross"][mod]))
    if state["exports"][mod]:
        print(mod, "exports:", ", ".join(state["exports"][mod]))
