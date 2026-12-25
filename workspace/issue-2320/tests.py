def sub(p,old,new,count=1):
    s=open(p).read(); assert s.count(old)>=1,(p,old); open(p,'w').write(s.replace(old,new,count))
def add(p,text): open(p,'a').write(text)

sub('src/domain/delivery/merge-readiness.test.ts','''    expect(kinds).toEqual(["draft", "conflicting", "checks-stale"]);
  });
});''','''    expect(kinds).toEqual(["draft", "conflicting", "checks-stale"]);
  });

  test.each([
    ["behind its base", 2],
    ["whose compare could not be read", undefined],
  ])("the machinery's merge is stopped on a branch %s", (_name, behindBy) => {
    const caseSignals = signals({ authoredByAgent: false, behindBy });
    const result = decideMergeReadiness(standingOf(caseSignals), declarationOf(caseSignals), "machinery");
    expect(result.blockers.map((b) => b.kind)).toEqual(["behind"]);
  });
});''')

add('src/domain/delivery/auto-merge.test.ts','''
describe("carrying the provenance status to a head the merge queue made", () => {
  const release = { kind: "release", intoDefaultBranch: true, own: ["package.json"] };
  const update = { kind: "update", intoDefaultBranch: true, own: ["a.ts", "b.ts"], broughtIn: ["c.ts"] };

  test.each([
    ["a release that changes package.json only", release],
    ["an update whose paths the base did not touch", update],
  ])("is carried for %s", (_name, head) => {
    expect(provenanceCarries(head)).toBeUndefined();
  });

  test.each([
    ["a release that changes another file", { ...release, own: ["package.json", "src/a.ts"] }, "package.json"],
    ["a release that changes nothing", { ...release, own: [] }, "package.json"],
    ["a file list that could not be read", { ...release, own: undefined }, "could not be read"],
    ["an update whose path the base changed", { ...update, broughtIn: ["b.ts"] }, "`b.ts`"],
    ["an update whose base changes could not be read", { ...update, broughtIn: undefined }, "could not be read"],
    ["a base that is not the default branch", { ...release, intoDefaultBranch: false }, "default branch"],
    ["a kind with no condition", { ...release, kind: "deploy" }, "`deploy`"],
  ])("is not carried for %s", (_name, head, why) => {
    expect(provenanceCarries(head)).toContain(why);
  });
});
''')
s=open('src/domain/delivery/auto-merge.test.ts').read()
import re
s=re.sub(r'import \{([^}]*)\} from "\./auto-merge\.ts";',lambda m:'import {'+m.group(1).rstrip()+', provenanceCarries } from "./auto-merge.ts";',s,1)
open('src/domain/delivery/auto-merge.test.ts','w').write(s)

p='src/entrypoints/machinery/merge-queue.test.ts'
sub(p,'''function fake(count: number, blockers: Record<number, BlockerKind[]> = {}, answer: BaseMerge = { kind: "refused" }) {''','''function fake(
  count: number,
  blockers: Record<number, BlockerKind[]> = {},
  answer: BaseMerge = { kind: "refused" },
  /** The pull requests the machinery merges on its own, and why a new head of one is not vouched for. */
  marked: Record<number, string> = {},
  notCarried?: string,
) {''')
sub(p,'pulls.set(n, { number: n, state: "open", head: sha(n), branch: `b${n}`, base: "main", body: "" });','''pulls.set(n, {
      number: n, state: "open", head: sha(n), branch: `b${n}`, base: "main", body: "",
      authoredByBot: true, intoDefaultBranch: true,
    });''')
sub(p,'''    merge: (n) => {
      const kinds''','''    vouched: (p) => marked[p.number],
    carryProvenance: (p, kind, head) => {
      if (notCarried === undefined) log.push(`vouch ${p.number} ${kind} ${head[0]}`);
      return notCarried;
    },
    merge: (n) => {
      const kinds''')
add(p,'''
describe("a pull request the machinery merges, in the queue", () => {
  const behind = (parent: string): BaseMerge => ({ kind: "merged", sha: sha(9), parents: [parent] });

  test("release, update and agent pull requests are each taken up from behind and merged", async () => {
    const { ports, log, pulls } = fake(3, {}, { kind: "refused" }, { 1: "release", 2: "update" });
    const stale = new Set([1, 2, 3]);
    const merge = ports.merge;
    ports.merge = (n, head) =>
      stale.has(n)
        ? { kind: "not-ready", blockers: [{ kind: "behind", detail: "behind" }] as never, validationInFlight: false }
        : merge(n, head);
    ports.mergeBase = (branch) => {
      const n = Number(branch.slice(1));
      return { kind: "merged", sha: sha(n + 4), parents: [pulls.get(n)!.head] };
    };
    ports.validate = (n, head) => {
      stale.delete(n);
      pulls.set(n, { ...pulls.get(n)!, head });
      log.push(`validate ${n}`);
    };
    for (let run = 0; run < 4; run++) await advance(ports, "main");
    expect(log).toEqual([
      "vouch 1 release 5", "validate 1", "merge 1", "after 1",
      "vouch 2 update 6", "validate 2", "merge 2", "after 2",
      "validate 3", "merge 3", "after 3",
    ]);
  });

  test("the status follows the queue's own merge of the base, and no head somebody pushed", async () => {
    const own = fake(1, { 1: ["behind"] }, behind(sha(1)), { 1: "release" });
    await advance(own.ports, "main");
    const pushed = fake(1, { 1: ["behind"] }, behind(sha(7)), { 1: "release" });
    await advance(pushed.ports, "main");
    expect([own.log, pushed.log]).toEqual([["vouch 1 release 9", "validate 1"], ["person 1"]]);
  });

  test("a new head that no longer meets the job's conditions is a person's", async () => {
    const { ports, log, records } = fake(1, { 1: ["behind"] }, behind(sha(1)), { 1: "update" }, "the base changed a.ts");
    await advance(ports, "main");
    expect(log).toEqual(["person 1"]);
    expect(records.get(1)!.at(-1)).toEqual({ kind: "left" });
  });

  test.each([
    ["a conflict", ["behind", "conflicting"] as BlockerKind[]],
    ["red CI", ["checks-failing"] as BlockerKind[]],
  ])("%s is a person's, since no author can be started", async (_name, blockers) => {
    const { ports, log } = fake(1, { 1: blockers }, { kind: "refused" }, { 1: "release" });
    await advance(ports, "main");
    expect(log).toEqual(["person 1"]);
  });
});
''')

p='src/entrypoints/machinery/auto-merge.test.ts'
sub(p,'function runScript(view: unknown, files: string[], env: Record<string, string> = {}): string[] {','''function runScript(view: unknown, files: string[], env: Record<string, string> = {}, first: unknown[] = []): string[] {''')
sub(p,'''        FAKE_GH_RESPONSES: JSON.stringify([
''','''        FAKE_GH_RESPONSES: JSON.stringify([
          ...first,
''')
sub(p,'''    expect(merged(calls)).toBe(true);
    expect(labelled(calls)).toBe(false);
  });
});''','''    expect(merged(calls)).toBe(true);
    expect(labelled(calls)).toBe(false);
  });

  // The queue (#2320): what only has to wait, or be brought up to date, is not a person's.
  const another = {
    number: 3,
    state: "open",
    body: null,
    head: { sha: "c".repeat(40), ref: "other" },
    base: { ref: "main" },
  };
  const ahead = queueRecordBody({ kind: "entered", head: another.head.sha, base: "main", approvedAt: 1 }, "queued");
  const behind = [{ match: ["compare/"], stdout: "2" }];
  const queuedBehindAnother = [
    { match: ["pulls?state=open&base=main"], stdout: JSON.stringify([another]) },
    {
      match: ["api", "issues/3/comments"],
      stdout: JSON.stringify([{ id: 1, body: ahead, user: { login: "github-actions[bot]", type: "Bot" } }]),
    },
  ];
  const UPDATE_VIEW = { ...VIEW, body: "<!-- atomaton:auto-merge=update -->\\n" };

  test.each([
    ["release pull request behind its base", VIEW, behind],
    ["update pull request behind its base", UPDATE_VIEW, behind],
    ["release pull request with another ahead of it in the queue", VIEW, queuedBehindAnother],
  ])("a %s is queued, not handed to a person", (_name, view, first) => {
    const calls = runScript(view, ["package.json"], { ATOMATON_UPDATE_TOKEN: "tok" }, first);
    expect(calls.filter((c) => c.includes("atomaton-merge-queue.yml") && c.includes("base=main"))).toHaveLength(1);
    expect(commented(calls)).toContain('"head":"abc123"');
    expect(merged(calls)).toBe(false);
    expect(labelled(calls)).toBe(false);
  });
});''')
sub(p,'import { FAKE_GH_IMPL }','import { queueRecordBody } from "../../adapters/github/merge-queue-thread.ts";\nimport { FAKE_GH_IMPL }')

p='src/entrypoints/machinery/validate-pull-request.test.ts'
sub(p,'''  test("a person's command on an approved head is still answered by the agent", () => {''','''  test("a queued head that is marked for auto-merge is the queue's, not the auto-merge job's", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: queuedThread,
      extraRules: [...markedRules, { match: ["workflow", "run", "atomaton-merge-queue.yml"], stdout: "" }],
    });
    expect(v.out.auto_merge).toBe("false");
  });

  test("a person's command on an approved head is still answered by the agent", () => {''')

add('tests/contract/merge-queue-job.test.ts','''
// The queue merges the update's pull request with its token, and vouches for the heads it makes (#2320).
test("the queue's job holds the update token and may write the provenance status", () => {
  const whole = workflow as unknown as { permissions: Record<string, string> };
  expect(whole.permissions.statuses).toBe("write");
  expect(JSON.stringify(workflow.jobs.advance)).toContain("secrets.ATOMATON_UPDATE_TOKEN");
});
''')
sub('tests/contract/auto-merge-job.test.ts','const GRANTED_TO = new Set(["atomaton-update.yml"]);','const GRANTED_TO = new Set(["atomaton-update.yml", "atomaton-merge-queue.yml"]);')
sub('tests/contract/auto-merge-job.test.ts','test("only the update workflow grants it"','test("only the update workflow and the merge queue grant it"')
