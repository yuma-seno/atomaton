def sub(p, old, new, count=1):
    s=open(p).read()
    assert old in s, (p,old)
    s=s.replace(old,new,count)
    open(p,'w').write(s)
p='adapters/github/unfinished.ts'
sub(p,''' * being completed and its last `atomaton:unfinished` marker has not been lifted. Every
 * read that fails throws: "could not tell" must never read as "none unfinished".''',''' * being completed and its last `atomaton:unfinished` marker has neither been lifted nor
 * been followed by a reopen. Every read that fails throws: "could not tell" must never read
 * as "none unfinished"; an unreadable timeline keeps the marker.''')
sub(p,'import { issueLinks } from "./issue-links.ts";\n','import { issueLinks } from "./issue-links.ts";\nimport { reopenedAfter } from "./reopened.ts";\n')
sub(p,'  let needs: number | undefined;\n  for (const { body = "", user } of listComments(repo, issue)) {','  let needs: number | undefined;\n  let markedAt = "";\n  for (const { body = "", user, created_at = "" } of listComments(repo, issue)) {')
sub(p,'    needs = UNFINISHED_TAG.readProse(body) ?? needs;\n  }\n  return needs;','''    const marked = UNFINISHED_TAG.readProse(body);
    if (marked !== undefined) [needs, markedAt] = [marked, created_at];
  }
  if (needs === undefined) return undefined;
  // A person who reopened it by hand wrote no marker saying so.
  return markedAt !== "" && reopenedAfter(repo, issue, markedAt) ? undefined : needs;''')

p='entrypoints/tools/lib/reopen-unfinished.ts'
sub(p,'it is unfinished (needs #${needs}). Pass','it is unfinished (${describeNeeds(needs)}). Pass')
sub(p,'  const why = whyStillWaiting(repo, issue, needs);','  // A stopped one waits for no other issue.\n  const why = needs === STOPPED ? undefined : whyStillWaiting(repo, issue, needs);')
sub(p,'so it is unfinished again (needs #${needs}).','so it is unfinished again (${describeNeeds(needs)}).')
s=open(p).read()
import re
m=re.search(r'import \{([^}]*)\} from "\.\./\.\./\.\./adapters/github/unfinished\.ts";',s)
names=[n.strip() for n in m.group(1).split(',') if n.strip()]+['STOPPED','describeNeeds']
s=s[:m.start()]+'import { '+', '.join(sorted(names))+' } from "../../../adapters/github/unfinished.ts";'+s[m.end():]
open(p,'w').write(s)

p='adapters/github/unfinished.ts'
sub(p,'"To give a sub-issue\'s work up, call `close_sub_issue` on it with the reason."','"To go on with a sub-issue, launch it with `reopen_note`; to give its work up, call `close_sub_issue` on it with the reason."')

p='entrypoints/machinery/lib/stop-close.ts'
sub(p,'const body = open && node.kind === "issue" ?','// On a pull request it keeps the rescue branch and the session.\n      const body = open ?')

p='entrypoints/machinery/prune-rescue-branches.ts'
sub(p,'    if (leftFrozen(repo, number, "deleting the rescue branch of")) continue;\n','''    if (leftFrozen(repo, number, "deleting the rescue branch of")) continue;
    if (mayGoOn(repo, number)) continue;
''')
sub(p,'function main(): void {','''/** Closed by a stop or returned unfinished: the branch is picked up from. A failed read keeps it. */
function mayGoOn(repo: string, number: number): boolean {
  try {
    return unfinishedNeeds(repo, number) !== undefined;
  } catch (e) {
    console.log(`::warning::could not tell whether #${number} is unfinished, so its rescue branch stays: ${(e as Error).message}`);
    return true;
  }
}

function main(): void {''')
s=open(p).read()
i=s.index('import ')
s=s[:i]+'import { unfinishedNeeds } from "../../adapters/github/unfinished.ts";\n'+s[i:]
open(p,'w').write(s)

p='entrypoints/machinery/close-with-remove-branch.ts'
sub(p,'  say(branchesRemovedNotice(number, deleted));\n','''  say(branchesRemovedNotice(number, deleted));

  // With the branches gone nothing under it can be picked up, so nothing stays unfinished.
  for (const node of tree.filter((candidate) => candidate.kind === "issue")) {
    try {
      if (node.number !== number && standingUnfinishedMarker(repo, node.number) === undefined) continue;
      if (!commentOn(repo, node.number, `${LLM_CONTEXT_TAG.write("exclude")}\\n${UNFINISHED_LIFTED_TAG.write("withdrawn")}`)) {
        console.error(`::warning::could not withdraw #${node.number}`);
      }
    } catch (e) {
      console.error(`::warning::could not withdraw #${node.number}: ${(e as Error).message}`);
    }
  }
''')
s=open(p).read()
s=s.replace('LLM_CONTEXT_TAG }','LLM_CONTEXT_TAG, UNFINISHED_LIFTED_TAG }',1)
i=s.index('import ')
s=s[:i]+'import { standingUnfinishedMarker } from "../../adapters/github/unfinished.ts";\n'+s[i:]
open(p,'w').write(s)
