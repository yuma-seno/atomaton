p="src/entrypoints/machinery/update-atomaton.ts"
s=open(p).read()
def cut(a,b,rep=""):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+rep+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
rep("""      : report.checks.headDecides
        ? "The repository's checks run on this pull request; when they pass, the update merges it and closes " +
              "the notice."
          : "The repository's checks run on this pull request, and the machinery does not merge it on their " +
              "result: this one is a person's to read and merge.",""",
"""      : report.checks.headDecides
        ? "The repository's checks run on this pull request; when they pass, the update merges it and closes " +
          "the notice."
        : "The repository's checks run on this pull request, and the machinery does not merge it on their " +
          "result: this one is a person's to read and merge.",""")
rep("""/**
 * The comment a settled update leaves""","""/**
 * The section that shows what the release changed in the definitions.
 *
 * The heading is a contract: whatever reads a definitions diff off an update pull request
 * looks for the diff block under it. It is present when there is no change too, because a
 * body that said nothing would read as a diff nobody computed.
 */
export const DEFINITIONS_HEADING = "## 定義の差分";

function definitionsSection(plan: UpdatePlan, diff: string): string[] {
  const intro =
    `\\`.github/atomaton/\\` is this repository's own and this pull request does not touch it. Below is what ` +
    `${plan.target} changes there compared with ${plan.base}, computed from the two releases alone.`;
  if (diff.trim() === "") {
    return [DEFINITIONS_HEADING, "", intro, "", `${plan.target} does not change the definitions: no difference from ${plan.base}.`, ""];
  }
  // A fence longer than any run of backticks inside the diff, so the diff cannot close it.
  const longest = Math.max(2, ...[...diff.matchAll(/`+/g)].map((run) => run[0].length));
  const fence = "`".repeat(longest + 1);
  return [DEFINITIONS_HEADING, "", intro, "", `${fence}diff`, diff.trimEnd(), fence, ""];
}

/**
 * The comment a settled update leaves""")
rep("  checks: ChecksVerdict,\n  definitions: StackedOutcome = { kind: \"none\" },\n): string {","  checks: ChecksVerdict,\n): string {")
cut("          : definitions.kind === \"failed\"\n","            : checks.headDecides","")
rep("""            : checks.headDecides
              ? "The repository's checks run on it; once they pass, it can merge."
              : "The repository's checks run on it, and the machinery does not merge it on what they say — a " +
                "person reads this one and merges it.",""","""          : checks.headDecides
            ? "The repository's checks run on it; once they pass, it can merge."
            : "The repository's checks run on it, and the machinery does not merge it on what they say — a " +
              "person reads this one and merges it.",""") if "            : checks.headDecides\n              ? \"The repository's checks run on it; once" in s else None
open(p,"w").write(s)
