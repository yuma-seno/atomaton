import re
def sub(path, old, new, count=1):
    s = open(path, encoding="utf-8").read()
    assert s.count(old) == count, (path, old[:60], s.count(old))
    open(path, "w", encoding="utf-8").write(s.replace(old, new))
def cut(path, start, end, new=""):
    s = open(path, encoding="utf-8").read()
    i = s.index(start); j = s.index(end, i)
    open(path, "w", encoding="utf-8").write(s[:i] + new + s[j:])

base = "src/entrypoints/tools/mcp/"
p = base + "lib/github/plumbing.ts"
cut(p, "  draft: z\n", "  reviewer: z\n")
cut(p, "export const MARK_READY_FOR_REVIEW_SCHEMA", "/**\n * Schema for replacing the body")
p = base + "lib/github/pr-write.ts"
sub(p, "MARK_READY_FOR_REVIEW_SCHEMA, ", "")
sub(p, '  if (a.draft) cmd.push("--draft");\n', "")
cut(p, "/**\n * Take a pull request out of draft.", "/**\n * Amend a file on the base branch")
p = base + "github.ts"
sub(p, "  MARK_READY_FOR_REVIEW_SCHEMA,\n", "")
sub(p, "markReadyForReview, ", "")
sub(p, " Pass `draft: true` to open a draft: it is validated and handed over the same way, but cannot be merged until `mark_ready_for_review`.", "")
cut(p, '  defineMcpTool({\n    name: "mark_ready_for_review",', '  defineMcpTool({ name: "get_pr",')
p = base + "mcp.test.ts"
cut(p, '  describe("mark_ready_for_review", () => {', '  describe("update_pr", () => {')
sub(p, 'reviewer: "", draft: true }', 'reviewer: "" }')
sub(p, "      // `draft: true` reaches GitHub as `--draft`.\n      expect(created).toContain(\"--draft\");\n", "")

p = "src/content/agent-definitions/engineer.md"
cut(p, "## Tests first, in a draft", "- **It does not change behaviour**", """## Tests first

How a leaf is delivered depends on whether it changes behaviour.

- **It changes behaviour.** Commit the tests alone first, push, and open an
  ordinary pull request with `create_pr`, with this line, exactly, in the body:
  `Tests only — implementation to follow.` CI is red on purpose: the reviewer
  checks that the tests fail for the right reason and look only at behaviour, then
  returns it to you with "implement". Write the implementation, call `update_pr`
  with a body that describes the whole change and no longer has that line, push
  with `commit_and_push`, and end with `/reviewer` on a line of its own. The
  reviewer is started once CI is green; on red the work comes back to you.
""")

p = "src/content/agent-definitions/reviewer.md"
sub(p, "| The review found merge-blocking defects |",
"| The pull request holds the tests alone, and they pass the review below | begin the response with the directive line naming the agent the body's `Opened by` line names, with \"implement\"; do not merge |\n| The review found merge-blocking defects |")
sub(p, "Call `check_merge_readiness` once you have a verdict, not before. It",
"""**A pull request with the tests alone.** Its body says `Tests only —
implementation to follow.` and its diff changes nothing but tests. CI is red on
purpose, so the failure by itself is not a defect. Read the failing run
(`get_workflow_run`, `get_job_log`) and check that (a) the tests fail for the
right reason — an assertion whose expected value does not match, not an import or
compile error — and (b) they look only at behaviour, not at how the code is
written. Either one failing is a defect to return, and so is a green run: tests
that pass without the implementation do not test the change. Once the diff holds
anything besides tests, judge it as any other pull request, whatever its body
still says: red is a defect.

Call `check_merge_readiness` once you have a verdict, not before. It""")
cut(p, "| `checks-failing` on a **draft** |", "| `checks-failing` | a real defect")
sub(p, "| `draft` | the author has not offered it for merging | report it; do not mark it ready and do not retry the merge |",
"| `draft` | it is marked as a draft, which no agent tool can undo | person: report it and end by calling the person this work belongs to — they press \"Ready for review\" once it should be merged; do not retry the merge |")

sub("docs/concepts/pull-requests.md",
"   A pull request can be opened as a draft (`create_pr` with `draft: true`): it is validated and handed over the same way, red included, but cannot be merged until `mark_ready_for_review` takes it out of draft. This is how a change that alters behaviour puts its tests up for review before the implementation exists.\n",
"   A change that alters behaviour puts its tests up for review before the implementation exists, as an ordinary pull request whose body says `Tests only — implementation to follow.` Its CI is red, so it cannot merge. The reviewer reads why it is red and sends it back to be implemented; it merges once the implementation is in and CI is green.\n")
sub("docs/troubleshooting.md",
"The author marks it ready for review.",
"A person presses \"Ready for review\"; agents have no tool that does it.")
