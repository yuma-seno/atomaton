p='src/entrypoints/machinery/patrol-turns.ts'
s=open(p).read()
s=s.replace('import { ghPaginated } from "../../adapters/github/gh.ts";','import { ghPaginated, ghRead } from "../../adapters/github/gh.ts";')
s=s.replace('  HOLD_TAG,\n  PATROL_TAG,','  HOLD_TAG,\n  ORIGIN_AGENT_TAG,\n  PATROL_TAG,\n  VALIDATION_REFUSED_TAG,')
s=s.replace('interface OpenNode {\n  number: number;\n  pull_request?: unknown;\n}','interface OpenNode {\n  number: number;\n  pull_request?: unknown;\n  body?: string | null;\n  created_at?: string;\n}')
s=s.replace('(`patrolStaleValidation`)','(`patrolUnvalidatedHead`)')
start=s.index('/**\n * A pull request held for a validation that never produced a CI run')
end=s.index('function patrolNode(')
s=s[:start]+open('/tmp/atomaton-workspace/newfn.ts').read()+s[end:]
old='''  const settledPast = standing.newestTurnEvent?.event === "wrapped-up";
  if (standing.holder === "person" && !settledPast) return "skipped";

  // A validation's hold nothing is behind is not a turn the verdict flow is about to act on;
  // it is the machinery's, and it is judged before the ask below, which a hold hides.
  if (type === "pr") {
    const restarted = patrolStaleValidation(repo, number, standing);
    if (restarted !== undefined) return restarted;
  }
'''
new='''  const settledPast = standing.newestTurnEvent?.event === "wrapped-up";

  // CI that was never started is nobody's turn to wait on, so it is judged before a person's
  // turn ends the pass; and a hold nothing is behind is not a turn the verdict flow is about
  // to act on either — it is the machinery's, and it is judged before the ask below, which a
  // hold hides.
  if (type === "pr") {
    const restarted = patrolUnvalidatedHead(repo, node, standing);
    if (restarted !== undefined) return restarted;
  }
  if (standing.holder === "person" && !settledPast) return "skipped";
'''
assert old in s
s=s.replace(old,new)
old=s[s.index('export function validationRecordBody'):]
old=old[:old.index('\n}\n')+3]
fence='"```text", refusal.replaceAll("```", "\'\'\'"), "```"'
new='''export function validationRecordBody(attempt: number, refusal?: string): string {
  return withLLMContext(
    "exclude",
    [
      PATROL_TAG.write(PATROL_REDISPATCHED),
      "",
      "Atomaton: no CI run was ever started for this pull request's head commit, so the patrol started " +
        `validation again (attempt ${attempt} of ${PATROL_ATTEMPT_LIMIT}).`,
      ...(refusal === undefined ? [] : ["", "GitHub refused this attempt:", "", %s]),
    ].join("\\n"),
  );
}
''' % fence
s=s.replace(old,new)
open(p,'w').write(s)
