p='workflows/atomaton-manual-comment.wac.ts'
s=open(p).read()
s=s.replace(" * `/stop`: take the comment out of the thread and leave the request the run polls for."," * `!stop`: leave the request the run polls for, and close the work under the issue.")
s=s.replace("""    // The comment is about to be deleted, so its text has to travel with the step: the
    // receipt names the commands after the `/stop` and preserves the rest (#297).
    ATOMATON_COMMENT_BODY""","""    // The receipt names the commands after the `!stop`, which nothing else reads (#297).
    ATOMATON_COMMENT_BODY""")
open(p,'w').write(s)

p='adapters/github/unfinished.ts'
s=open(p).read()
s=s.replace("""export interface UnfinishedChild {""","""/** The `needs` of a sub-issue `!stop` closed: it waits for a person, not for an issue. */
export const STOPPED = 0;

export interface UnfinishedChild {""")
s=s.replace("/** The issue that has to be done first. */","/** The issue that has to be done first, or `STOPPED`. */")
s=s.replace("""  return unfinished.map(({ child, needs }) => `#${child} (needs #${needs})`).join(", ");""","""  return unfinished.map(({ child, needs }) => `#${child} (${describeNeeds(needs)})`).join(", ");""")
s=s.replace("""export function describeUnfinished(""","""export function describeNeeds(needs: number): string {
  return needs === STOPPED ? "stopped" : `needs #${needs}`;
}

export function describeUnfinished(""")
s=s.replace(""" * Which sub-issues are unfinished: returned to their parent to wait for another issue.""",""" * Which sub-issues are unfinished: returned to their parent to wait for another issue, or
 * closed by a `!stop`.""")
open(p,'w').write(s)

p='adapters/github/sub-issue-report.ts'
s=open(p).read()
s=s.replace("`${UNFINISHED_OPENING}${report.child}** (needs #${report.needs})`","`${UNFINISHED_OPENING}${report.child}** (${describeNeeds(report.needs)})`")
s=s.replace('`ended unfinished (needs #${needs})`','`ended unfinished (${describeNeeds(needs)})`')
s=s.replace("/** Set when the child was returned unfinished: the issue it needs. */","/** Set when the child is unfinished: the issue it needs, or `STOPPED`. */")
i=s.index('import ')
s=s[:i]+'import { describeNeeds } from "./unfinished.ts";\n'+s[i:]
open(p,'w').write(s)
