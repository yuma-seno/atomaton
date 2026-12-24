exec(open('/tmp/atomaton-workspace/impl1.py').read().split("p='src/domain")[0])
p='src/adapters/github/merge-queue-thread.ts'
s=open(p).read()
s=s.replace('''import { approvalOn, type Approval, type QueueRecord } from "../../domain/delivery/merge-queue.ts";''','''import { approvalOn, mergeQueue, type Approval, type QueueEntry, type QueueRecord } from "../../domain/delivery/merge-queue.ts";
import { ghRead, splitConcatenatedJson } from "./gh.ts";''')
s=s.replace('''/** A comment carrying''','''export interface OpenPull {
  readonly number: number;
  readonly state: string;
  readonly head: string;
  readonly branch: string;
  readonly base: string;
  readonly body: string;
}

interface WirePull {
  number: number;
  state: string;
  body: string | null;
  head: { sha: string; ref: string };
  base: { ref: string };
}

/** The open pull requests aimed at `base`, or undefined when they could not be listed. */
export function openPullsOf(repo: string, base: string): OpenPull[] | undefined {
  const read = ghRead("api", `repos/${repo}/pulls?state=open&base=${encodeURIComponent(base)}&per_page=100`, "--paginate");
  if (read.code) return undefined;
  try {
    const pages = splitConcatenatedJson(read.stdout);
    if (!pages.every(Array.isArray)) return undefined;
    return (pages.flat() as WirePull[]).map((p) => ({
      number: p.number,
      state: p.state,
      head: p.head.sha,
      branch: p.head.ref,
      base: p.base.ref,
      body: p.body ?? "",
    }));
  } catch {
    return undefined;
  }
}

/** The queue of `base` without `except`, or undefined when it could not be read. */
export function readMergeQueue(repo: string, base: string, except: number): QueueEntry[] | undefined {
  const pulls = openPullsOf(repo, base)?.filter((p) => p.number !== except);
  if (pulls === undefined) return undefined;
  return mergeQueue(
    base,
    pulls.map((p) => {
      const thread = readQueueThread(repo, p.number);
      return { number: p.number, base: p.base, head: p.head, turnTakenAt: thread?.turnTakenAt, records: thread?.records };
    }),
  );
}

/** A comment carrying''')
open(p,'w').write(s)

p='src/entrypoints/machinery/merge-queue.ts'
edit(p,[
('''  APPROVAL_CONTEXT,
  afterBaseMerge,
  describeApproval,
  describeWithdrawal,
  headAction,''','''  afterBaseMerge,
  headAction,'''),
('''  type BaseMerge,
  type CommitStatus,
  type QueueCandidate,
} from "../../domain/delivery/merge-queue.ts";''','''  type BaseMerge,
  type QueueCandidate,
  type QueueRecord,
} from "../../domain/delivery/merge-queue.ts";
import type { OpenPull, QueueThread } from "../../adapters/github/merge-queue-thread.ts";'''),
('''export interface OpenPull {
  readonly number: number;
  readonly state: string;
  readonly head: string;
  readonly branch: string;
  readonly base: string;
  readonly body: string;
}
''','''export type { OpenPull };
'''),
('''  statuses(sha: string): readonly CommitStatus[] | undefined;
  /** Epoch seconds the pull request's turn was last claimed. */
  turnTakenAt(number: number): number | undefined;
  writeStatus(sha: string, description: string): void;''','''  thread(number: number): QueueThread | undefined;
  /** Writes `record` on the pull request's thread, saying `note` to whoever reads it. */
  record(number: number, record: QueueRecord, note: string): void;'''),
('''    const candidates: QueueCandidate[] = pulls.map((p) => ({
      number: p.number,
      base: p.base,
      turnTakenAt: ports.turnTakenAt(p.number),
      statuses: ports.statuses(p.head),
    }));''','''    const candidates: QueueCandidate[] = pulls.map((p) => {
      const thread = ports.thread(p.number);
      return { number: p.number, base: p.base, head: p.head, turnTakenAt: thread?.turnTakenAt, records: thread?.records };
    });'''),
('''    ports.writeStatus(pull.head, describeWithdrawal(reason));
    return true;
  };
  const toPerson''','''    leave(reason);
    return true;
  };
  const toPerson'''),
('''    ports.handToPerson(pull.number, reason);
    ports.writeStatus(pull.head, describeWithdrawal(reason));''','''    ports.handToPerson(pull.number, reason);
    leave(reason);'''),
('''  // The turn is given first: if that fails, the approval still stands''','''  const leave = (reason: string): void =>
    ports.record(pull.number, { kind: "left" }, `Atomaton: this pull request left the merge queue (${reason}).`);
  // The turn is given first: if that fails, the approval still stands'''),
('''          const description = describeApproval(next.approval);
          if (description === undefined) throw new Error(`the approval of #${pull.number} does not fit a status description`);
          ports.writeStatus(next.head, description);
          ports.validate(pull.number, next.head, pull.branch);''','''          ports.record(pull.number, { kind: "entered", ...next.approval }, "Atomaton: the base branch was merged in; still queued.");
          ports.validate(pull.number, next.approval.head, pull.branch);'''),
('''  await advance(githubQueuePorts(values.repo, APPROVAL_CONTEXT), values.base);''','''  await advance(githubQueuePorts(values.repo), values.base);'''),
])

p='src/entrypoints/machinery/lib/merge-queue-ports.ts'
s=open(p).read()
a=s.index('interface WirePull'); b=s.index('const OPENED_BY')
s=s[:a]+'''function call(...args: string[]): string {
  const result = gh(...args);
  if (result.code) throw new Error(`gh ${args.slice(0, 2).join(" ")} failed: ${result.stderr || result.stdout}`);
  return result.stdout;
}

'''+s[b:]
a=s.index('export function githubQueuePorts'); 
b=s.index('    merge: (number, head) => {')
c=s.index('  const handToPerson = ', a)
d=s.index('  return {\n    openPulls', a)
e=s.index('/**\n * Whether the queue holds')
body_hand=s[c:d]
s=s[:a]+'''export function githubQueuePorts(repo: string): QueuePorts {
'''+body_hand+'''  return {
    openPulls: (base) => {
      const pulls = openPullsOf(repo, base);
      if (pulls === undefined) throw new Error(`could not list the open pull requests of ${base}`);
      return pulls;
    },
    thread: (number) => readQueueThread(repo, number),
    record: (number, record, note) => {
      if (!commentOn(repo, number, queueRecordBody(record, withLLMContext("exclude", note)))) {
        throw new Error(`could not record the queue mark on #${number}`);
      }
    },
'''+s[b:e].rstrip()+"\n"
s=s.replace('''import { gh, ghRead, splitConcatenatedJson } from "../../../adapters/github/gh.ts";''','''import { gh } from "../../../adapters/github/gh.ts";
import { openPullsOf, queueRecordBody, readQueueThread } from "../../../adapters/github/merge-queue-thread.ts";''')
s=s.replace('import { HOLD_TAG, TOOK_TAG, withLLMContext }','import { HOLD_TAG, withLLMContext }')
s=s.replace('import { listComments, shapeComment } from "../../../adapters/github/thread.ts";\n','')
s=s.replace('import { APPROVAL_CONTEXT, approvalOn } from "../../../domain/delivery/merge-queue.ts";\n','')
s=s.replace('import type { OpenPull, QueuePorts }','import type { QueuePorts }')
# `call` is only needed while something writes through it.
a=s.index('function call('); b=s.index('const OPENED_BY')
s=s[:a]+s[b:]
open(p,'w').write(s)

p='src/entrypoints/machinery/validate-pull-request.ts'
edit(p,[
('import { queueHolds } from "./lib/merge-queue-ports.ts";','import { queuedApproval } from "../../adapters/github/merge-queue-thread.ts";'),
('    queueHolds(repo, Number(values.number), baseRef, headSha);','    queuedApproval(repo, Number(values.number), baseRef, headSha) !== undefined;'),
])

p='src/workflows/atomaton-validate-pr.wac.ts'
edit(p,[('''      // `statuses: read` for the approval on the head (#2190). Never `write` here.
      permissions: { ...ATOMATON_WORKFLOW_PERMISSIONS, checks: "write", statuses: "read" },''','''      permissions: { ...ATOMATON_WORKFLOW_PERMISSIONS, checks: "write" },''')])
