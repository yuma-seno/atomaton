def sub(p,old,new,count=1):
    s=open(p).read(); assert s.count(old)==count,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))

p='src/domain/delivery/merge-readiness.ts'
sub(p,'''  // work branch. Guarded on the verdict so a ruleset repository reports it once. Only an
  // agent's merge is asked: the machinery's own pull requests (the update, the release)
  // have no run that could bring the base in, and would be refused for good.
''','''  // work branch. Guarded on the verdict so a ruleset repository reports it once. Asked of
  // every actor: the merge queue brings the base in for those that cannot (#2320).
''')
sub(p,'if (actor === "agent" && signals.verdict !== "behind") {','if (signals.verdict !== "behind") {')

p='src/domain/delivery/auto-merge.ts'
sub(p,''' * `statuses: write`, a person can only write one under their own login, and a push changes
 * the head SHA, which drops it.
''',''' * `statuses: write`, a person can only write one under their own login, and a push changes
 * the head SHA, which drops it. The one head it follows to is the merge queue's own merge of
 * the base into a vouched head (`provenanceCarries`).
''')
sub(p,''' * No kind carries a file check: the job that writes the provenance status has judged the
 * files of the head it vouches for, and a push drops the status.''',''' * The eligibility asks no file check: whoever writes the provenance status has judged the
 * files of the head it vouches for, and a push drops the status.''')
sub(p,'''export function provenanceCarries(head: CarriedHead): string | undefined {
  return `not implemented for ${head.kind}`;
}''','''export function provenanceCarries(head: CarriedHead): string | undefined {
  const { kind, own, broughtIn } = head;
  if (!Object.hasOwn(AUTO_MERGE_KINDS, kind)) return `no condition is known for the kind \\`${kind}\\``;
  if (!head.intoDefaultBranch) return "its base is not the default branch";
  const unread = "the changed files could not be read in full";
  if (own === undefined) return unread;
  if (kind === "release") {
    return own.length > 0 && own.every((path) => path === "package.json")
      ? undefined
      : "a release changes `package.json` and nothing else";
  }
  // An update's `checks` verdict is read off the two releases alone, so merging the base in
  // cannot change it. What the base can change is a file the update overwrote.
  if (broughtIn === undefined) return unread;
  const both = broughtIn.filter((path) => own.includes(path));
  return both.length === 0 ? undefined : `the base changed ${both.map((path) => `\\`${path}\\``).join(", ")}, which the update also changes`;
}''')

p='src/adapters/github/merge-execution.ts'
sub(p,'function readProvenance(repo: string, sha: string)','export function readProvenance(repo: string, sha: string)')
sub(p,'''/**
 * Deletes the branch a merged''','''/** Writes the provenance status on `sha`; false when it was not written. Needs `statuses: write`. */
export function writeProvenance(repo: string, sha: string, description: string): boolean {
  const { code, stderr, stdout } = gh(
    "api", "-X", "POST", `repos/${repo}/statuses/${sha}`,
    "-f", "state=success", "-f", `context=${PROVENANCE_CONTEXT}`,
    "-f", `description=${description}`,
  );
  if (code) log(`WARN could not write the ${PROVENANCE_CONTEXT} status on ${sha}: ${stderr || stdout}`);
  return code === 0;
}

/**
 * Deletes the branch a merged''')
# Asked ahead of `hold`: what the machinery may not merge is not queued either.
s=open(p).read()
i=s.index('  if (request.hold?.({')
j=s.index('  // A merge commit, so the commit')
block=s[i:j]
k=block.index('  if (actor === "machinery") {')
hold, perm = block[:k], block[k:]
perm=perm.replace('  if (actor === "machinery") {','''  // Ahead of `hold`, so that what the machinery may not merge is not queued either.
  if (actor === "machinery" && (readiness.ready || request.hold !== undefined)) {''')
s=s[:i]+perm+hold+s[j:]
s=s.replace('import {','import {',1)
open(p,'w').write(s)
s=open(p).read()
if 'PROVENANCE_CONTEXT' not in s[:s.index('function log')]:
    import re
    s,n=re.subn(r'import \{([^}]*)\} from "\.\./\.\./domain/delivery/auto-merge\.ts";',lambda m:'import {'+m.group(1).rstrip().rstrip(',')+', PROVENANCE_CONTEXT } from "../../domain/delivery/auto-merge.ts";',s,count=1)
    assert n==1
    open(p,'w').write(s)

p='src/entrypoints/machinery/update-atomaton.ts'
s=open(p).read()
i=s.index('    const wrote = sha === "" ? null : gh(')
j=s.index('    if (wrote === null || wrote.code !== 0) {')
s=s[:i]+'    const wrote = sha !== "" && writeProvenance(repo, sha, "Opened by the update workflow");\n'+s[j:]
s=s.replace('    if (wrote === null || wrote.code !== 0) {','    if (!wrote) {')
if s.count('PROVENANCE_CONTEXT')==2:
    pass
s=s.replace('import ','import { writeProvenance } from "../../adapters/github/merge-execution.ts";\nimport ',1)
open(p,'w').write(s)

p='src/adapters/github/merge-queue-thread.ts'
sub(p,'authoredByBot: false,\n      intoDefaultBranch: false,','authoredByBot: p.user?.type === "Bot",\n      intoDefaultBranch: p.base.ref === p.base.repo?.default_branch,')
sub(p,'base: { ref: string };\n}','base: { ref: string; repo?: { default_branch?: string } };\n  user?: { type?: string } | null;\n}')
sub(p,'import { approvalOn, mergeQueue, type Approval,','import { approvalOn, mergeQueue, mergeRoute, type Approval,')
sub(p,'import { ghRead,','import type { MergeRequest } from "./merge-execution.ts";\nimport { ghRead,')
open(p,'a').write('''
/** `executeMerge`'s `hold`: true when the queue is to take the pull request rather than this call. */
export function holdForQueue(repo: string, number: number): NonNullable<MergeRequest["hold"]> {
  return ({ blockers, refs, validationInFlight }) => {
    // The queue is read only where it can change the answer.
    const alone = mergeRoute({ blockers, validationInFlight, queue: [] });
    if (alone !== "merge") return alone === "enqueue";
    return mergeRoute({ blockers, validationInFlight, queue: readMergeQueue(repo, refs.baseRefName, number) }) === "enqueue";
  };
}
''')

p='src/entrypoints/tools/mcp/lib/github/merge.ts'
s=open(p).read()
i=s.index('    hold: ({ blockers, refs, validationInFlight }) => {')
j=s.index('  });\n  const { declared } = execution;')
s=s[:i]+'    hold: holdForQueue(REPO, num),\n'+s[j:]
s=s.replace('import { queueRecordBody, readMergeQueue }','import { holdForQueue, queueRecordBody }')
s=s.replace('import { mergeRoute } from "../../../../../domain/delivery/merge-queue.ts";\n','')
open(p,'w').write(s)

p='src/entrypoints/machinery/auto-merge.ts'
sub(p,''' * A refusal is not a failed job.''',''' * What only has to be brought up to date, or wait for CI or for the queue ahead of it, is put
 * in the merge queue (#2320) rather than left to a person.
 *
 * A refusal is not a failed job.''')
sub(p,'''function main(): void {''','''/** Records the head as waiting to be merged and starts the queue of its base. */
function enqueue(repo: string, number: number, head: string, base: string): void {
  const note = `Atomaton: queued to merge into \\`${base}\\`. The queue brings the base in and waits for CI as needed, then merges.`;
  const record = { kind: "entered", head, base, approvedAt: Math.floor(Date.now() / 1000) } as const;
  if (!commentOn(repo, number, queueRecordBody(record, withLLMContext("exclude", note)))) {
    handBack(repo, number, "it could not be put in the merge queue");
    return;
  }
  // A start that fails is picked up by the patrol, which reads the record.
  if (!dispatchMergeQueue(repo, base)) console.error(`[auto-merge] the queue of ${base} could not be started`);
}

function main(): void {''')
sub(p,'''    ...(token === undefined ? {} : { token }),
''','''    ...(token === undefined ? {} : { token }),
    hold: holdForQueue(repo, number),
''')
sub(p,'''  handBack(repo, number, execution.detail);
}''','''  if (execution.stage === "held") {
    enqueue(repo, number, execution.refs.headRefOid, execution.refs.baseRefName);
    return;
  }
  handBack(repo, number, execution.detail);
}''')
sub(p,'''import { commentOn } from "../../adapters/github/comments.ts";''','''import { dispatchMergeQueue } from "../../adapters/actions/dispatch-targets.ts";
import { commentOn } from "../../adapters/github/comments.ts";''')
sub(p,'''import { readPullRequest }''','''import { holdForQueue, queueRecordBody } from "../../adapters/github/merge-queue-thread.ts";
import { readPullRequest }''')
sub(p,'import { AUTO_MERGE_TAG }','import { AUTO_MERGE_TAG, withLLMContext }')

p='src/entrypoints/machinery/validate-pull-request.ts'
sub(p,'''  let autoMerge = false;
  if (contextsPassed(outcome.verdict)) {''','''  let autoMerge = false;
  // A queued head is merged by the queue, so the job must not race it.
  if (contextsPassed(outcome.verdict) && !queued) {''')

p='src/entrypoints/machinery/merge-queue.ts'
sub(p,'''  /** Merges `head` and no other. */
  /** The auto-merge kind''','''  /** The auto-merge kind''')
sub(p,'''  merge(number: number, head: string): MergeAttempt;''','''  /** Merges `head` and no other. */
  merge(number: number, head: string): MergeAttempt;''')
sub(p,'''  startAuthor(pull: OpenPull, why: string)''','''  startAuthor(pull: Pick<OpenPull, "number" | "body">, why: string)''')
sub(p,'export function returnToAuthor(ports: QueuePorts, pull: OpenPull, reason: string)','export function returnToAuthor(ports: QueuePorts, pull: Pick<OpenPull, "number" | "body">, reason: string)')
sub(p,'''  const sendBack = (reason: string): true => returnToAuthor(ports, pull, reason);
  const toPerson = (reason: string): true => leaveToPerson(ports, pull.number, reason);''','''  const toPerson = (reason: string): true => leaveToPerson(ports, pull.number, reason);
  // A pull request the machinery merges has no author to start.
  const sendBack = (reason: string): true =>
    ports.vouched(pull) === undefined ? returnToAuthor(ports, pull, reason) : toPerson(reason);''')
sub(p,'''      const next = afterBaseMerge(''','''      // Asked of the head being left behind: the new one carries no status yet.
      const kind = ports.vouched(pull);
      const next = afterBaseMerge(''')
sub(p,'''        case "carry": {
          ports.record(''','''        case "carry": {
          const notCarried = kind === undefined ? undefined : ports.carryProvenance(pull, kind, next.approval.head);
          if (notCarried !== undefined) {
            return toPerson(`${notCarried}; start "Atomaton Validate PR" on the new head before merging`);
          }
          ports.record(''')

p='src/entrypoints/machinery/patrol-turns.ts'
sub(p,'{ number, state: "open", head, branch, base, body, authoredByBot: true, intoDefaultBranch: false },','{ number, body },')

p='src/entrypoints/machinery/lib/merge-queue-ports.ts'
sub(p,'''export function githubQueuePorts(repo: string): QueuePorts {''','''/** GitHub's compare lists this many files at most, so a list this long may be cut short. */
const COMPARE_FILES_MAX = 300;

/** The paths `from...to` changed, both names of a rename; undefined when not read in full. */
function changedBetween(repo: string, from: string, to: string): string[] | undefined {
  const read = ghRead(
    "api",
    `repos/${repo}/compare/${from}...${to}`,
    "--jq",
    "{count: (.files | length), paths: [.files[] | .filename, .previous_filename // empty]}",
  );
  if (read.code) return undefined;
  try {
    const { count, paths } = JSON.parse(read.stdout) as { count: number; paths: string[] };
    return count < COMPARE_FILES_MAX ? paths : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The eligibility the machinery's own status gives `head`, or undefined when it gives none.
 * Throws on statuses that could not be read: taken for "none", a release would be merged as
 * an agent's and lose the status on the next base merge.
 */
function vouchedHead(repo: string, body: string, authoredByBot: boolean, head: string) {
  const markerKind = AUTO_MERGE_TAG.readProse(body);
  if (markerKind === undefined) return undefined;
  const statuses = readProvenance(repo, head);
  if (statuses === undefined) throw new Error(`could not read the statuses on ${head}`);
  const eligibility = autoMergeEligibility({ markerKind, authoredByBot, headSha: head, statuses });
  return eligibility.ok ? eligibility : undefined;
}

export function githubQueuePorts(repo: string): QueuePorts {''')
sub(p,'''    vouched: () => undefined,
    carryProvenance: () => "not implemented",''','''    vouched: (pull) => vouchedHead(repo, pull.body, pull.authoredByBot, pull.head)?.kind,
    carryProvenance: (pull, kind, head) => {
      const why = provenanceCarries({
        kind,
        intoDefaultBranch: pull.intoDefaultBranch,
        own: changedBetween(repo, pull.base, head),
        ...(kind === "update" ? { broughtIn: changedBetween(repo, pull.head, head) } : {}),
      });
      if (why !== undefined) return why;
      return writeProvenance(repo, head, "Carried by the merge queue") ? undefined : "the auto-merge status could not be written";
    },''')
sub(p,'''    merge: (number, head) => {
      const execution = executeMerge({
        repo,
        number,
        actor: "agent",''','''    merge: (number, head) => {
      const read = readPullRequest<{ body?: string }>(repo, number, "body");
      if (!read.known) throw new Error(`could not read #${number}: ${read.why}`);
      // Whether a bot opened it is `executeMerge`'s to ask again, off what it reads itself.
      const vouched = vouchedHead(repo, read.value.body ?? "", true, head);
      let token: UpdateToken | undefined;
      if (vouched?.token === "update") {
        token = updateTokenFromEnv() ?? undefined;
        if (token === undefined) {
          return { kind: "refused", detail: "an update merges with `ATOMATON_UPDATE_TOKEN`, and this repository has not set it" };
        }
      }
      const execution = executeMerge({
        repo,
        number,
        actor: vouched === undefined ? "agent" : "machinery",
        ...(token === undefined ? {} : { token }),''')
sub(p,'import { gh } from "../../../adapters/github/gh.ts";','''import { gh, ghRead } from "../../../adapters/github/gh.ts";''')
sub(p,'import { executeMerge } from','import { executeMerge, readProvenance, writeProvenance } from')
sub(p,'import { HOLD_TAG, withLLMContext } from "../../../adapters/github/tags.ts";','''import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { AUTO_MERGE_TAG, HOLD_TAG, withLLMContext } from "../../../adapters/github/tags.ts";''')
sub(p,'import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";','''import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import { updateTokenFromEnv, type UpdateToken } from "../../../adapters/github/update-token.ts";''')
sub(p,'import { acceptedAddressee,','''import { autoMergeEligibility, provenanceCarries } from "../../../domain/delivery/auto-merge.ts";
import { acceptedAddressee,''')

p='src/workflows/atomaton-merge-queue.wac.ts'
sub(p,'''// `statuses: read` only: the queue's record is a mark on the pull request's thread, and a second
// writer of commit statuses would weaken what the provenance status proves.''','''// `statuses: write` is for one thing: carrying the auto-merge provenance status to the head the
// queue itself made by merging the base into a vouched one (#2320). The queue's record stays a
// mark on the pull request's thread. `ATOMATON_UPDATE_TOKEN` is what an update is merged with.''')
sub(p,'env: { GH_TOKEN: "${{ github.token }}", REPO:','env: {\n      GH_TOKEN: "${{ github.token }}",\n      ATOMATON_UPDATE_TOKEN: "${{ secrets.ATOMATON_UPDATE_TOKEN }}",\n      REPO:')
sub(p,'BASE: "${{ inputs.base }}" },','BASE: "${{ inputs.base }}",\n    },')
sub(p,'statuses: "read" },','statuses: "write" },')
