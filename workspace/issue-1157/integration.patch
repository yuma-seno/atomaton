From 54d27059cc0435db1b9eb3620beb5eb98c3aaeaa Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Mon, 7 Dec 2026 18:15:37 +0000
Subject: [PATCH 1/8] Read a rejected pull request's head branch before the
 notice claims it

The rejection notice said "the branch the pull request came from still exists"
without ever reading it, so a close that deleted the branch told a person to
resume work that had nothing left to resume from (#1053).

The notice now reads the pull request's headRefName and then this repository's
refs/heads/<name>, after the judgement says a notice goes out and before the
sentence about the branch is chosen. The sentence has three arms and says what
that read found: the branch is there and the agent can resume from it, it is
gone, or it could not be read -- and the last two offer no resume and claim no
existence.

readRepoBranch is the GitHub-asked half of the branch question, beside the
ls-remote one branch-reads.ts already held: it names its repository instead of
answering about the checkout's origin, and a branch that is not there is an
empty matching-refs answer rather than a 404 to be guessed at.
---
 src/adapters/github/branch-reads.test.ts      |  66 ++++++++-
 src/adapters/github/branch-reads.ts           |  65 +++++++--
 src/domain/work/handoff.ts                    |   5 +-
 .../machinery/notify-pr-rejected.test.ts      | 132 ++++++++++++++++++
 .../machinery/notify-pr-rejected.ts           |  85 ++++++++++-
 5 files changed, 332 insertions(+), 21 deletions(-)
 create mode 100644 src/entrypoints/machinery/notify-pr-rejected.test.ts

diff --git a/src/adapters/github/branch-reads.test.ts b/src/adapters/github/branch-reads.test.ts
index 93a440181..0a8cdb56c 100644
--- a/src/adapters/github/branch-reads.test.ts
+++ b/src/adapters/github/branch-reads.test.ts
@@ -6,8 +6,8 @@ import { join } from "node:path";
 import { hermeticEnv, importable, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";
 
 /**
- * `branch-reads.ts` — the three branch questions, and the difference between "no"
- * and "I could not look".
+ * `branch-reads.ts` — the branch questions, and the difference between "no" and "I
+ * could not look".
  *
  * The cost this file exists for (#346): `branch-placement.ts` read a failed
  * `git ls-remote` as "the parent has no branch yet" and CREATED the parent's branch
@@ -99,15 +99,15 @@ function makeRepoWithUnreachableOrigin(): { root: string; repo: string } {
   return { root, repo };
 }
 
-type OriginBranchRead =
+type BranchRead =
   | { known: true; present: true; sha: string }
   | { known: true; present: false }
   | { known: false; why: string };
 
 /** `readOriginBranch` as the shim printed it, or the error it threw. */
-function originBranch(cwd: string, branch: string): OriginBranchRead {
+function originBranch(cwd: string, branch: string): BranchRead {
   const body = `process.stdout.write(JSON.stringify(reads.readOriginBranch(${JSON.stringify(branch)})));`;
-  return run<OriginBranchRead>(body, cwd).value;
+  return run<BranchRead>(body, cwd).value;
 }
 
 describe("readOriginBranch", () => {
@@ -207,6 +207,62 @@ function createsBranch(ghCalls: string[][]): boolean {
   return ghCalls.some((argv) => argv.some((arg) => arg.includes("git/refs")) && argv.includes("POST"));
 }
 
+describe("readRepoBranch", () => {
+  /** A directory that is not a repository: this reader must not need one. */
+  function nowhere(): string {
+    return mkdtempSync(join(tmpdir(), "atomaton-repo-branch-"));
+  }
+
+  function repoBranch(cwd: string, rules: Rules, branch = "atomaton/issue-12") {
+    const body = `process.stdout.write(JSON.stringify(reads.readRepoBranch("o/r", ${JSON.stringify(branch)})));`;
+    return run<BranchRead>(body, cwd, { rules });
+  }
+
+  test("a branch the repository has is present, with its tip", () => {
+    const cwd = nowhere();
+    try {
+      const { value, ghCalls } = repoBranch(cwd, [
+        { match: ["api", "git/matching-refs/heads/atomaton/issue-12"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "abc123" } }]) },
+      ]);
+      expect(value).toEqual({ known: true, present: true, sha: "abc123" });
+      // Asked of GitHub, by the name the caller meant — no checkout, no `origin`.
+      expect(ghCalls).toEqual([["api", "repos/o/r/git/matching-refs/heads/atomaton/issue-12"]]);
+    } finally {
+      rmSync(cwd, { recursive: true, force: true, maxRetries: 5 });
+    }
+  });
+
+  /**
+   * `matching-refs` takes a prefix, so a sibling branch answers for the name asked
+   * about. Read as "present", a caller would announce a branch that is not there —
+   * which is the shape of the defect this reader exists for (#1053).
+   */
+  test("a longer branch that shares the prefix is not this branch", () => {
+    const cwd = nowhere();
+    try {
+      const { value } = repoBranch(cwd, [
+        { match: ["api", "git/matching-refs/heads/atomaton/issue-12"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-120", object: { sha: "abc123" } }]) },
+      ]);
+      expect(value).toEqual({ known: true, present: false });
+    } finally {
+      rmSync(cwd, { recursive: true, force: true, maxRetries: 5 });
+    }
+  });
+
+  test("a read that failed is unknown, never 'not there'", () => {
+    const cwd = nowhere();
+    try {
+      const { value } = repoBranch(cwd, [
+        { match: ["api", "git/matching-refs/heads/atomaton/issue-12"], stdout: "gh: Resource not accessible by integration (HTTP 403)", code: 1 },
+      ]);
+      expect(value).toMatchObject({ known: false });
+      expect((value as { why: string }).why).toContain("could not read 'atomaton/issue-12' from o/r");
+    } finally {
+      rmSync(cwd, { recursive: true, force: true, maxRetries: 5 });
+    }
+  });
+});
+
 describe("branch-placement.ts creation path", () => {
   /**
    * The defect, reproduced. #12's branch is absent FROM ORIGIN'S ANSWER, so creating
diff --git a/src/adapters/github/branch-reads.ts b/src/adapters/github/branch-reads.ts
index dad951df6..348b4e548 100644
--- a/src/adapters/github/branch-reads.ts
+++ b/src/adapters/github/branch-reads.ts
@@ -3,6 +3,7 @@
  * in one place.
  *
  *   - does `origin` have branch X, and at which commit;
+ *   - does a NAMED repository have branch X (asked of GitHub, not the checkout);
  *   - which branch is this checkout on;
  *   - what is this project's base branch.
  *
@@ -25,10 +26,13 @@
  * refuse a pull request's base, fail the tool, scan nothing — and each says so
  * where it decides, because that is the only place the question can be answered.
  *
- * `gitRun` takes no working directory, so every reader here answers about the
- * checkout the process is in. That is the only tree these callers mean.
+ * `gitRun` takes no working directory, so every reader here about `origin` answers
+ * about the checkout the process is in. That is the only tree those callers mean.
+ * `readRepoBranch` is the one that names its repository instead: it asks GitHub, so
+ * a job that was handed `OWNER/REPO` needs neither a checkout nor a configured
+ * remote to learn whether a branch is there.
  */
-import { gitRun } from "./gh.ts";
+import { ghRead, gitRun } from "./gh.ts";
 import { getBaseBranch } from "../runner/config.ts";
 
 function log(message: string): void {
@@ -71,22 +75,25 @@ export function checkedOutBranch(): string | undefined {
 }
 
 /**
- * Whether `origin` has this branch, and its tip when it does.
+ * Whether a repository has this branch, and its tip when it does.
  *
  * One `ls-remote` per call: the sha is what `create_pr` compares against local HEAD,
  * so the read that answers "is it there" answers "where is it" in the same round
  * trip rather than leaving callers to ask twice and get two answers.
+ *
+ * The shape is `readRepoBranch`'s too — the same three answers about the same
+ * question, one asked of `origin` and one of GitHub.
  */
-export type OriginBranchRead =
-  /** `origin` answered: the branch is there, at `sha`. */
+export type BranchRead =
+  /** The remote answered: the branch is there, at `sha`. */
   | { readonly known: true; readonly present: true; readonly sha: string }
-  /** `origin` answered: it has no such branch. */
+  /** The remote answered: it has no such branch. */
   | { readonly known: true; readonly present: false }
-  /** `origin` could not be read, so whether it has the branch is unknown. */
+  /** The remote could not be read, so whether it has the branch is unknown. */
   | { readonly known: false; readonly why: string };
 
 /** The tip of branch `branch` on `origin`, or that it is not there, or that this is unknown. */
-export function readOriginBranch(branch: string): OriginBranchRead {
+export function readOriginBranch(branch: string): BranchRead {
   const { code, stdout, stderr } = gitRun("ls-remote", "--heads", "origin", `refs/heads/${branch}`);
   if (code !== 0) {
     const why = `could not read '${branch}' from origin: ${stderr || stdout || `git ls-remote exited ${code}`}`;
@@ -104,6 +111,46 @@ export function readOriginBranch(branch: string): OriginBranchRead {
   return { known: true, present: false };
 }
 
+/**
+ * Whether `repo` has branch `branch`, asked of GitHub rather than of a checkout.
+ *
+ * For a caller that was handed the repository by an event (`OWNER/REPO`) and holds no
+ * tree of its own, and for one whose sentence must not depend on where the process
+ * happens to be standing: `readOriginBranch` above answers about this checkout's
+ * `origin`, which is a different question when the point is what a person may be told
+ * about a branch (#1053).
+ *
+ * `matching-refs` rather than the single-ref endpoint: a branch that is not there is
+ * an empty list from a read that succeeded, while `git/ref/heads/<name>` answers 404,
+ * which this layer could only tell from a failed read by parsing GitHub's error text.
+ * The prefix over-collects — `atomaton/issue-1` matches `atomaton/issue-10` — so the
+ * full ref is compared, exactly as `readOriginBranch` does it.
+ */
+export function readRepoBranch(repo: string, branch: string): BranchRead {
+  const path = `repos/${repo}/git/matching-refs/heads/${branch}`;
+  const { code, stdout, stderr } = ghRead("api", path);
+  if (code !== 0) {
+    const why = `could not read '${branch}' from ${repo}: ${stderr || stdout || `gh exited ${code}`}`;
+    log(`WARN ${why}`);
+    return { known: false, why };
+  }
+  let listed: { ref?: unknown; object?: { sha?: unknown } }[];
+  try {
+    listed = JSON.parse(stdout || "[]") as typeof listed;
+  } catch {
+    const why = `the refs of ${repo} were not valid JSON`;
+    log(`WARN ${why}`);
+    return { known: false, why };
+  }
+  const wanted = `refs/heads/${branch}`;
+  for (const entry of listed) {
+    if (entry?.ref === wanted && typeof entry.object?.sha === "string") {
+      return { known: true, present: true, sha: entry.object.sha };
+    }
+  }
+  return { known: true, present: false };
+}
+
 /**
  * The branch `HEAD` points at on `origin`, out of `git ls-remote --symref origin HEAD`.
  *
diff --git a/src/domain/work/handoff.ts b/src/domain/work/handoff.ts
index 948760e9b..ff1e3e08e 100644
--- a/src/domain/work/handoff.ts
+++ b/src/domain/work/handoff.ts
@@ -105,8 +105,9 @@ export type RejectionHandoff =
  *   2. the issue is already closed -> nothing. The person closing the pull
  *      request is saying the issue is finished.
  *   3. an origin agent is tagged -> tell a person, naming that agent: the branch
- *      the pull request came from still exists and is theirs to resume on the
- *      person's word.
+ *      the pull request came from is where that agent would resume, on the person's
+ *      word. Whether it is still there is not this decision's to say — the notice
+ *      reads it before it writes (#1053), and says one of three things about it.
  *   4. no origin agent tagged (a person's own pull request) -> nothing. There is
  *      no agent to name, and a person closing their own pull request needs no
  *      notice about it.
diff --git a/src/entrypoints/machinery/notify-pr-rejected.test.ts b/src/entrypoints/machinery/notify-pr-rejected.test.ts
new file mode 100644
index 000000000..78f7b9772
--- /dev/null
+++ b/src/entrypoints/machinery/notify-pr-rejected.test.ts
@@ -0,0 +1,132 @@
+import { describe, expect, test } from "bun:test";
+import { runWithFakeGh, scriptPath, type FakeGhRule, type RunWithFakeGhResult } from "./testing/harness.ts";
+
+/**
+ * `notify-pr-rejected.ts` — a rejected pull request's notice, and the one sentence in it
+ * that is about the branch (#1053).
+ *
+ * The notice said "the branch the pull request came from still exists" without ever
+ * reading it, so a close that deleted the branch told a person to resume work that had
+ * nothing left to resume from. What these tests pin is the order — read the head branch,
+ * then choose the sentence, then post — and the three sentences that read can produce.
+ * The claim is asserted by what the words do ("still exists" and "comment /agent … to
+ * carry on" are the resume being offered), never by matching the whole body: a notice
+ * that is reworded should fail these only if it starts claiming the wrong thing.
+ */
+describe("notify-pr-rejected.ts", () => {
+  const env = {
+    PR_BODY: "<!-- atomaton:origin-agent=engineer -->",
+    PR_NUMBER: "7",
+    ISSUE_NUMBER: "7",
+    OWNER: "owner",
+    REPO: "repo",
+    CLOSER: "octocat",
+  };
+
+  /** The pull request whose head branch the notice is about. */
+  const headRead: FakeGhRule = {
+    match: ["pr", "view", "7"],
+    stdout: JSON.stringify({ headRefName: "atomaton/issue-7" }),
+  };
+  /** The issue the close is about, still open, so the notice is posted. */
+  const openIssue: FakeGhRule = { match: ["api", "repos/owner/repo/issues/7"], stdout: '{"state":"open"}' };
+  /** `refs/heads/<head>` on this repository: present, absent, or not readable. */
+  const refRead = (answer: { stdout?: string; code?: number }): FakeGhRule => ({
+    match: ["api", "repos/owner/repo/git/matching-refs/heads/atomaton/issue-7"],
+    ...answer,
+  });
+  const stillThere = refRead({ stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-7", object: { sha: "abc123" } }]) });
+  const gone = refRead({ stdout: "[]" });
+  // 403 rather than a 5xx: a transient failure is retried inside `ghRead`, and what is
+  // under test here is the sentence for a read that came back without an answer.
+  const unreadable = refRead({ stdout: "gh: Resource not accessible by integration (HTTP 403)", code: 1 });
+  // Last, because `issue comment` also matches the reads' argv otherwise.
+  const post: FakeGhRule = { match: ["issue", "comment"] };
+
+  function bodyOf(r: RunWithFakeGhResult): string {
+    const call = r.ghCalls.find((argv) => argv.includes("comment")) ?? [];
+    return call[call.indexOf("--body") + 1] ?? "";
+  }
+
+  /**
+   * The order is the fix. A sentence about the branch that was written before the branch
+   * was read is what #1053 was, so the four calls are pinned as a sequence: the issue's
+   * state (does a notice go out at all), the pull request's head, that ref's existence,
+   * and only then the post.
+   */
+  test("reads the head branch before choosing the sentence, and posts after", () => {
+    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
+      env,
+      rules: [openIssue, headRead, stillThere, post],
+    });
+    expect(r.status).toBe(0);
+    expect(r.ghCalls.map((argv) => argv.slice(0, 2).join(" "))).toEqual([
+      "api repos/owner/repo/issues/7",
+      "pr view",
+      "api repos/owner/repo/git/matching-refs/heads/atomaton/issue-7",
+      "issue comment",
+    ]);
+  });
+
+  test("a branch that is there is announced, with the resume it makes possible", () => {
+    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
+      env,
+      rules: [openIssue, headRead, stillThere, post],
+    });
+    expect(r.status).toBe(0);
+    const body = bodyOf(r);
+    expect(body).toContain("`atomaton/issue-7`");
+    expect(body).toContain("still exists");
+    expect(body).toContain("`engineer` can resume from it");
+    expect(body).toContain("comment /engineer on this issue to carry on");
+  });
+
+  test("a branch that is gone is never announced as still there", () => {
+    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
+      env,
+      rules: [openIssue, headRead, gone, post],
+    });
+    expect(r.status).toBe(0);
+    const body = bodyOf(r);
+    expect(body).toContain("is gone");
+    expect(body).not.toContain("still exists");
+    // The resume is the offer this sentence must not make: no advice to carry on from
+    // something that is not there.
+    expect(body).not.toContain("can resume from it");
+    expect(body).not.toContain("to carry on");
+  });
+
+  /**
+   * "Could not look" is not "not there", and it is not "there" either. The notice says
+   * the one thing it knows — that it does not know — and still gives the person the two
+   * things they can do.
+   */
+  test("a branch read that failed is said to have failed, not assumed either way", () => {
+    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
+      env,
+      rules: [openIssue, headRead, unreadable, post],
+    });
+    expect(r.status).toBe(0);
+    const body = bodyOf(r);
+    expect(body).toContain("could not be read");
+    expect(body).not.toContain("still exists");
+    expect(body).not.toContain("to carry on");
+    expect(body).toContain("close this issue if the close settled it");
+    // The reason is the log's, not the thread's.
+    expect(r.stderr).toContain("could not confirm whether its head branch still exists");
+  });
+
+  /** The other way the head branch is unknown: the pull request itself could not be read. */
+  test("a pull request that names no head branch is not announced either", () => {
+    const noHead: FakeGhRule = { match: ["pr", "view", "7"], stdout: "gh: Not Found (HTTP 404)", code: 1 };
+    const r = runWithFakeGh(scriptPath("notify-pr-rejected.ts"), [], {
+      env,
+      rules: [openIssue, noHead, post],
+    });
+    expect(r.status).toBe(0);
+    const body = bodyOf(r);
+    expect(body).toContain("could not be read");
+    expect(body).not.toContain("still exists");
+    expect(body).not.toContain("to carry on");
+  });
+});
diff --git a/src/entrypoints/machinery/notify-pr-rejected.ts b/src/entrypoints/machinery/notify-pr-rejected.ts
index d28ca3dc2..ef070e34f 100644
--- a/src/entrypoints/machinery/notify-pr-rejected.ts
+++ b/src/entrypoints/machinery/notify-pr-rejected.ts
@@ -15,9 +15,21 @@
  * The judgement used to be returned to the origin agent as a re-invocation --
  * the machinery starting a run no call asked for, and one that raced the close
  * itself: the person closing and the agent waking read the same thread in
- * opposite directions. It is a mention now, naming the agent whose branch is
- * still there to resume, and the person decides. The machine closes nothing on
- * this path and starts nothing on it.
+ * opposite directions. It is a mention now, naming the agent who can resume the work,
+ * and the person decides. The machine closes nothing on this path and starts nothing
+ * on it.
+ *
+ * ## The resume it offers is read, not assumed
+ *
+ * The notice used to say "the branch the pull request came from still exists" without
+ * ever reading it (#1053): a close that deleted the branch told the person to resume
+ * from a branch that was gone. A person-ward sentence that asserts the state of the
+ * thread is now derived from a read taken at the moment of the act (#1066), so the
+ * head branch is read here -- the pull request's `headRefName`, then this repository's
+ * `refs/heads/<name>` -- after the judgement says a notice goes out and before the
+ * sentence is chosen. Three answers, three sentences: the branch is there and the agent
+ * can resume from it, it is gone and there is nothing left to resume, or it could not
+ * be read, in which case the notice says so and claims neither.
  *
  * ## Who is told
  *
@@ -69,6 +81,8 @@ import { commentOnDetailed } from "../../adapters/github/comments.ts";
 import { ORIGIN_AGENT_TAG, withLLMContext } from "../../adapters/github/tags.ts";
 import { readTargetState } from "../../adapters/github/target-state.ts";
 import { resolveNotify } from "../../adapters/github/notify.ts";
+import { readRepoBranch } from "../../adapters/github/branch-reads.ts";
+import { readPullRequest } from "../../adapters/github/pull-request.ts";
 import { mentionPrefix } from "../../domain/work/mention.ts";
 import { decideRejectionHandoff } from "../../domain/work/handoff.ts";
 import { defineScript } from "./lib/script-ref.ts";
@@ -77,6 +91,61 @@ import { agentResolver } from "../../adapters/runner/agent-definitions.ts";
 
 export const ref = defineScript(import.meta.url);
 
+/**
+ * What was found about the branch the rejected pull request came from, read at the
+ * moment the notice is written.
+ *
+ * Three answers rather than a boolean, because the notice has one sentence per answer
+ * and the third -- nobody could look -- is not the second: "gone" is a fact a person
+ * can act on, "could not be read" is a fact about the machinery, and a notice that
+ * spelled either as the other would be the defect this fixes (#1053).
+ */
+type BranchStanding =
+  | { readonly kind: "present"; readonly branch: string }
+  | { readonly kind: "gone"; readonly branch: string }
+  | { readonly kind: "unread"; readonly why: string };
+
+/** The head branch of pull request `prNumber` in `repo`, and whether it is still there. */
+function readBranchStanding(repo: string, prNumber: number): BranchStanding {
+  const pr = readPullRequest<{ headRefName?: unknown }>(repo, prNumber, "headRefName");
+  if (!pr.known) return { kind: "unread", why: pr.why };
+  const branch = typeof pr.value.headRefName === "string" ? pr.value.headRefName.trim() : "";
+  if (branch === "") return { kind: "unread", why: `pull request #${prNumber} named no head branch` };
+  const read = readRepoBranch(repo, branch);
+  if (!read.known) return { kind: "unread", why: read.why };
+  return read.present ? { kind: "present", branch } : { kind: "gone", branch };
+}
+
+/**
+ * The sentence in the notice that is about the branch, said as the read found it.
+ *
+ * Only the `present` arm offers a resume, and only that arm may use the word "exists":
+ * the other two are the cases where the sentence used to lie. The branch name is
+ * carried through both arms that know it, so a person can go and look at what the read
+ * looked at.
+ */
+function branchSentence(standing: BranchStanding, agent: string): string {
+  switch (standing.kind) {
+    case "present":
+      return (
+        `The branch the pull request came from (\`${standing.branch}\`) still exists and \`${agent}\` ` +
+        `can resume from it: comment /${agent} on this issue to carry on, or close this issue if the close settled it.`
+      );
+    case "gone":
+      return (
+        `The branch the pull request came from (\`${standing.branch}\`) is gone, so there is nothing of ` +
+        `this pull request left to resume: comment /${agent} on this issue if the work is still wanted, ` +
+        "or close this issue if the close settled it."
+      );
+    case "unread":
+      return (
+        "The branch the pull request came from could not be read, so this notice says nothing about " +
+        `whether \`${agent}\` can resume from it: comment /${agent} on this issue if the work ` +
+        "is still wanted, or close this issue if the close settled it."
+      );
+  }
+}
+
 function main(): void {
   const body = process.env.PR_BODY ?? "";
   const prNumber = (process.env.PR_NUMBER ?? "").trim();
@@ -114,13 +183,19 @@ function main(): void {
       // for. An event without a usable login falls back to the same resolution
       // every other notice takes.
       const notify = closer !== "" ? closer : resolveNotify(repo, handoff.parentIssue);
+      // Read here, after the judgement says a notice goes out and before the sentence
+      // that is about the branch is chosen: the notice speaks for the thread as it
+      // stands now, not as the event's snapshot had it (#1053).
+      const standing = readBranchStanding(repo, Number(prNumber));
+      if (standing.kind === "unread") {
+        say(`PR #${prNumber}: could not confirm whether its head branch still exists (${standing.why}).`);
+      }
       const notice = withLLMContext(
         "include",
         `${mentionPrefix(notify)}Atomaton: pull request #${prNumber} for this issue was closed without merging, ` +
         "and nobody has decided whether that settles what this issue asked for. The machine closes nothing " +
         "and starts nothing here. " +
-        `The branch the pull request came from still exists and \`${addresseeName(handoff.agent)}\` can resume from it: ` +
-        `comment /${addresseeName(handoff.agent)} on this issue to carry on, or close this issue if the close settled it.`,
+        branchSentence(standing, addresseeName(handoff.agent)),
       );
       const posted = commentOnDetailed(repo, handoff.parentIssue, notice);
       if (!posted.ok) {

From 6698caa44df1570c91925394794f68eadea3b8ee Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Mon, 7 Dec 2026 18:16:26 +0000
Subject: [PATCH 2/8] resume-subtree: a thread nobody read is not a thread that
 says nothing
MIME-Version: 1.0
Content-Type: text/plain; charset=UTF-8
Content-Transfer-Encoding: 8bit

`lastEnding` answered one `undefined` for two different things: a thread that was
read and has no ending on it, and a thread that could not be read at all. The
subtree resume folded the second into the first, so a node a stop held was
reported as not interrupted on the strength of a read that never happened, and
left stopped with nothing said (#1047).

The read now answers a union — `readable: true` with the ending, or
`readable: false` with what went wrong — and the caller warns per unread node and
says in its closing line what could not be read, instead of "nothing was waiting
to be resumed". The domain functions stay pure and unchanged: the distinction
lives in the read's result and in the one caller that acts on it.

The remote directory is not the answer, and the read is not an ending.
---
 src/adapters/github/thread.ts                 |   2 +-
 src/adapters/github/work-tree.test.ts         |  74 ++++++++----
 src/adapters/github/work-tree.ts              |  39 +++++--
 .../machinery/resume-subtree.test.ts          | 109 ++++++++++++++++++
 src/entrypoints/machinery/resume-subtree.ts   |  37 +++++-
 5 files changed, 218 insertions(+), 43 deletions(-)
 create mode 100644 src/entrypoints/machinery/resume-subtree.test.ts

diff --git a/src/adapters/github/thread.ts b/src/adapters/github/thread.ts
index e20dfed4f..5c62a41f7 100644
--- a/src/adapters/github/thread.ts
+++ b/src/adapters/github/thread.ts
@@ -304,7 +304,7 @@ export function keptCommentIds(comments: readonly Comment[]): Set<number> {
  * only the bodies asks `commentBodies`.
  *
  * Throws when the read fails. The failure POLICY is the caller's and stays there —
- * `aggregation.ts` answers `undetermined`, `lastEnding` answers "nothing interrupted",
+ * `aggregation.ts` answers `undetermined`, `lastEnding` answers `readable: false`,
  * validation lets it crash — but a shared reader cannot choose between them.
  */
 export function listComments(repo: string, number: string | number): Comment[] {
diff --git a/src/adapters/github/work-tree.test.ts b/src/adapters/github/work-tree.test.ts
index 431679dda..3eb5368e1 100644
--- a/src/adapters/github/work-tree.test.ts
+++ b/src/adapters/github/work-tree.test.ts
@@ -10,10 +10,9 @@ import { STOP_TAG } from "./tags.ts";
  * `lastEnding`, as the subtree resume asks it of the real adapter with a fake `gh`
  * answering. The fold over the tag is one line; what this pins is the READ: the
  * comments arrive as whole objects from the shared `listComments` (so a body's end is
- * known), the walk is newest first, and the guard's notice quoting a removed comment
- * is stepped over -- the removed text is verbatim, so an `atomaton:ended` tag inside
- * it is the DELETED author's words, and a subtree resume reading it would treat the
- * quoted ending as the node's own.
+ * known), the walk is newest first, the guard's notice quoting a removed comment is
+ * stepped over -- the removed text is verbatim, so an `atomaton:ended` tag inside it is
+ * the DELETED author's words -- and a read that failed is not a thread that said nothing.
  */
 const SRC = join(import.meta.dir, "work-tree.ts");
 
@@ -22,17 +21,27 @@ function asComments(bodies: string[]): { id: number; body: string }[] {
   return bodies.map((body, i) => ({ id: i + 1, body }));
 }
 
+/**
+ * What the read answered, as JSON carries it: `{readable: true, ending?}` or
+ * `{readable: false, problem}`. `ending` is absent past JSON rather than `undefined`,
+ * which is why these assertions say `{readable: true}` and not `ending: undefined`.
+ */
+interface ReadAnswer {
+  readable: boolean;
+  ending?: string;
+  problem?: string;
+}
+
 /** How the last run on #9 ended, through the real adapter with the fake `gh` answering. */
-function lastEnding(bodies: string[]): string | undefined {
+function lastEnding(bodies: string[]): ReadAnswer {
   return lastEndingStdout(JSON.stringify(asComments(bodies)));
 }
 
-/** The same, from raw stdout — the shape `gh` itself writes past one page. */
-function lastEndingStdout(stdout: string): string | undefined {
+/** The same, from raw stdout and an exit code -- the shapes `gh` itself writes. */
+function lastEndingStdout(stdout: string, code = 0): ReadAnswer {
   const script = `
     const { lastEnding } = await import(${JSON.stringify(SRC)});
-    const ended = lastEnding("o/r", 9);
-    process.stdout.write(JSON.stringify(ended ?? null));
+    process.stdout.write(JSON.stringify(lastEnding("o/r", 9)));
   `;
   const proc = Bun.spawnSync({
     cmd: [process.execPath, "-e", script],
@@ -42,7 +51,7 @@ function lastEndingStdout(stdout: string): string | undefined {
       ...process.env,
       ATOMATON_FAKE_GH: FAKE_GH_IMPL,
       FAKE_GH_RESPONSES: JSON.stringify([
-        { match: ["repos/o/r/issues/9/comments"], stdout },
+        { match: ["repos/o/r/issues/9/comments"], stdout, code },
       ]),
       // Nothing here may reach the real CLI; see `fake-gh-env.ts`.
       GH_TOKEN: "fake-gh-must-be-used",
@@ -51,20 +60,28 @@ function lastEndingStdout(stdout: string): string | undefined {
   });
   const out = proc.stdout.toString();
   if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || out}`);
-  const parsed = JSON.parse(out);
-  return parsed === null ? undefined : parsed;
+  return JSON.parse(out) as ReadAnswer;
 }
 
 describe("lastEnding", () => {
   test("returns the most recent ending", () => {
     expect(
       lastEnding(["<!-- atomaton:ended=stopped answers=0 run=0 -->", "<!-- atomaton:ended=waiting answers=0 run=0 -->"]),
-    ).toBe("waiting");
+    ).toEqual({ readable: true, ending: "waiting" });
   });
 
   test("finds nothing when no comment ends a run", () => {
-    expect(lastEnding([])).toBeUndefined();
-    expect(lastEnding(["just a remark"])).toBeUndefined();
+    expect(lastEnding([])).toEqual({ readable: true });
+    expect(lastEnding(["just a remark"])).toEqual({ readable: true });
+  });
+
+  // The two answers that used to be one `undefined` (#1047). A read that failed used to
+  // be "nothing interrupted here", so a node a stop held was left stopped with the log
+  // saying nothing held it. The caller now warns; this is where the distinction exists.
+  test("a thread that could not be read is not a thread with no ending", () => {
+    const answer = lastEndingStdout('{"message":"Not Found"}', 1);
+    expect(answer.readable).toBe(false);
+    expect(answer.problem).toContain("could not read the thread on #9");
   });
 
   // A person quoting the ending format in a fenced sample is writing ABOUT endings,
@@ -77,8 +94,11 @@ describe("lastEnding", () => {
       "<!-- atomaton:ended=waiting answers=0 run=0 -->",
       "```",
     ].join("\n");
-    expect(lastEnding([quoted])).toBeUndefined();
-    expect(lastEnding([quoted, "<!-- atomaton:ended=stopped answers=0 run=0 -->"])).toBe("stopped");
+    expect(lastEnding([quoted])).toEqual({ readable: true });
+    expect(lastEnding([quoted, "<!-- atomaton:ended=stopped answers=0 run=0 -->"])).toEqual({
+      readable: true,
+      ending: "stopped",
+    });
   });
 
   // The notice's own line says the comment it replaced will not be acted on; the
@@ -97,7 +117,10 @@ describe("lastEnding", () => {
       "",
       "</details>",
     ].join("\n");
-    expect(lastEnding(["<!-- atomaton:ended=stopped answers=0 run=0 -->", notice])).toBe("stopped");
+    expect(lastEnding(["<!-- atomaton:ended=stopped answers=0 run=0 -->", notice])).toEqual({
+      readable: true,
+      ending: "stopped",
+    });
   });
 
   // With `--paginate`, `gh` writes one response body per page back to back: past one
@@ -109,15 +132,16 @@ describe("lastEnding", () => {
   test("a thread past one page still names its ending", () => {
     const firstPage = JSON.stringify(asComments(["just a remark", "<!-- atomaton:ended=stopped answers=0 run=0 -->"]));
     const secondPage = JSON.stringify(asComments(["<!-- atomaton:ended=waiting answers=0 run=0 -->"]));
-    expect(lastEndingStdout(firstPage + secondPage)).toBe("waiting");
+    expect(lastEndingStdout(firstPage + secondPage)).toEqual({ readable: true, ending: "waiting" });
   });
 
-  test("a response with no JSON in it finds no ending", () => {
-    // Not an error, and not the tag: the old line-split read answered the same
-    // way for a body that carried no tag. Garbage is not a state a caller should
-    // guess at, and `undefined` -- "nothing says" -- is the answer that starts no
-    // work it was not asked for.
-    expect(lastEndingStdout("not json at all")).toBeUndefined();
+  test("a response with no JSON in it is a thread with no comments", () => {
+    // Exit 0 with something that is not JSON: `listComments` finds no page in it and
+    // answers "no comments", so this function was handed an empty thread and has nothing
+    // to say. That fold is the READER's -- the reader cannot tell an empty listing from
+    // one it could not parse -- and it is the one place this distinction does not reach.
+    // A read that FAILS is the case above.
+    expect(lastEndingStdout("not json at all")).toEqual({ readable: true });
   });
 });
 
diff --git a/src/adapters/github/work-tree.ts b/src/adapters/github/work-tree.ts
index e835a8e5e..9c768f146 100644
--- a/src/adapters/github/work-tree.ts
+++ b/src/adapters/github/work-tree.ts
@@ -303,12 +303,29 @@ export function readWorkTree(repo: string, root: number): { nodes: WorkNode[]; p
   return { nodes, problems };
 }
 
+/**
+ * How the last run on `number` ended, or that the thread could not be read at all.
+ *
+ * Three answers, and they used to be two. `undefined` meant both "nothing on this
+ * thread says" — an issue whose runs all predate `ENDED_TAG`, or one that never ran —
+ * and "the read failed". `/resume` folded the second into the first: a node whose thread
+ * could not be read was reported as not interrupted, on the strength of a read that never
+ * happened (#1047). A union rather than an `undefined` with a flag beside it, so a caller
+ * cannot reach the ending without having answered whether there is one to read.
+ */
+export type LastEnding =
+  /** The thread was read: `ending` is the newest verb, or `undefined` when nothing says. */
+  | { readonly readable: true; readonly ending: string | undefined }
+  /** The thread was not read, so nothing follows about how the last run on it ended. */
+  | { readonly readable: false; readonly problem: string };
+
 /**
  * How the last run on `number` ended, from the most recent result comment that says.
  *
- * Read newest first, and `undefined` when nothing says — an issue whose runs all
- * predate `ENDED_TAG`, or one that has never run. `/resume` treats that as "nothing
- * interrupted here", which is the answer that starts no work it was not asked for.
+ * Read newest first, and `ending: undefined` when the thread was read and nothing says.
+ * `/resume` treats that as "nothing interrupted here", which is the answer that starts no
+ * work it was not asked for; a thread that could not be read is not that answer, and
+ * comes back as itself.
  *
  * The bodies are read as one JSON array rather than flattened into lines, because the
  * reader must know where a body ENDS: the notice quoting a removed comment carries
@@ -319,17 +336,15 @@ export function readWorkTree(repo: string, root: number): { nodes: WorkNode[]; p
  * With `--paginate`, `gh` writes one JSON document per page to the same stream, and
  * the splitting of those pages is `thread.ts`'s `listComments` — the one reader of
  * "every comment on this node" (it used to be nine). A thread past 100 comments must
- * still name its ending, and a read that failed answers `undefined` HERE, at the
- * caller: `/resume` reads that as "nothing was interrupted", so a stopped node is
- * left stopped rather than skipped silently. That policy is this function's, the I/O
- * is the reader's.
+ * still name its ending. The reader throws on a failed read and this function answers
+ * it as itself: that policy is this function's, the I/O is the reader's.
  */
-export function lastEnding(repo: string, number: number): string | undefined {
+export function lastEnding(repo: string, number: number): LastEnding {
   let bodies: string[];
   try {
     bodies = commentBodies(repo, number);
-  } catch {
-    return undefined;
+  } catch (e) {
+    return { readable: false, problem: `could not read the thread on #${number}: ${(e as Error).message}` };
   }
   for (let i = bodies.length - 1; i >= 0; i -= 1) {
     const body = bodies[i] ?? "";
@@ -337,9 +352,9 @@ export function lastEnding(repo: string, number: number): string | undefined {
     // `readProse`: a person quoting `atomaton:ended` in a fenced sample is writing
     // about endings, not ending anything (#304).
     const ended = ENDED_TAG.readProse(body);
-    if (ended) return ended.verb;
+    if (ended) return { readable: true, ending: ended.verb };
   }
-  return undefined;
+  return { readable: true, ending: undefined };
 }
 
 /**
diff --git a/src/entrypoints/machinery/resume-subtree.test.ts b/src/entrypoints/machinery/resume-subtree.test.ts
new file mode 100644
index 000000000..800a62854
--- /dev/null
+++ b/src/entrypoints/machinery/resume-subtree.test.ts
@@ -0,0 +1,109 @@
+/**
+ * resume-subtree.test.ts — what a `!resume` over a subtree does with a node whose thread
+ * it could not read (#1047).
+ *
+ * The third condition for a resume is how the node's last run ended, and it is read one
+ * candidate at a time. That read can fail, and it used to answer `undefined` for both a
+ * failure and a thread with no ending on it, so the caller dropped the node as "nothing
+ * interrupted here": a stop held a run and the resume walked past it without a word.
+ *
+ * The cases below are the two answers side by side, on one fixture:
+ *
+ *   - the read FAILS — the node is not resumed, a `::warning::` names it, and the closing
+ *     line says what could not be read rather than claiming nothing was waiting;
+ *   - the read SUCCEEDS and says something other than `stopped` — nothing is resumed and
+ *     nothing is warned about, which is the behaviour a resume always had.
+ *
+ * Neither case reaches a dispatch, which is why neither needs the dispatch fixture: a
+ * node that is not resumable is decided before the first runner is called.
+ */
+import { describe, expect, test } from "bun:test";
+import { runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
+
+/**
+ * The tree: #5, with one open child #6 that nothing is running on, so #6 is the one
+ * candidate whose ending is asked for.
+ *
+ * `#6` is idle on its first thread read — that is `readWorkTree` asking whether a run is
+ * in flight, and `[]` is no turn event at all — and the SECOND read of the same endpoint
+ * is `lastEnding`, which each case answers its own way. One rule per attempt, because
+ * the two reads are the same call.
+ */
+function fixture(ending: Omit<FakeGhRule, "match">): FakeGhRule[] {
+  return [
+    { match: ["api", "issues/5/comments"], stdout: "[]" },
+    { match: ["api", "repos/o/r/issues/5"], stdout: '{"state":"open","body":"","labels":[]}' },
+    { match: ["pr", "list", "parent-issue="], stdout: "[]" },
+    {
+      match: ["graphql", "number=5"],
+      stdout: JSON.stringify({
+        data: {
+          repository: {
+            issueOrPullRequest: {
+              __typename: "Issue",
+              parent: null,
+              subIssues: { nodes: [{ number: 6, title: "#6", state: "OPEN", labels: { nodes: [] } }] },
+              closedByPullRequestsReferences: { nodes: [] },
+              timelineItems: { nodes: [] },
+            },
+          },
+        },
+      }),
+    },
+    {
+      match: ["graphql", "number=6"],
+      stdout: JSON.stringify({
+        data: {
+          repository: {
+            issueOrPullRequest: {
+              __typename: "Issue",
+              parent: null,
+              subIssues: { nodes: [] },
+              closedByPullRequestsReferences: { nodes: [] },
+              timelineItems: { nodes: [] },
+            },
+          },
+        },
+      }),
+    },
+    { match: ["api", "issues/6/comments"], attempt: 1, stdout: "[]" },
+    { match: ["api", "issues/6/comments"], attempt: 2, ...ending },
+  ];
+}
+
+/** A thread that was read and says the last run on it ended somewhere other than a stop. */
+const ENDED_WAITING: Omit<FakeGhRule, "match"> = {
+  stdout: JSON.stringify([{ id: 9, body: "<!-- atomaton:ended=waiting answers=0 run=0 -->" }]),
+};
+
+/** A thread that could not be read: `gh` exited non-zero, so nothing says anything. */
+const UNREADABLE: Omit<FakeGhRule, "match"> = { code: 1, stdout: '{"message":"Not Found"}' };
+
+describe("resume-subtree.ts", () => {
+  test("a node whose thread could not be read is warned about, not called unstopped", () => {
+    const r = runWithFakeGh(scriptPath("resume-subtree.ts"), ["--number", "5"], {
+      env: { GITHUB_REPOSITORY: "o/r" },
+      rules: fixture(UNREADABLE),
+    });
+
+    // The failure is visible as itself, and names the node it left alone.
+    expect(r.stderr).toContain("::warning::could not read the thread on #6");
+    expect(r.stderr).toContain("whether a stop held #6 is unknown, so it was not resumed");
+    // And the closing line does not answer "nothing was waiting" for a node nobody read.
+    expect(r.stderr).toContain("Nothing under #5 was seen waiting to be resumed");
+    expect(r.stderr).toContain("how the last run on #6 ended could not be read");
+    // Left alone, not resumed.
+    expect(r.ghCalls.some((argv) => argv.includes("workflow"))).toBe(false);
+  });
+
+  test("a node whose last run ended otherwise is not resumed, and nothing is warned about", () => {
+    const r = runWithFakeGh(scriptPath("resume-subtree.ts"), ["--number", "5"], {
+      env: { GITHUB_REPOSITORY: "o/r" },
+      rules: fixture(ENDED_WAITING),
+    });
+
+    expect(r.stderr).toContain("Nothing under #5 was waiting to be resumed.");
+    expect(r.stderr).not.toContain("::warning::");
+    expect(r.ghCalls.some((argv) => argv.includes("workflow"))).toBe(false);
+  });
+});
diff --git a/src/entrypoints/machinery/resume-subtree.ts b/src/entrypoints/machinery/resume-subtree.ts
index de7919288..0ad1c24c2 100644
--- a/src/entrypoints/machinery/resume-subtree.ts
+++ b/src/entrypoints/machinery/resume-subtree.ts
@@ -26,11 +26,21 @@
  * The run the person asked for is already going, and failing this step would report
  * that none of it happened.
  *
+ * ## A thread nobody read is not a thread that says nothing
+ *
+ * The third condition — how the last run ended — is read one candidate at a time, and
+ * that read can fail. "It did not end on a stop" and "its thread could not be read" are
+ * different answers, and folding them would report a node as not held on the strength of
+ * a read that never happened (#1047). So a failed read is a warning like the others: the
+ * node is left alone, and the closing line says what could not be read instead of
+ * claiming there was nothing there. `readWorkTree`'s `problems` follow the same rule one
+ * level up.
+ *
  * Usage:
  *   resume-subtree.ts --number N [--notify LOGIN]
  */
 import { parseArgs } from "node:util";
-import { descendants, nodesToResume, resumeCandidates, subtree } from "../../domain/work/work-tree.ts";
+import { descendants, listNodes, nodesToResume, resumeCandidates, subtree, type WorkNode } from "../../domain/work/work-tree.ts";
 import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
 import { lastEnding, readWorkTree } from "../../adapters/github/work-tree.ts";
 import { mostRecentAgentOn } from "./resolve-resume-agent.ts";
@@ -67,13 +77,27 @@ function main(): void {
   // resumed on structure alone. Asking every node in a large tree how its last run
   // ended would be a request per node for an answer most of them cannot use.
   const candidates = resumeCandidates(descendants(subtree(nodes, root), root));
-  const stoppedLast = new Set(
-    candidates.filter((node) => lastEnding(repo, node.number) === "stopped").map((node) => node.number),
-  );
+  const stoppedLast = new Set<number>();
+  // A candidate whose thread could not be read is neither resumed nor ruled out: it is
+  // named, here and in the closing line, rather than dropped quietly (#1047).
+  const unread: WorkNode[] = [];
+  for (const node of candidates) {
+    const ending = lastEnding(repo, node.number);
+    if (!ending.readable) {
+      console.error(`::warning::${ending.problem}; whether a stop held #${node.number} is unknown, so it was not resumed.`);
+      unread.push(node);
+    } else if (ending.ending === "stopped") {
+      stoppedLast.add(node.number);
+    }
+  }
   const resumable = nodesToResume(candidates, stoppedLast);
 
   if (resumable.length === 0) {
-    console.error(`Nothing under #${root} was waiting to be resumed.`);
+    console.error(
+      unread.length === 0
+        ? `Nothing under #${root} was waiting to be resumed.`
+        : `Nothing under #${root} was seen waiting to be resumed; how the last run on ${listNodes(unread)} ended could not be read.`,
+    );
     return;
   }
 
@@ -101,6 +125,9 @@ function main(): void {
       ? `Resumed under #${root}: ${started.map((n) => `#${n}`).join(", ")}`
       : `Nothing under #${root} could be resumed.`,
   );
+  if (unread.length > 0) {
+    console.error(`How the last run on ${listNodes(unread)} ended could not be read; what a stop held there is unknown.`);
+  }
 }
 
 if (import.meta.main) main();

From c6a7607f0095c59154db8022d49b6afcd1ce0c41 Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Mon, 7 Dec 2026 18:20:47 +0000
Subject: [PATCH 3/8] Read the guard replies from the thread as it stands when
 they are posted (#1050, #1054)

The in-progress guard judged the thread once, deleted the comment, and then wrote a
present-tense sentence about who holds the turn from that first read. The DELETE is real
time: a run that finishes inside it hands the turn back, and the notice went on saying
"a run has claimed the turn and has not handed it back yet". The turn is now read again
between the DELETE and the post, and the notice is built from that read, with the
comment's arrival stated as the past fact it is. A read that fails is carried and said,
never folded into either answer.

The closed-target reply said "#N is closed" of anything that was not open, which is only
loosely true of a MERGED pull request, and its advice promised a run ("comment `/x` to
run it") that this path does not start. It now names the ending the read found and the
step a person can take, and an unreadable state says nothing was started rather than
predicting that the next read will answer.
---
 src/domain/work/closed-target.ts              |  30 +-
 .../machinery/guard-command-on-closed.test.ts |  40 +++
 .../guard-comment-during-run.test.ts          | 154 +++++++++
 .../machinery/guard-comment-during-run.ts     | 311 ++++++++++++------
 4 files changed, 433 insertions(+), 102 deletions(-)

diff --git a/src/domain/work/closed-target.ts b/src/domain/work/closed-target.ts
index 6a1d7cafb..2eb493af8 100644
--- a/src/domain/work/closed-target.ts
+++ b/src/domain/work/closed-target.ts
@@ -118,6 +118,11 @@ export function stopOnPullRequestCloseNotice(number: number, merged: boolean): s
  * A merged pull request is the case worth spelling out: GitHub offers no way to reopen
  * one, so "reopen it" is advice that cannot be followed, and a notice that gave it
  * would read as the machinery not knowing what it was looking at.
+ *
+ * The advice names the step, not the outcome (#1054). "Reopen #N and comment `/x` to run
+ * it" promised a run this path does not start: the command is read by the parse step once
+ * the node is open, and can be refused there for reasons of its own — a second command in
+ * the same comment, a person whose commands are never read at all.
  */
 export function recoveryAdvice(state: TargetState, number: number, command: string): string {
   if (state.known && !canBeReopened(state)) {
@@ -126,7 +131,7 @@ export function recoveryAdvice(state: TargetState, number: number, command: stri
       `Open an issue for the follow-up instead.`
     );
   }
-  return `Reopen #${number} and comment \`${command}\` to run it.`;
+  return `Reopen #${number}, then comment \`${command}\` on it.`;
 }
 
 /**
@@ -214,6 +219,21 @@ export function closedTheTreeNotice(closed: readonly number[], stopped: readonly
   return lines.join("\n");
 }
 
+/**
+ * Which ending the target's own read found, in the words that read supports (#1054).
+ *
+ * The notice used to say "#N is closed" of anything that was not open, which is one word
+ * for three different endings: an issue closed finished or abandoned, a pull request
+ * closed without merging, and a pull request that MERGED. The last one is the mistake that
+ * matters — the read says `merged_at` and the reply said only "closed", beside advice that
+ * then called it merged. Every sentence here is about what was read.
+ */
+function closedEnding(state: Extract<TargetState, { known: true }>, number: number): string {
+  if (isMerged(state)) return `#${number} was merged`;
+  if (state.kind === "pr") return `#${number} was closed without being merged`;
+  return `#${number} is closed`;
+}
+
 /**
  * The reply to a slash command on a closed issue or pull request.
  *
@@ -221,6 +241,10 @@ export function closedTheTreeNotice(closed: readonly number[], stopped: readonly
  * guard deletes because the comment it caught would otherwise race a running agent and
  * end up in its context. Nothing is running here and nothing is racing, so removing
  * somebody's words would cost something and buy nothing.
+ *
+ * Only what the caller's read found is said, and nothing is promised about a later act
+ * (#1054): an unreadable state is named as unreadable rather than folded into "closed",
+ * and the advice that follows names the step rather than the run it would start.
  */
 export function commandOnClosedNotice(
   commenter: string,
@@ -230,12 +254,12 @@ export function commandOnClosedNotice(
 ): string {
   const what = !state.known
     ? `Atomaton: \`${command}\` was not run, because the state of #${number} could not be read (${state.why}), and a command is not started on a target that might be closed.`
-    : `Atomaton: \`${command}\` was not run, because #${number} is closed.`;
+    : `Atomaton: \`${command}\` was not run, because ${closedEnding(state, number)}.`;
   return [
     `${mentionList(commenter ? [commenter] : [])}${what}`,
     "",
     !state.known
-      ? "Comment again once it can be read."
+      ? "Nothing was started, and this cannot say whether it is open. Comment again if it is."
       : recoveryAdvice(state, number, command),
   ].join("\n");
 }
diff --git a/src/entrypoints/machinery/guard-command-on-closed.test.ts b/src/entrypoints/machinery/guard-command-on-closed.test.ts
index f8b81892a..5397a784a 100644
--- a/src/entrypoints/machinery/guard-command-on-closed.test.ts
+++ b/src/entrypoints/machinery/guard-command-on-closed.test.ts
@@ -56,6 +56,31 @@ describe("guard-command-on-closed.ts", () => {
     expect(comment).not.toContain("Reopen");
   });
 
+  /**
+   * The read found `merged_at`; the reply used to report that as "closed", one word for
+   * an issue closed finished, a pull request closed unmerged and a pull request that
+   * landed (#1054). What the read established is what the refusal says.
+   */
+  test("a merged pull request is called merged, not merely closed", () => {
+    const r = run({ stdout: JSON.stringify({ state: "closed", pull_request: { merged_at: "2026-09-19T10:15:06Z" } }) });
+    const comment = r.ghCalls.find((c) => c.includes("comment"))?.join(" ") ?? "";
+    expect(comment).toContain("was merged");
+    expect(comment).not.toContain("is closed");
+  });
+
+  /**
+   * The reply names the step a person can take, not the run that step would start
+   * (#1054). "comment `/engineer` to run it" promised a run this path does not start and
+   * cannot vouch for — the reopened node's command still has to be read, and is still
+   * refusable there.
+   */
+  test("a closed issue is told how to get back, without promising the run", () => {
+    const r = run({ stdout: JSON.stringify({ state: "closed" }) });
+    const comment = r.ghCalls.find((c) => c.includes("comment"))?.join(" ") ?? "";
+    expect(comment).toContain("Reopen #803");
+    expect(comment).not.toContain("to run it");
+  });
+
   /**
    * The permissive answer is the one that starts an agent on something somebody
    * closed, so an unreadable state does not get it.
@@ -67,6 +92,21 @@ describe("guard-command-on-closed.ts", () => {
     expect(comment).toContain("could not be read");
   });
 
+  /**
+   * A failed read says it failed and stops there (#1054): not "this is closed", which
+   * nobody found out, and not "comment again once it can be read", which promises the
+   * next read will answer.
+   */
+  test("an unreadable state says nothing was started and predicts nothing", () => {
+    const r = run({ code: 1, stdout: "gh: not found" });
+    const comment = r.ghCalls.find((c) => c.includes("comment"))?.join(" ") ?? "";
+    expect(comment).toContain("Nothing was started");
+    expect(comment).toContain("this cannot say whether it is open");
+    expect(comment).not.toContain("is closed");
+    expect(comment).not.toContain("once it can be read");
+    expect(comment).not.toContain("to run it");
+  });
+
   /**
    * The notice is addressed to a person, and a run can still be going on a closed
    * issue -- an agent can close its own. Untagged, that agent reads somebody else's
diff --git a/src/entrypoints/machinery/guard-comment-during-run.test.ts b/src/entrypoints/machinery/guard-comment-during-run.test.ts
index 8d724dfe6..b94009e71 100644
--- a/src/entrypoints/machinery/guard-comment-during-run.test.ts
+++ b/src/entrypoints/machinery/guard-comment-during-run.test.ts
@@ -1291,4 +1291,158 @@ describe("guard-comment-during-run.ts", () => {
       rmSync(configDir, { recursive: true, force: true });
     }
   });
+
+  // ## The turn the notice speaks of is the one it was posted into (#1050)
+  //
+  // The sentence a person reads about their own comment is in the present tense, and the
+  // DELETE sits between the read that removed the comment and the write that explains
+  // why. A run that finishes in that window hands the turn back, and the notice used to
+  // go on saying "a run has claimed the turn and has not handed it back yet" — false in
+  // the one sentence its reader came for.
+  //
+  // The two reads are told apart by `attempt`: the same comments endpoint answers twice,
+  // with a claim the first time and with that claim answered the second. What the notice
+  // says is then evidence of which answer it was built from, and the call log says the
+  // DELETE fell between them.
+  describe("the turn is read again immediately before the notice (#1050)", () => {
+    /** A thread whose newest turn event is an ending: the claim is answered, ball with a person. */
+    const HANDED_BACK = [
+      ["<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:took=55 run=7 -->\nAtomaton: claimed this turn.", false],
+      ["<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:ended=done answers=55 run=7 -->\nAtomaton: done.", false],
+    ] as const;
+
+    /** The comment the guard removes, on the arrival read but not on the posting one. */
+    const REMOVED = "/engineer\n\nmy careful note";
+
+    const rules = (arrival: readonly (readonly [string, boolean, string?])[], posting: readonly (readonly [string, boolean, string?])[]) => [
+      ...threadAs(arrival).map((rule) => ({ ...rule, attempt: 1 })),
+      ...threadAs(posting).map((rule) => ({ ...rule, attempt: 2 })),
+      readBack(123, REMOVED),
+      { match: ["api", "DELETE"] },
+      // `--body` because the listing read is `.../issues/9/comments` and a rule matching
+      // plain "issue" + "comment" answers that read with an empty comment list: once the
+      // attempt-limited read rules above are spent, the fall-through would be this rule.
+      { match: ["issue", "comment", "--body"] },
+    ];
+
+    /** Where each of the three calls fell, so "read, delete, read, post" is checkable. */
+    const order = (calls: readonly (readonly string[])[]) => ({
+      deletes: calls.findIndex((call) => call.includes("DELETE")),
+      reads: calls.reduce(
+        (last, call, index) => (call.includes("--paginate") && call.some((a) => a.includes("/comments")) ? index : last),
+        -1,
+      ),
+      post: calls.findIndex((call) => call.includes("comment")),
+    });
+
+    test("says the turn came back when the run handed it back during the delete", () => {
+      const configDir = makeConfigDir({});
+      try {
+        const r = runWithFakeGh(
+          scriptPath("guard-comment-during-run.ts"),
+          ["--number", "9", "--comment-id", "123", "--commenter", "octocat"],
+          {
+            cwd: configDir,
+            env: { GITHUB_REPOSITORY: "owner/repo" },
+            rules: rules(
+              [
+                ["/engineer", true],
+                [OPEN_CLAIM, false],
+                [REMOVED, true],
+              ],
+              [
+                ["/engineer", true],
+                [HANDED_BACK[0][0], false],
+                [HANDED_BACK[1][0], false],
+              ],
+            ),
+          },
+        );
+        expect(r.status, r.stderr).toBe(0);
+        const notice = noticeOf(r.ghCalls);
+        // The thread rule did remove it — that decision stands, and the notice says so in
+        // the past tense of the moment it was made.
+        expect(notice).toContain("the turn was held when it arrived");
+        expect(notice).toContain("Nothing holds it now, so comment again.");
+        // The claim read at arrival is not what the person is told.
+        expect(notice).not.toContain("has not handed it back yet");
+      } finally {
+        rmSync(configDir, { recursive: true, force: true });
+      }
+    });
+
+    test("places the second read after the DELETE and before the notice", () => {
+      const configDir = makeConfigDir({});
+      try {
+        const r = runWithFakeGh(
+          scriptPath("guard-comment-during-run.ts"),
+          ["--number", "9", "--comment-id", "123", "--commenter", "octocat"],
+          {
+            cwd: configDir,
+            env: { GITHUB_REPOSITORY: "owner/repo" },
+            rules: rules(
+              [
+                ["/engineer", true],
+                [OPEN_CLAIM, false],
+                [REMOVED, true],
+              ],
+              [
+                ["/engineer", true],
+                [OPEN_CLAIM, false],
+                [REMOVED, false],
+              ],
+            ),
+          },
+        );
+        expect(r.status, r.stderr).toBe(0);
+        const at = order(r.ghCalls);
+        expect(at.deletes, r.ghCalls.map((c) => c.join(" ")).join("\n")).toBeGreaterThan(-1);
+        expect(at.reads).toBeGreaterThan(at.deletes);
+        expect(at.post).toBeGreaterThan(at.reads);
+      } finally {
+        rmSync(configDir, { recursive: true, force: true });
+      }
+    });
+
+    /**
+     * Neither answer is what a read that did not come back found. "Still held" would leave
+     * the author of a deleted comment waiting for nothing; "handed back" would announce a
+     * run ending nobody saw. This guard's rule everywhere else is that an unreadable answer
+     * is not the convenient one, and the notice says which fact it is short of.
+     */
+    test("says the turn could not be read again rather than picking a side", () => {
+      const configDir = makeConfigDir({});
+      try {
+        const r = runWithFakeGh(
+          scriptPath("guard-comment-during-run.ts"),
+          ["--number", "9", "--comment-id", "123", "--commenter", "octocat"],
+          {
+            cwd: configDir,
+            env: { GITHUB_REPOSITORY: "owner/repo" },
+            rules: [
+              ...threadAs([
+                ["/engineer", true],
+                [OPEN_CLAIM, false],
+                [REMOVED, true],
+              ]).map((rule) => ({ ...rule, attempt: 1 })),
+              // The second read fails outright. A non-5xx: nothing here is retried, and the
+              // guard is the thing under test rather than `ghRead`.
+              { match: ["api", "/issues/9/comments"], attempt: 2, code: 1, stdout: "HTTP 403: Resource not accessible by integration" },
+              readBack(123, REMOVED),
+              { match: ["api", "DELETE"] },
+              { match: ["issue", "comment", "--body"] },
+            ],
+          },
+        );
+        expect(r.status, r.stderr).toBe(0);
+        expect(r.ghCalls.some((c) => c.includes("DELETE"))).toBe(true);
+        const notice = noticeOf(r.ghCalls);
+        expect(notice).toContain("could not be read again before this notice was written");
+        expect(notice).not.toContain("has not handed it back yet");
+        expect(notice).not.toContain("Nothing holds it now");
+      } finally {
+        rmSync(configDir, { recursive: true, force: true });
+      }
+    });
+  });
 });
diff --git a/src/entrypoints/machinery/guard-comment-during-run.ts b/src/entrypoints/machinery/guard-comment-during-run.ts
index 236f6f852..c17c42c0a 100644
--- a/src/entrypoints/machinery/guard-comment-during-run.ts
+++ b/src/entrypoints/machinery/guard-comment-during-run.ts
@@ -74,7 +74,7 @@ import { parseArgs } from "node:util";
 import { gh, ghRead } from "../../adapters/github/gh.ts";
 import { commentOn } from "../../adapters/github/comments.ts";
 import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
-import { commentWouldBeRemoved, type ThreadLock } from "../../adapters/github/thread.ts";
+import { commentWouldBeRemoved } from "../../adapters/github/thread.ts";
 import type { ThreadHolder } from "../../domain/work/thread.ts";
 import { askingRunId, lockAbandoned } from "../../adapters/github/node-lock.ts";
 import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
@@ -95,6 +95,179 @@ export interface GuardCommentDuringRunArgs {
 
 export const ref = defineScript<GuardCommentDuringRunArgs>(import.meta.url);
 
+/**
+ * The turn a thread read answers, and whether a run is still behind it.
+ *
+ * Read TWICE on the notice path — once when the comment arrives, once immediately before
+ * the notice is written — because the two answers are different questions asked at
+ * different moments (#1050): `removed` is about the comment's own place in the thread (the
+ * arrival decision), `holder` is the thread's own answer about the turn, with no comment
+ * placed in it (what the notice's present tense says).
+ */
+interface Standing {
+  /** Whether a comment at the judged position would be removed — the arrival decision. */
+  removed: boolean;
+  /** Who holds the turn, from the thread as it stands. */
+  holder: ThreadHolder;
+  /** The `waiting` hold's two waits: a park on the subtree, or a validation's checks. */
+  parked: boolean;
+  awaitingChecks: boolean;
+  /** The claim or park has no live run behind it, so it holds nothing (#462, #986). */
+  abandoned: boolean;
+}
+
+/**
+ * The whole question, asked now: the thread's fold, and whether the run behind it is there.
+ *
+ * ## The third question: is the run that claimed the turn still there? (#462)
+ *
+ * The claim alone says an agent TOOK the turn, and every reader here has treated it as
+ * "an agent is working" until an ending answers the same ask. A run that dies without
+ * reporting leaves the claim standing, and then this guard removes every comment a
+ * person writes — on a node where nothing is running and nothing is coming. The run the
+ * claim names is asked about directly (`actions/runs/{id}`), and a finished one keeps
+ * the comment AND lets the dispatch go: the node has no live turn, so the comment is an
+ * ordinary turn starter rather than an interruption.
+ *
+ * ## The same question with no claim at all (#986)
+ *
+ * The other way a node holds a turn nobody is coming for is a REQUEST — the hand-off's
+ * result comment, a dispatch marker, a person's command — that no run took up, because
+ * the dispatch that would have started one never fired (#984). `lockAbandoned` asks
+ * `#985`'s standing-ask judgement for that shape too, with this run excluded from the
+ * run listing that answers it, so the comment is kept there as well: the person's next
+ * command is the very thing the guard was removing, and it is the only way the node gets
+ * unstuck.
+ *
+ * Deliberately only the ANSWERED `release` counts. A run status that could not be read is
+ * not "finished" — removing a live run's comments is the harm this guard exists to
+ * prevent — and a park whose collection may still be coming, or with work still open
+ * under it, is not released either: the aggregation resumes a live park and reads what
+ * was written during the wait. A request whose run listing could not be answered, or
+ * that is younger than the grace, keeps the current answer too: `unknown` is not `dead`.
+ * `domain/work/stale-lock.ts` is the one judgement, shared with the dispatch hold
+ * (`latestRequestOn`) and the claim path.
+ *
+ * `askingRunId` is passed because this guard is a run of its own on this node, and its own
+ * job would otherwise answer "a run is coming" with the read that is asking (#985).
+ */
+function standingOn(repo: string, number: string | number, commentId: string | number): Standing {
+  const hold = commentWouldBeRemoved(repo, number, commentId);
+  let abandoned = false;
+  // Asked only where a hold exists to release. `lockAbandoned` answers false for a failed
+  // run read, which is the conservative side: `unknown` is not `dead`.
+  if ((hold.removed || hold.holder !== "person") && hold.lock !== undefined) {
+    try {
+      abandoned = lockAbandoned(repo, number, hold.lock, Date.now(), askingRunId());
+    } catch (e) {
+      // `lockAbandoned` answers false for a failed run read; this catches anything
+      // unexpected, and it keeps the comment: the conservative side is the one that does
+      // not delete.
+      console.error(`Could not check whether the run holding #${number} is still going: ${e}`);
+    }
+  }
+  return {
+    removed: hold.removed && !abandoned,
+    holder: hold.holder,
+    parked: hold.parked,
+    awaitingChecks: hold.awaitingChecks,
+    abandoned,
+  };
+}
+
+/** The turn as it reads when the notice is written, or why that read failed. */
+type AtPosting =
+  | { readonly known: true; readonly standing: Standing }
+  | { readonly known: false; readonly why: string };
+
+/** Whether the turn is held now: somebody's, with a run still behind it. */
+function heldNow(now: AtPosting): boolean {
+  return now.known && now.standing.holder !== "person" && !now.standing.abandoned;
+}
+
+/**
+ * The notice's first sentence: why this comment was taken away (or kept), in the present
+ * tense of the read taken as the notice was written.
+ *
+ * Three shapes, each saying what actually happened (#1050):
+ *
+ *   - the turn is held now: the reason is the hold, named as `#965` distinguishes its four
+ *     waits. This is the only shape that speaks of a run in the present tense, and the read
+ *     behind it is the one taken moments ago.
+ *   - the turn is nobody's now: the admission is that it WAS held when the comment arrived,
+ *     and the read says so. A run that finished during the DELETE handed the turn back, and
+ *     a notice still saying "has not handed it back yet" would be false in the one sentence
+ *     the person reads about their own comment.
+ *   - the read failed: said, because neither of the other two is what a failed read found.
+ *     Answering "still held" keeps a deleted comment's owner waiting for nothing; answering
+ *     "handed back" says a run ended that nobody saw end. This guard's standing rule is that
+ *     a read which did not come back is not the convenient answer, and that holds here too.
+ */
+function opening(opts: {
+  mention: string;
+  deleted: boolean;
+  several: boolean;
+  commands: string[];
+  now: AtPosting;
+}): string {
+  const what = opts.deleted
+    ? "Your comment was removed because"
+    : "Your comment could not be removed, and will not be acted on, because";
+  if (opts.several)
+    return (
+      `${opts.mention}${what} it carries more than one command (${opts.commands.join(", ")}). Atomaton acts on one command per ` +
+      "comment: it acts on the first and drops the rest, and which one won is not visible on the page. " +
+      "Comment each command on its own, with what you want done on the lines under it."
+    );
+  if (!opts.now.known)
+    return (
+      `${opts.mention}${what} the turn was held when it arrived. The thread could not be read again before this ` +
+      `notice was written, so nothing here can say whether it is still held (${opts.now.why}).`
+    );
+  if (!heldNow(opts.now))
+    return `${opts.mention}${what} the turn was held when it arrived. Nothing holds it now, so comment again.`;
+  return `${opts.mention}${what} ${holdReason(opts.now.standing)}`;
+}
+
+/**
+ * The hold, in the words the wait it actually is needs (#965).
+ *
+ * A park resumes when the children finish, an agent hands back when its run ends, the
+ * machinery hands back when the run it asked for takes the turn, and a validation hands
+ * back when its checks conclude. One sentence for all of them would tell somebody to wait
+ * for something that is not what they are waiting for.
+ */
+function holdReason(standing: Standing): string {
+  if (standing.parked)
+    return (
+      "this node's agent parked the turn on the agents working under it, and the ball comes back when " +
+      "they finish and the parent resumes. Nothing here reaches anyone before then, so please comment " +
+      "again once the parent has picked the work back up."
+    );
+  if (standing.awaitingChecks)
+    return (
+      "the machinery is holding the turn on this issue/PR for the checks a validation is waiting on, " +
+      "and what happens next is their verdict. Please comment again once the turn is back with a person."
+    );
+  return standing.holder === "machine"
+    ? "the machinery holds the turn on this issue/PR: a run has been asked for here and has not taken " +
+        "it up yet. Please wait until the turn is back with a person, then comment again."
+    : "the ball is with an agent on this issue/PR: a run has claimed the turn and has not handed it back yet. " +
+        "Please wait for that to finish, then comment again.";
+}
+
+/**
+ * The second reason a comment can be taken away — the turn, for a comment refused for its
+ * commands — in the same present tense, from the same read (#965, #1050).
+ */
+function turnLine(now: AtPosting): string {
+  if (!now.known)
+    return "The thread could not be read again before this notice was written, so this cannot say whether a run also holds the turn now.";
+  return heldNow(now)
+    ? "A run also holds the turn on this issue/PR right now, so a comment would not reach anyone until it comes back."
+    : "Nothing holds the turn on this issue/PR now, so a comment posted now would reach someone.";
+}
+
 /**
  * The notice's body, tags first, with the removed comment's text where it was preserved.
  *
@@ -116,24 +289,18 @@ export const ref = defineScript<GuardCommentDuringRunArgs>(import.meta.url);
  *   - Delete failed: no quotation. The comment is still on the page; quoting it here
  *     would be showing it twice.
  *
- * The reason names whose the turn is, because the waits differ (#965): a park resumes
- * when the children finish, an agent hands back when its run ends, the machinery hands
- * back when the run it asked for takes the turn, and a validation hands back when its
- * checks conclude. One sentence for all of them would tell somebody to wait for something
- * that is not what they are waiting for.
+ * `now` is the turn as it reads at THIS moment, not as it read when the comment arrived
+ * (#1050): the notice is written after the DELETE, and the sentence a person reads about
+ * their own comment has to be about the thread as it is when they read it.
  */
 function noticeBody(opts: {
   mention: string;
   /** Why the comment was taken away; when both hold, the commands are the actionable one. */
   several: boolean;
   /** Whether the thread rule would also have removed it, so the notice can say to wait too. */
-  removed: boolean;
-  /** Whether the hold is a PARK — a `waiting` ending, a subtree in flight (#208). */
-  parked: boolean;
-  /** Whether the hold is a validation waiting on its checks (#937, #965). */
-  awaitingChecks: boolean;
-  /** Who holds the turn, for the reason when it is neither (#965). */
-  holder: ThreadHolder;
+  heldAtArrival: boolean;
+  /** Whose turn it is, read as this notice was written (#1050). */
+  now: AtPosting;
   /** The commands the comment carried, as they were written, when `several`. */
   commands: string[];
   deleted: boolean;
@@ -142,36 +309,12 @@ function noticeBody(opts: {
   commentId: string | number;
 }): string {
   const quote = opts.deleted && !opts.couldNotRead && opts.original !== "";
-  const what = opts.deleted
-    ? "Your comment was removed because"
-    : "Your comment could not be removed, and will not be acted on, because";
-  const reason = opts.several
-    ? `it carries more than one command (${opts.commands.join(", ")}). Atomaton acts on one command per ` +
-      "comment: it acts on the first and drops the rest, and which one won is not visible on the page. " +
-      "Comment each command on its own, with what you want done on the lines under it."
-    : opts.parked
-      ? "this node's agent parked the turn on the agents working under it, and the ball comes back when " +
-        "they finish and the parent resumes. Nothing here reaches anyone before then, so please comment " +
-        "again once the parent has picked the work back up."
-      : opts.awaitingChecks
-        ? "the machinery is holding the turn on this issue/PR for the checks a validation is waiting on, " +
-          "and what happens next is their verdict. Please comment again once the turn is back with a person."
-        : opts.holder === "machine"
-          ? "the machinery holds the turn on this issue/PR: a run has been asked for here and has not taken " +
-            "it up yet. Please wait until the turn is back with a person, then comment again."
-          : "the ball is with an agent on this issue/PR: a run has claimed the turn and has not handed it back yet. " +
-            "Please wait for that to finish, then comment again.";
   const lines = [
     LLM_CONTEXT_TAG.write("exclude"),
     ...(quote ? [QUOTES_TAG.write(Number(opts.commentId))] : []),
-    `${opts.mention}${what} ${reason}`,
+    opening({ mention: opts.mention, deleted: opts.deleted, several: opts.several, commands: opts.commands, now: opts.now }),
   ];
-  if (opts.several && opts.removed) {
-    lines.push(
-      "",
-      "A run also holds the turn on this issue/PR right now, so a comment would not reach anyone until it comes back.",
-    );
-  }
+  if (opts.several && opts.heldAtArrival) lines.push("", turnLine(opts.now));
 
   if (quote) {
     lines.push("", ...preservedCommentBlock(opts.original));
@@ -250,14 +393,12 @@ function main(): void {
   // the comment in two needs to know the ball is with an agent as well — otherwise they
   // post the first half, it is refused by this same guard, and they are told the other
   // reason a comment later.
-  let hold: { removed: boolean; parked: boolean; awaitingChecks: boolean; holder: ThreadHolder; lock?: ThreadLock } = {
-    removed: false,
-    parked: false,
-    awaitingChecks: false,
-    holder: "person",
-  };
+  // The arrival read: it decides whether the comment is removed at all, judged at the
+  // comment's own position in the thread (#206). The sentence the person reads about the
+  // turn is a different question and is read again below, after the DELETE.
+  let arrived: Standing | undefined;
   try {
-    hold = commentWouldBeRemoved(repo, values.number, values["comment-id"]);
+    arrived = standingOn(repo, values.number, values["comment-id"]);
   } catch (e) {
     // A failed read is not "the ball is with a person" when this is the only rule in
     // play. This script exists to keep a comment out of a race with a running agent, so
@@ -270,55 +411,13 @@ function main(): void {
     }
     console.error(`Could not read the thread on #${values.number} (${e}); removing the comment for its commands`);
   }
-  // ## The third question: is the run that claimed the turn still there? (#462)
-  //
-  // The claim alone says an agent TOOK the turn, and every reader here has treated it as
-  // "an agent is working" until an ending answers the same ask. A run that dies without
-  // reporting leaves the claim standing, and then this guard removes every comment a
-  // person writes — on a node where nothing is running and nothing is coming. The run the
-  // claim names is asked about directly (`actions/runs/{id}`), and a finished one keeps
-  // the comment AND lets the dispatch go: the node has no live turn, so the comment is an
-  // ordinary turn starter rather than an interruption.
-  //
-  // ## The same question with no claim at all (#986)
-  //
-  // The other way a node holds a turn nobody is coming for is a REQUEST — the hand-off's
-  // result comment, a dispatch marker, a person's command — that no run took up, because
-  // the dispatch that would have started one never fired (#984). `lockAbandoned` asks
-  // `#985`'s standing-ask judgement for that shape too, with this run excluded from the
-  // run listing that answers it, so the comment is kept there as well: the person's next
-  // command is the very thing the guard was removing, and it is the only way the node gets
-  // unstuck.
-  //
-  // Deliberately only the ANSWERED `release` counts. A run status that could not be read is
-  // not "finished" — removing a live run's comments is the harm this guard exists to
-  // prevent — and a park whose collection may still be coming, or with work still open
-  // under it, is not released either: the aggregation resumes a live park and reads what
-  // was written during the wait. A request whose run listing could not be answered, or
-  // that is younger than the grace, keeps the current answer too: `unknown` is not `dead`.
-  // `domain/work/stale-lock.ts` is the one judgement, shared with the dispatch hold
-  // (`latestRequestOn`) and the claim path.
-  let abandoned = false;
-  if (hold.removed && hold.lock !== undefined) {
-    try {
-      // The run this guard is a step of is one of the runs the listing can show, and its
-      // title names this very node — counting it would answer "a run is coming" with the
-      // read that is asking (#985's review finding).
-      abandoned = lockAbandoned(repo, values.number, hold.lock, Date.now(), askingRunId());
-    } catch (e) {
-      // `lockAbandoned` answers false for a failed run read; this catches anything
-      // unexpected, and it keeps the comment: the conservative side is the one that does
-      // not delete.
-      console.error(`Could not check whether the run holding #${values.number} is still going; keeping the comment: ${e}`);
-    }
-  }
-  const removed = hold.removed && !abandoned;
+  const removed = arrived?.removed === true;
   // Said only when the comment is really kept. A comment carrying more than one command is
   // deleted for that reason whatever the lock is doing — a separate refusal, and a line
   // claiming "this comment is kept" beside a deletion would be wrong.
-  if (hold.removed && abandoned && !several) {
+  if (arrived?.abandoned === true && !several) {
     const stale =
-      hold.holder === "machine"
+      arrived.holder === "machine"
         ? "the request standing on the node has no run behind it"
         : "the run that claimed the node's turn has finished with its claim still standing";
     console.error(
@@ -326,10 +425,6 @@ function main(): void {
         "comment is kept; the next dispatch heals the thread on read",
     );
   }
-  // A parked hold reads differently from a running one, and the person who wrote
-  // during a park needs the resume moment named rather than a run they would wait
-  // for in vain (#208).
-  const parked = hold.parked;
 
   if (!removed && !several) {
     writeStepOutput({ blocked: false });
@@ -344,6 +439,26 @@ function main(): void {
     console.error(`Warning: failed to delete comment #${values["comment-id"]} on #${values.number}: ${delErr || delOut}`);
   }
 
+  // ## The turn, read again (#1050)
+  //
+  // Everything above judged the thread as it stood when the comment ARRIVED. The DELETE
+  // between that judgement and this notice is real time, and a run can finish inside it
+  // and hand the turn back — at which point "a run has claimed the turn and has not handed
+  // it back yet" is false in the one sentence the person reads about their own comment. So
+  // the turn is read HERE, between the DELETE and the post, and the notice is built from
+  // this answer.
+  //
+  // A failed read is carried as a failure and said as one. Neither answer is what a read
+  // that did not come back found: "still held" leaves the author of a deleted comment
+  // waiting for nothing, and "handed back" says a run ended that nobody saw end.
+  let now: AtPosting;
+  try {
+    now = { known: true, standing: standingOn(repo, values.number, values["comment-id"]) };
+  } catch (e) {
+    console.error(`Could not read the thread on #${values.number} again before writing the notice: ${e}`);
+    now = { known: false, why: e instanceof Error ? e.message : String(e) };
+  }
+
   // Says which of the two actually happened. Telling someone their comment was
   // removed when it is still on the page — and will not be parsed as a command
   // either, since `blocked=true` suppresses that — leaves them waiting for a run
@@ -360,10 +475,8 @@ function main(): void {
       mention,
       several,
       commands,
-      removed,
-      parked,
-      awaitingChecks: hold.awaitingChecks,
-      holder: hold.holder,
+      heldAtArrival: removed,
+      now,
       deleted,
       couldNotRead,
       original,

From 35a76146f08681be266382743205c112d8f0a69e Mon Sep 17 00:00:00 2001
From: GitHub Actions <action@github.com>
Date: Mon, 7 Dec 2026 18:38:44 +0000
Subject: [PATCH 4/8] Stop and close receipts speak only for runs that are
 there

A `/stop` on a node nothing was working on still said "the run will stop after
its current step ... and it will report here when it has". A close told the
person which nodes it had closed before it closed any of them, and told each
descendant it was closed too before the close reached it (#1044, #1051).

Every one of those sentences was written from what the caller could see when
its walk started: the tree's `running`, which also counts a request no run has
picked up, and a list of nodes the close meant to close. Neither is the answer
the act produced.

Both now come from the act. Whether a run holds the node is the open claim, read
at the write through the canonical standing read, and a thread nobody could read
is a third answer with its own wording rather than being folded into "nothing
was running". A close's receipt is built after the closes, from their own
results, and names a node it could not close as still open instead of leaving it
out of the list.
---
 src/adapters/github/work-tree.test.ts         | 100 +++++++--
 src/adapters/github/work-tree.ts              | 189 ++++++++++++------
 src/domain/work/closed-target.test.ts         |  55 ++++-
 src/domain/work/closed-target.ts              |  50 ++++-
 src/domain/work/work-tree.test.ts             |  28 +++
 src/domain/work/work-tree.ts                  |  48 ++++-
 src/entrypoints/machinery/lib/run-holding.ts  |  35 ++++
 .../machinery/request-stop.test.ts            | 160 ++++++++++++---
 src/entrypoints/machinery/request-stop.ts     |  93 +++++----
 .../machinery/stop-on-close.test.ts           |  92 ++++++++-
 src/entrypoints/machinery/stop-on-close.ts    |  50 +++--
 11 files changed, 706 insertions(+), 194 deletions(-)
 create mode 100644 src/entrypoints/machinery/lib/run-holding.ts

diff --git a/src/adapters/github/work-tree.test.ts b/src/adapters/github/work-tree.test.ts
index 3eb5368e1..502eb3e5c 100644
--- a/src/adapters/github/work-tree.test.ts
+++ b/src/adapters/github/work-tree.test.ts
@@ -4,6 +4,7 @@ import { tmpdir } from "node:os";
 import { join } from "node:path";
 import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";
 import { importable, runWithFakeGh } from "../../entrypoints/machinery/testing/harness.ts";
+import type { RunHolding } from "../../domain/work/work-tree.ts";
 import { STOP_TAG } from "./tags.ts";
 
 /**
@@ -198,14 +199,18 @@ describe("requestStopAcross", () => {
   }
 
   /** `requestStopAcross("o/r", 9, ...)`, in a child process with the fake `gh` answering. */
-  function stop(actor: string, rules: { match: string[]; stdout?: string; code?: number }[]): StopRun {
+  function stop(actor: string, rules: { match: string[]; stdout?: string; code?: number }[], holding: RunHolding = "run"): StopRun {
     const dir = mkdtempSync(join(tmpdir(), "atomaton-stoptree-"));
     try {
       const script = join(dir, "call.ts");
       writeFileSync(
         script,
         `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
-const result = requestStopAcross("o/r", 9, { receipt: ${JSON.stringify(RECEIPT)}, actor: ${JSON.stringify(actor)} });
+const result = requestStopAcross("o/r", 9, {
+  receipt: () => ${JSON.stringify(RECEIPT)},
+  actor: ${JSON.stringify(actor)},
+  runHoldingRoot: () => ${JSON.stringify(holding)},
+});
 process.stdout.write(JSON.stringify(result));
 `,
       );
@@ -255,12 +260,16 @@ process.stdout.write(JSON.stringify(result));
   // The issue's premise is "the run's report says it again". With nothing running there
   // is no such report, and the receipt is the only word the requester gets.
   test("with nothing running, the receipt is kept even for the person who acted", () => {
-    const { result, posts } = stop("octocat", [
-      { match: ["api", "issues/9/comments"], stdout: IDLE },
-      { match: ["api", "issues/9"], stdout: node("octocat") },
-      NO_PRS,
-      subIssues(),
-    ]);
+    const { result, posts } = stop(
+      "octocat",
+      [
+        { match: ["api", "issues/9/comments"], stdout: IDLE },
+        { match: ["api", "issues/9"], stdout: node("octocat") },
+        NO_PRS,
+        subIssues(),
+      ],
+      "idle",
+    );
     expect(result.root).toBe("posted");
     expect(result.suppressed).toEqual([]);
     expect(posts).toEqual([RECEIPT]);
@@ -269,20 +278,25 @@ process.stdout.write(JSON.stringify(result));
   /**
    * The root is idle and two of its descendants run: one for the person who acted, one
    * for somebody else. The root's receipt would only repeat what the first descendant's
-   * report will say, so nothing is worth posting there; each descendant is decided by
-   * its own requester.
+   * report will say, and with no run holding the root there is no tag for a tags-only
+   * comment to carry (#1051) — so nothing is posted there at all; each descendant is
+   * decided by its own requester.
    */
   test("a subtree is decided per node, by that node's own requester", () => {
-    const { result, posts } = stop("octocat", [
-      { match: ["api", "issues/9/comments"], stdout: IDLE },
-      { match: ["api", "issues/9"], stdout: node("octocat") },
-      { match: ["api", "issues/10/comments"], stdout: RUNNING },
-      { match: ["api", "issues/10"], stdout: node("octocat") },
-      { match: ["api", "issues/11/comments"], stdout: RUNNING },
-      { match: ["api", "issues/11"], stdout: node("hubot") },
-      NO_PRS,
-      subIssues(10, 11),
-    ]);
+    const { result, posts } = stop(
+      "octocat",
+      [
+        { match: ["api", "issues/9/comments"], stdout: IDLE },
+        { match: ["api", "issues/9"], stdout: node("octocat") },
+        { match: ["api", "issues/10/comments"], stdout: RUNNING },
+        { match: ["api", "issues/10"], stdout: node("octocat") },
+        { match: ["api", "issues/11/comments"], stdout: RUNNING },
+        { match: ["api", "issues/11"], stdout: node("hubot") },
+        NO_PRS,
+        subIssues(10, 11),
+      ],
+      "idle",
+    );
     expect(result.root).toBe("suppressed");
     expect(result.suppressed).toEqual([9, 10]);
     expect(result.stopped).toEqual([10, 11]);
@@ -294,6 +308,49 @@ process.stdout.write(JSON.stringify(result));
     expect(posts[1]).toContain("reached this work");
   });
 
+  /**
+   * What the receipt is allowed to say, from the two things only the post can know
+   * (#1051): the read taken at the moment of the write, and what the walk did.
+   *
+   * The sentinel receipt is the JSON of its own facts, so this is the adapter's answer
+   * and not a sentence that happened to be worded one way.
+   */
+  test("the receipt is built from the read at the write and the walk's own results", () => {
+    const dir = mkdtempSync(join(tmpdir(), "atomaton-stoptree-"));
+    try {
+      const script = join(dir, "call.ts");
+      writeFileSync(
+        script,
+        `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
+const result = requestStopAcross("o/r", 9, {
+  receipt: (facts) => JSON.stringify(facts),
+  actor: "hubot",
+  runHoldingRoot: () => "unknown",
+});
+process.stdout.write(JSON.stringify(result));
+`,
+      );
+      const r = runWithFakeGh(script, [], {
+        env: { GITHUB_REPOSITORY: "o/r" },
+        rules: [
+          { match: ["api", "issues/9/comments"], stdout: IDLE },
+          { match: ["api", "issues/9"], stdout: node("octocat") },
+          { match: ["api", "issues/10/comments"], stdout: RUNNING },
+          { match: ["api", "issues/10"], stdout: node("hubot") },
+          NO_PRS,
+          subIssues(10),
+          POST,
+        ],
+      });
+      expect(r.status).toBe(0);
+      const call = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "9");
+      const body = call?.[call.indexOf("--body") + 1] ?? "";
+      expect(JSON.parse(body)).toEqual({ holding: "unknown", stopped: [10], closed: [], failed: [] });
+    } finally {
+      rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
+    }
+  });
+
   // #297's shape: a `/stop` that also carried other commands. The deleted comment's text
   // and the list of commands nobody acted on exist only on the receipt, so it is posted
   // however it reads.
@@ -305,9 +362,10 @@ process.stdout.write(JSON.stringify(result));
         script,
         `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
 const result = requestStopAcross("o/r", 9, {
-  receipt: ${JSON.stringify(RECEIPT)},
+  receipt: () => ${JSON.stringify(RECEIPT)},
   actor: "octocat",
   rootReceiptOnlyRepeats: false,
+  runHoldingRoot: () => "run",
 });
 process.stdout.write(JSON.stringify(result));
 `,
diff --git a/src/adapters/github/work-tree.ts b/src/adapters/github/work-tree.ts
index 9c768f146..33924be0a 100644
--- a/src/adapters/github/work-tree.ts
+++ b/src/adapters/github/work-tree.ts
@@ -61,6 +61,8 @@ import {
   stopReachedNotice,
   subtree,
   type NodeState,
+  type RunHolding,
+  type StopFacts,
   type WorkNode,
 } from "../../domain/work/work-tree.ts";
 
@@ -381,8 +383,15 @@ export type ReceiptOutcome =
  * are watching for one.
  */
 export interface SubtreeStopRequest {
-  /** The root's comment, person-facing prose included. */
-  receipt: string;
+  /**
+   * The root's comment, from what is true when it is written.
+   *
+   * A function, because neither half of it can be known earlier: for a close nothing has
+   * been closed yet, and whether a run holds the root is a read taken at the write
+   * (#1051). A caller that built this string from its own earlier reads is how a receipt
+   * came to say a run was being stopped on a node where none was.
+   */
+  receipt: (facts: StopFacts) => string;
   /** The login whose action this is. "" suppresses nothing, and resolves nobody. */
   actor: string;
   /**
@@ -395,11 +404,20 @@ export interface SubtreeStopRequest {
    * notice is one line about the stop reaching them, and its run says the rest.
    */
   rootReceiptOnlyRepeats?: boolean;
+  /**
+   * Whether a run holds the root, asked by this call when the comment is about to be
+   * written.
+   *
+   * Required rather than defaulted to the tree walk's answer: a default would put the
+   * stale read silently back in place for the next caller, and the walk's `running` is
+   * not this question — it also counts a request no run has picked up yet.
+   */
+  runHoldingRoot: () => RunHolding;
 }
 
 /** What a subtree-wide stop did, in the words its caller reports with. */
 export interface SubtreeStop {
-  /** The nodes a stop request was posted on, the root included when it was running. */
+  /** The nodes a stop request was posted on, the root included when a run holds it. */
   stopped: number[];
   /**
    * The nodes whose receipt was left off, because the person who acted is the one the
@@ -420,13 +438,22 @@ export interface SubtreeStop {
   problems: string[];
 }
 
+/** What asking the subtree to stop did, before the root has been told. */
+interface StoppedBelow {
+  stopped: number[];
+  suppressed: number[];
+}
+
 /**
- * Ask every running node under `root` to stop, and post the root's comment.
+ * Ask every running node under `root` to stop, root included, and tell the descendants
+ * where it came from — but do not tell the root yet.
  *
- * Shared by stop and close, which differ in what they do afterwards and in the notice
- * a descendant reads — not in who they tell, or in how they decide whether to.
+ * Shared by stop and close, which differ in what they do afterwards and in the notice a
+ * descendant reads, not in who they tell or in how they decide to. The root's own comment
+ * is `postOnRoot`'s, and it is written last: it says what the stop or close did, which is
+ * not known until afterwards.
  */
-function stopAcross(args: {
+function stopDescendants(args: {
   repo: string;
   root: number;
   /** The subtree, root included. */
@@ -435,12 +462,57 @@ function stopAcross(args: {
   /** What a reached descendant reads: `stopReachedNotice` or `closeReachedNotice`. */
   reached: (root: number) => string;
   problems: string[];
-}): SubtreeStop {
+}): StoppedBelow {
   const { repo, root, all, request, problems } = args;
   const stopped: number[] = [];
   const suppressed: number[] = [];
   const requester = requesterLookup(repo, request.actor);
-  const rootRunning = all.find((node) => node.number === root)?.running === true;
+
+  for (const node of nodesToStop(descendants(all, root))) {
+    const quiet =
+      receiptRepeatsRunReport({
+        actor: request.actor,
+        requester: requester(node.number),
+        aRunReports: true,
+      });
+    const body = quiet
+      ? stopRequestTagsOnly()
+      : withLLMContext("exclude", [STOP_TAG.write("requested"), args.reached(root)].join("\n"));
+    if (commentOn(repo, node.number, body)) {
+      stopped.push(node.number);
+      if (quiet) suppressed.push(node.number);
+    } else {
+      problems.push(`could not post the stop request on #${node.number}`);
+    }
+  }
+
+  return { stopped, suppressed };
+}
+
+/**
+ * Post the root's comment, from what the stop — or the close — has done by now.
+ *
+ * The receipt is built here rather than by the caller because its two facts are this
+ * call's: whether a run holds the root, read immediately before the write (#1051), and
+ * which descendants the work reached. A run to carry a tag is that same read: a stop on
+ * a node nobody is watching requests nothing, and a comment of pure tags would notify
+ * the very person the suppression spares.
+ */
+function postOnRoot(args: {
+  repo: string;
+  root: number;
+  /** The subtree, root included. */
+  all: readonly WorkNode[];
+  request: SubtreeStopRequest;
+  below: StoppedBelow;
+  /** What the close did; both empty for a stop, which closes nothing. */
+  done: { closed: readonly number[]; failed: readonly number[] };
+  problems: string[];
+}): SubtreeStop {
+  const { repo, root, all, request, below, done, problems } = args;
+  const stopped = [...below.stopped];
+  const suppressed = [...below.suppressed];
+  const requester = requesterLookup(repo, request.actor);
 
   // Whether a run the root's receipt speaks for will report to the person the receipt
   // would. Only then is the receipt the second telling of one fact. Asked of the tree
@@ -457,43 +529,28 @@ function stopAcross(args: {
         all.some((node) => node.running && sameLogin(rootRequester, requester(node.number))),
     });
 
-  // The receipt, or the tags alone when the receipt would only repeat the run's report.
-  // With no run on the root there is no tag to carry, and nothing is posted there: a
-  // comment of pure tags would notify the very person the suppression spares, and a
-  // stop on a node nobody is watching requests nothing.
-  const rootBody = rootRepeats ? (rootRunning ? stopRequestTagsOnly() : "") : request.receipt;
-  let rootOutcome: ReceiptOutcome;
-  if (rootBody === "") {
-    suppressed.push(root);
-    rootOutcome = "suppressed";
-  } else if (!commentOn(repo, root, rootBody)) {
+  const holding = request.runHoldingRoot();
+  const asksToStop = holding !== "idle";
+  const body = rootRepeats
+    ? asksToStop
+      ? stopRequestTagsOnly()
+      : ""
+    : request.receipt({ holding, stopped, closed: done.closed, failed: done.failed });
+
+  let outcome: ReceiptOutcome;
+  if (body === "") {
+    suppressed.unshift(root);
+    outcome = "suppressed";
+  } else if (!commentOn(repo, root, body)) {
     problems.push(`could not post the stop request on #${root}`);
-    rootOutcome = "failed";
+    outcome = "failed";
   } else {
-    if (rootRepeats) suppressed.push(root);
-    if (rootRunning) stopped.push(root);
-    rootOutcome = rootRepeats ? "suppressed" : "posted";
-  }
-
-  for (const node of nodesToStop(descendants(all, root))) {
-    const quiet =
-      receiptRepeatsRunReport({
-        actor: request.actor,
-        requester: requester(node.number),
-        aRunReports: true,
-      });
-    const body = quiet
-      ? stopRequestTagsOnly()
-      : withLLMContext("exclude", [STOP_TAG.write("requested"), args.reached(root)].join("\n"));
-    if (commentOn(repo, node.number, body)) {
-      stopped.push(node.number);
-      if (quiet) suppressed.push(node.number);
-    } else {
-      problems.push(`could not post the stop request on #${node.number}`);
-    }
+    if (rootRepeats) suppressed.unshift(root);
+    if (asksToStop) stopped.unshift(root);
+    outcome = rootRepeats ? "suppressed" : "posted";
   }
 
-  return { stopped, suppressed, root: rootOutcome, problems };
+  return { stopped, suppressed, root: outcome, problems };
 }
 
 /**
@@ -501,50 +558,45 @@ function stopAcross(args: {
  * will look.
  *
  * The root's comment is posted whether or not a run holds it: it is the answer to what
- * the person did, and a parent whose chain runs on its children has no run of its own
- * to speak for it — unless the person who acted is the one a run's own report will
- * reach, in which case only the stop tag is posted there.
+ * the person did, and a parent whose chain runs on its children has no run of its own to
+ * speak for it — unless the person who acted is the one a run's own report will reach, in
+ * which case only the stop tag is posted there.
  *
  * Descendants are told where the stop came from. Nobody typed anything on them, and an
  * unexplained stop on an issue somebody is watching reads as a malfunction.
  */
 export function requestStopAcross(repo: string, root: number, request: SubtreeStopRequest): SubtreeStop {
   const { nodes, problems } = readWorkTree(repo, root);
-  return stopAcross({
-    repo,
-    root,
-    all: subtree(nodes, root),
-    request,
-    reached: stopReachedNotice,
-    problems,
-  });
+  const all = subtree(nodes, root);
+  const below = stopDescendants({ repo, root, all, request, reached: stopReachedNotice, problems });
+  return postOnRoot({ repo, root, all, request, below, done: { closed: [], failed: [] }, problems });
 }
 
 /** What a subtree-wide close did. */
 export interface SubtreeClose extends SubtreeStop {
   /** The nodes that were closed, the root excluded — GitHub closed that one already. */
   closed: number[];
+  /** The nodes nobody could close. Named rather than dropped, so the receipt can say so. */
+  failed: number[];
 }
 
 /**
  * Close everything under `root`, having asked every run in it to stop.
  *
  * The root itself is not closed here: this runs on the `issues: closed` event, so it
- * is already closed by the time anything below happens. Stopping comes first, so a run
- * that is about to be closed out from under is told before it is.
+ * is already closed by the time anything below happens at all.
+ *
+ * Two orders matter, and they pull in opposite directions. The stop goes out before the
+ * closes, because a run there has to be told before it is closed out from under. The
+ * root's receipt goes out after them, because it names what the close did and a close
+ * nobody could do is not one to report (#1044).
  */
 export function closeSubtreeUnder(repo: string, root: number, request: SubtreeStopRequest): SubtreeClose {
   const { nodes, problems } = readWorkTree(repo, root);
   const all = subtree(nodes, root);
-  const result = stopAcross({
-    repo,
-    root,
-    all,
-    request,
-    reached: closeReachedNotice,
-    problems,
-  });
+  const below = stopDescendants({ repo, root, all, request, reached: closeReachedNotice, problems });
   const closed: number[] = [];
+  const failed: number[] = [];
 
   for (const node of nodesToClose(descendants(all, root))) {
     // A pull request is closed through its own command; `gh issue close` refuses one.
@@ -552,8 +604,15 @@ export function closeSubtreeUnder(repo: string, root: number, request: SubtreeSt
       ? gh("pr", "close", String(node.number), "--repo", repo)
       : gh("issue", "close", String(node.number), "--repo", repo);
     if (closeIt.code === 0) closed.push(node.number);
-    else result.problems.push(`could not close #${node.number}`);
+    else {
+      failed.push(node.number);
+      problems.push(`could not close #${node.number}`);
+    }
   }
 
-  return { ...result, closed };
+  return {
+    ...postOnRoot({ repo, root, all, request, below, done: { closed, failed }, problems }),
+    closed,
+    failed,
+  };
 }
diff --git a/src/domain/work/closed-target.test.ts b/src/domain/work/closed-target.test.ts
index 241524b20..0793c306c 100644
--- a/src/domain/work/closed-target.test.ts
+++ b/src/domain/work/closed-target.test.ts
@@ -2,6 +2,7 @@ import { describe, expect, test } from "bun:test";
 import {
   canBeReopened,
   classifyDispatchRejection,
+  closedTheTreeNotice,
   commandOnClosedNotice,
   dispatchFailedNotice,
   dispatchRefusedNotice,
@@ -95,7 +96,7 @@ describe("canBeReopened", () => {
  */
 describe("stopOnCloseNotice", () => {
   /** A root that a run was holding when the person closed it: the running case. */
-  const notice = stopOnCloseNotice(803, true);
+  const notice = stopOnCloseNotice(803, "run");
 
   /**
    * Two facts the person cannot get from what they can see: the run did not stop
@@ -140,7 +141,7 @@ describe("stopOnCloseNotice", () => {
    * look for has to be about a run that exists.
    */
   describe("when nothing was running on the root itself", () => {
-    const idle = stopOnCloseNotice(803, false);
+    const idle = stopOnCloseNotice(803, "idle");
 
     test("does not claim an agent was working on it", () => {
       expect(idle).not.toContain("an agent was working on it");
@@ -157,6 +158,56 @@ describe("stopOnCloseNotice", () => {
       expect(idle).not.toContain("report here");
     });
   });
+
+  /**
+   * The third answer (#1051). A thread nobody could read at the moment of the write is
+   * not a node with nothing on it: folding it into the idle receipt is the one direction
+   * that leaves a person believing no run was disturbed, and nothing would ever correct
+   * it. So it says the read failed, and that the stop went out anyway.
+   */
+  describe("when the thread could not be read", () => {
+    const unknown = stopOnCloseNotice(803, "unknown");
+
+    test("says the read failed instead of answering either way", () => {
+      expect(unknown).toContain("could not be read");
+      expect(unknown).not.toContain("an agent was working on it");
+      expect(unknown).not.toContain("Nothing was running on it");
+    });
+
+    test("says the stop went out anyway", () => {
+      expect(unknown).toContain("went out anyway");
+    });
+
+    test("still says the issue stays closed", () => {
+      expect(unknown).toContain("#803 stays closed");
+    });
+  });
+});
+
+/**
+ * The line that says what the close reached (#1044).
+ *
+ * Every list in it is the answer to a close that has already been attempted — the
+ * caller writes this after the closes — so a node nobody could close is named as still
+ * open rather than dropped from it, and a run is only ever named as asked to stop.
+ */
+describe("closedTheTreeNotice", () => {
+  test("names the nodes that were closed, and the runs that were asked to stop", () => {
+    const notice = closedTheTreeNotice([807, 826], [807], []);
+    expect(notice).toContain("#807, #826");
+    expect(notice).toContain("closed too");
+    expect(notice).toContain("Runs were going on #807");
+  });
+
+  test("a node nobody could close is named as still open, not left out", () => {
+    const notice = closedTheTreeNotice([807], [], [826]);
+    expect(notice).toContain("#807");
+    expect(notice).toContain("Could not close #826, so it is still open");
+  });
+
+  test("says nothing at all when the close reached nothing", () => {
+    expect(closedTheTreeNotice([], [], [])).toBe("");
+  });
 });
 
 describe("commandOnClosedNotice", () => {
diff --git a/src/domain/work/closed-target.ts b/src/domain/work/closed-target.ts
index 2eb493af8..aa9a621ba 100644
--- a/src/domain/work/closed-target.ts
+++ b/src/domain/work/closed-target.ts
@@ -17,7 +17,7 @@
  * Pure: callers read the state from GitHub, these decide and write the words.
  */
 import type { NodeType } from "./node-type.ts";
-import type { NodeState } from "./work-tree.ts";
+import type { NodeState, RunHolding } from "./work-tree.ts";
 
 /**
  * A dispatch target's state as far as this is concerned.
@@ -164,17 +164,31 @@ function mentionList(logins: readonly string[]): string {
  * closed the issue has taken theirs, and what they have to do now is wait. The turn
  * comes back to them when the run reports, and that comment mentions them.
  *
- * ## Whether the root itself was working (#449)
+ * ## Whether the root itself was working (#449, #1051)
  *
  * The first sentence used to be unconditional, and that made it a claim about the root
  * that was often false: a parent issue is closed all the time with nothing running on
  * it and work going on under it — and, with the merged-pull-request defect, with nothing
  * running anywhere. A person was told a run was being stopped on the very issue they
- * closed, and then saw no such run report. So `running` decides which receipt this is,
- * and it is read from the same tree the stop itself is aimed by.
+ * closed, and then saw no such run report.
+ *
+ * `holding` is that fact, and it is read at the moment this is written rather than from
+ * the walk that decided what to stop — the walk read the thread seconds earlier, and the
+ * sentence is about now (#1051). Three answers, and the third is not folded into the
+ * others: a thread nobody could read does not make a run absent, so it says so and the
+ * stop goes out anyway.
  */
-export function stopOnCloseNotice(number: number, running: boolean): string {
-  if (!running) {
+export function stopOnCloseNotice(number: number, holding: RunHolding): string {
+  if (holding === "unknown") {
+    return [
+      "Atomaton: this issue was closed. Whether a run was working on it could not be read, so this receipt cannot say whether anything here had to stop.",
+      "",
+      "A stop request went out anyway, in case a run is there.",
+      "",
+      `#${number} stays closed.`,
+    ].join("\n");
+  }
+  if (holding === "idle") {
     return [
       "Atomaton: this issue was closed. Nothing was running on it, so no run here had to be stopped.",
       "",
@@ -198,11 +212,21 @@ export function stopOnCloseNotice(number: number, running: boolean): string {
  * close that quietly reached further than the person looked is the kind they find out
  * about later.
  *
- * `closed` and `stopped` are listed apart because they are different claims. A node
- * was closed; a run on it was asked to stop, which takes a moment longer and is the
- * part that is not done yet when this is posted.
+ * Written after the closes, from what they did (#1044). It used to be built from the
+ * nodes the caller meant to close and posted before any close was attempted, so a close
+ * that GitHub refused was still reported as done.
+ *
+ * `closed`, `stopped` and `failed` are listed apart because they are different claims. A
+ * node was closed; a run on it was asked to stop, which takes a moment longer and is the
+ * part that is not done yet when this is posted; and a node nobody could close is named
+ * as still open rather than left out, because a person reading a list of what closed has
+ * no other sign that one is missing.
  */
-export function closedTheTreeNotice(closed: readonly number[], stopped: readonly number[]): string {
+export function closedTheTreeNotice(
+  closed: readonly number[],
+  stopped: readonly number[],
+  failed: readonly number[],
+): string {
   const lines: string[] = [];
   if (closed.length > 0) {
     lines.push(
@@ -210,6 +234,12 @@ export function closedTheTreeNotice(closed: readonly number[], stopped: readonly
       `The work under it is closed too: ${closed.map((n) => `#${n}`).join(", ")}.`,
     );
   }
+  if (failed.length > 0) {
+    lines.push(
+      "",
+      `Could not close ${failed.map((n) => `#${n}`).join(", ")}, so it is still open.`,
+    );
+  }
   if (stopped.length > 0) {
     lines.push(
       "",
diff --git a/src/domain/work/work-tree.test.ts b/src/domain/work/work-tree.test.ts
index bcfbe8120..59f91822e 100644
--- a/src/domain/work/work-tree.test.ts
+++ b/src/domain/work/work-tree.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, test } from "bun:test";
 import {
+  closeReachedNotice,
   descendants,
   listNodes,
   nodesToClose,
@@ -179,3 +180,30 @@ describe("stopReachedNotice", () => {
     expect(notice).not.toContain("`/resume`");
   });
 });
+
+/**
+ * #1044: this notice is posted on a descendant BEFORE the close reaches it, because the
+ * run working there has to be told before it is closed out from under. So it must not say
+ * the node is closed — the close may be refused, and the root's receipt, written
+ * afterwards, is the one that names what actually closed.
+ */
+describe("closeReachedNotice", () => {
+  const notice = closeReachedNotice(803);
+
+  test("does not say the node is closed already", () => {
+    expect(notice).not.toContain("is closed too");
+    expect(notice).not.toContain("was closed too");
+  });
+
+  test("says where the close came from, and what reached the run here", () => {
+    expect(notice).toContain("#803 was closed");
+    expect(notice).toContain("being closed with it");
+    expect(notice).toContain("asked to stop");
+  });
+
+  /** A close is not undone, so no way back is offered here — the root's receipt explains. */
+  test("offers no way back", () => {
+    expect(notice).not.toContain("!resume");
+    expect(notice).not.toContain("/resume");
+  });
+});
diff --git a/src/domain/work/work-tree.ts b/src/domain/work/work-tree.ts
index a78aa021c..03f258e49 100644
--- a/src/domain/work/work-tree.ts
+++ b/src/domain/work/work-tree.ts
@@ -231,15 +231,61 @@ export function stopReachedNotice(root: number): string {
   ].join("\n");
 }
 
+/**
+ * Whether a run holds a node, read at the moment a comment about it is written (#1051).
+ *
+ * Three answers rather than a boolean, because "nobody could read the thread" is not
+ * "nothing is running": a receipt that folded the failure into the idle answer would
+ * tell a person no run was working on a node while one was, and nothing would ever
+ * contradict it. `unknown` has its own wording wherever this is spoken.
+ *
+ * `run` is the open claim — a run took the turn and has not answered it. Not the tree's
+ * `running`, which also counts a request nobody has picked up yet: a run polls for a
+ * stop from its own start, so a tag older than that reaches it not at all, and "it will
+ * stop and report here" would be a promise nobody can keep.
+ */
+export type RunHolding =
+  /** A run holds the turn: something is watching this node's thread now. */
+  | "run"
+  /** The thread was read, and no run holds the turn. */
+  | "idle"
+  /** The thread could not be read: nobody can say. */
+  | "unknown";
+
+/**
+ * What a stop or a close knows when it writes on the node a person named (#1051).
+ *
+ * An argument rather than something the caller decided earlier, because every field is
+ * the answer to an act that has not happened yet when the receipt is built: whether a
+ * run holds the node *now*, which descendants a stop reached, and which nodes a close
+ * actually closed. A receipt written from what a caller could see at its top says things
+ * the act had not made true (#1044).
+ */
+export interface StopFacts {
+  /** Whether a run holds the root, read when the comment is about to be written. */
+  readonly holding: RunHolding;
+  /** The descendants a stop was posted on, the root excluded. */
+  readonly stopped: readonly number[];
+  /** The descendants that are closed now, the root excluded. Empty for a stop. */
+  readonly closed: readonly number[];
+  /** The descendants a close could not close. A receipt that counted them closed would lie. */
+  readonly failed: readonly number[];
+}
+
 /**
  * What a node reads when a close aimed higher up reaches it.
  *
  * A close is not undone, so this offers no way back — saying "reopen it" would invite
  * somebody to restart one node of a lineage that was ended as a whole.
+ *
+ * The notice is written BEFORE the node is closed, because a run working there has to be
+ * told before it is closed out from under, so it says the close is reaching here and not
+ * that this node is closed (#1044). Which nodes actually closed is on the root's receipt,
+ * written afterwards from the close's own results.
  */
 export function closeReachedNotice(root: number): string {
   return [
-    `Atomaton: #${root} was closed, and this work was under it, so it is closed too.`,
+    `Atomaton: #${root} was closed, and this work was under it, so it is being closed with it.`,
     "",
     "Any run here has been asked to stop.",
   ].join("\n");
diff --git a/src/entrypoints/machinery/lib/run-holding.ts b/src/entrypoints/machinery/lib/run-holding.ts
new file mode 100644
index 000000000..413fedda6
--- /dev/null
+++ b/src/entrypoints/machinery/lib/run-holding.ts
@@ -0,0 +1,35 @@
+/**
+ * run-holding.ts — whether a run holds a node, asked of the canonical read (#1051).
+ *
+ * ## Why not the tree's `running`
+ *
+ * `runInFlight` answers "should a run be expected here", and it counts a request nobody
+ * has picked up yet. A receipt that says "it will stop after its current step and report
+ * here when it has" is speaking about a run that is watching the thread — and a run polls
+ * for a stop from its own start, so one that has not started yet never sees the tag this
+ * sentence promises will reach it.
+ *
+ * The open claim is that run: `atomaton:took` written at start, with no ending answering
+ * it. `adapters/github/thread.ts`'s `openClaimStopState` asks the same question of the
+ * same thread for the pull-request path; this asks it of the one canonical read, so a
+ * stop's sentence and a stop's judgment cannot come to different answers.
+ *
+ * ## Why a failed read is `unknown` and not `idle`
+ *
+ * The read that failed has already said why (`threadStandingOn` logs it), and the answer
+ * is carried rather than folded: "nobody could tell" and "nothing is there" are the two
+ * answers a person acts on differently, and turning the first into the second is how a
+ * receipt tells somebody no run was working on a node while one was.
+ */
+import type { RunHolding } from "../../../domain/work/work-tree.ts";
+import { threadStandingOn } from "./thread-standing.ts";
+
+/** Whether a run holds `number` now, read by this call. */
+export function runHoldingOn(source: { repo: string; number: string | number }): RunHolding {
+  // The node's closure is not this question's: a run that closed the issue it works is
+  // still holding it (`runInFlight` says so too), so reading it would cost a request
+  // that could not change the answer.
+  const standing = threadStandingOn({ repo: source.repo, number: source.number, nodeClosed: false });
+  if (!standing.readable) return "unknown";
+  return standing.openClaim !== undefined ? "run" : "idle";
+}
diff --git a/src/entrypoints/machinery/request-stop.test.ts b/src/entrypoints/machinery/request-stop.test.ts
index 4d999a47f..0300988a7 100644
--- a/src/entrypoints/machinery/request-stop.test.ts
+++ b/src/entrypoints/machinery/request-stop.test.ts
@@ -9,7 +9,7 @@ import {
   strandedAskNotice,
 } from "./request-stop.ts";
 import { stopRequested } from "./watch-for-stop.ts";
-import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
+import { makeConfigDir, runWithFakeGh, scriptPath, threadReadPrecedes } from "./testing/harness.ts";
 import { ENDED_TAG, HANDOVER_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
 import { readers } from "../../adapters/github/thread.ts";
 import { shapedThread } from "../../domain/work/thread.ts";
@@ -20,36 +20,36 @@ describe("request-stop.ts", () => {
   // reads well and carries no tag would tell the person a stop is coming and stop
   // nothing.
   test("carries the tag the running job polls for", () => {
-    expect(STOP_TAG.has(stopRequestedNotice("octocat", true, []))).toBe(true);
+    expect(STOP_TAG.has(stopRequestedNotice("octocat", true, [], "run"))).toBe(true);
   });
 
   // A stop must not become the next run's context, and neither must the notice
   // about it.
   test("is excluded from the agent's context", () => {
-    expect(stopRequestedNotice("octocat", true, [])).toContain(LLM_CONTEXT_TAG.write("exclude"));
+    expect(stopRequestedNotice("octocat", true, [], "run")).toContain(LLM_CONTEXT_TAG.write("exclude"));
   });
 
   // A receipt, not a call to action. The run posts its own result comment seconds
   // later and mentions them there; a mention here would be a second notification for
   // one event, saying what the other one is about to say.
   test("names whose comment it was, and notifies nobody", () => {
-    const notice = stopRequestedNotice("octocat", true, []);
+    const notice = stopRequestedNotice("octocat", true, [], "run");
     expect(notice).toContain("octocat's");
     expect(notice).not.toContain("@octocat");
-    expect(stopRequestedNotice("", true, [])).toContain("The `!stop` comment");
+    expect(stopRequestedNotice("", true, [], "run")).toContain("The `!stop` comment");
   });
 
   // The existing in-progress guard also deletes comments. Someone whose `/stop`
   // vanished with no explanation could not tell which of the two happened.
   test("says what became of the comment, either way", () => {
-    expect(stopRequestedNotice("octocat", true, [])).toContain("was removed");
-    expect(stopRequestedNotice("octocat", false, [])).toContain("could not be removed");
+    expect(stopRequestedNotice("octocat", true, [], "run")).toContain("was removed");
+    expect(stopRequestedNotice("octocat", false, [], "run")).toContain("could not be removed");
   });
 
   // The lag is what people will misread: a stop is picked up on the next poll and
   // taken at the next turn, so the agent can finish a tool call and start another.
   test("says the stop is not immediate, and that the run will report", () => {
-    const notice = stopRequestedNotice("octocat", true, []);
+    const notice = stopRequestedNotice("octocat", true, [], "run");
     expect(notice).toContain("current step");
     expect(notice).toContain("report here");
     // The run saves the session; until it has, this cannot say so.
@@ -57,11 +57,55 @@ describe("request-stop.ts", () => {
     expect(notice).not.toContain("/resume");
   });
 
+  /**
+   * #1051: the same receipt, on a node where nothing was running. The sentence above is
+   * a claim about a run, and it was written regardless — telling a person to expect a
+   * stop and a report from a node that had neither, so that a `/stop` on an idle node
+   * read exactly like a `/stop` that reached a run.
+   */
+  describe("on a node with no run on it", () => {
+    const idle = stopRequestedNotice("octocat", true, [], "idle");
+
+    test("does not say a run will stop or report", () => {
+      expect(idle).not.toContain("current step");
+      expect(idle).not.toContain("report here");
+    });
+
+    test("answers the person instead: nothing here had to stop", () => {
+      expect(idle).toContain("nothing here to stop");
+      expect(idle).toContain("Atomaton: stop requested.");
+    });
+
+    /** The tag is the request, not the prose, so it goes out either way. */
+    test("still carries the tag", () => {
+      expect(STOP_TAG.has(idle)).toBe(true);
+    });
+  });
+
+  /**
+   * And on a thread nobody could read (#1051). Neither answer is available, so the
+   * receipt says so rather than guessing at one: "nothing was running" is the guess that
+   * hides the run the person just asked to stop.
+   */
+  describe("on a thread that could not be read", () => {
+    const unknown = stopRequestedNotice("octocat", true, [], "unknown");
+
+    test("says the read failed instead of answering either way", () => {
+      expect(unknown).toContain("could not be read");
+      expect(unknown).not.toContain("nothing here to stop");
+      expect(unknown).not.toContain("current step");
+    });
+
+    test("says the stop went out anyway", () => {
+      expect(unknown).toContain("went out anyway");
+    });
+  });
+
   // A stop reaches the work under the issue it was typed on, so the notice names
   // what it reached. It used to name the opposite -- the work it could NOT reach,
   // with instructions to go and stop each piece by hand.
   test("names the work under this issue that the stop also reached", () => {
-    const notice = stopRequestedNotice("octocat", true, [12, 13]);
+    const notice = stopRequestedNotice("octocat", true, [12, 13], "run");
     expect(notice).toContain("#12, #13");
     expect(notice).toContain("also reached");
     expect(notice).not.toContain("does not reach");
@@ -70,7 +114,7 @@ describe("request-stop.ts", () => {
   });
 
   test("says nothing about other work when the stop reached none", () => {
-    expect(stopRequestedNotice("octocat", true, [])).not.toContain("also reached");
+    expect(stopRequestedNotice("octocat", true, [], "run")).not.toContain("also reached");
   });
 });
 
@@ -83,7 +127,7 @@ describe("stopRequestedNotice on a comment that also carried commands", () => {
   const extra = { commands: ["/reviewer"], original: "/stop\n/reviewer", commentId: 77 };
 
   test("names what it carried, and says it did not run", () => {
-    const notice = stopRequestedNotice("octocat", true, [], extra);
+    const notice = stopRequestedNotice("octocat", true, [], "run", extra);
     expect(notice).toContain("It also carried `/reviewer`");
     expect(notice).toContain("not acted on");
     expect(notice).toContain("once the run has reported");
@@ -93,6 +137,14 @@ describe("stopRequestedNotice on a comment that also carried commands", () => {
     expect(notice).toContain("was removed");
   });
 
+  // "Once the run has reported" is advice about a run's guard. With no run there is
+  // nothing to wait for, so the receipt must not send a person away to wait for it
+  // (#1051).
+  test("does not send a person to wait for a run that is not there", () => {
+    expect(stopRequestedNotice("octocat", true, [], "idle", extra)).not.toContain("once the run has reported");
+    expect(stopRequestedNotice("octocat", true, [], "unknown", extra)).not.toContain("once the run has reported");
+  });
+
   /**
    * The regression for #297's review. Deleted-and-quoted is the one receipt shape that
    * carries BOTH tags, and the stop poll refused every body that quoted anybody -- so
@@ -101,14 +153,14 @@ describe("stopRequestedNotice on a comment that also carried commands", () => {
    * let this through.
    */
   test("is a stop the running job acts on", () => {
-    const notice = stopRequestedNotice("octocat", true, [], extra);
+    const notice = stopRequestedNotice("octocat", true, [], "run", extra);
     const since = new Date("2026-09-06T12:00:00Z");
     expect(stopRequested([{ body: notice, created_at: "2026-09-06T12:00:30Z" }], since)).toBe(true);
   });
 
   test("keeps the words, tagged as a quotation", () => {
     const original = "/stop\n/reviewer\n\nLook at the tests first, then the error paths.";
-    const notice = stopRequestedNotice("octocat", true, [], { commands: ["/reviewer"], original, commentId: 77 });
+    const notice = stopRequestedNotice("octocat", true, [], "run", { commands: ["/reviewer"], original, commentId: 77 });
     expect(notice).toContain(QUOTES_TAG.write(77));
     expect(notice).toContain("<details>");
     expect(notice).toContain("Look at the tests first, then the error paths.");
@@ -118,7 +170,7 @@ describe("stopRequestedNotice on a comment that also carried commands", () => {
   });
 
   test("does not quote a comment it could not remove", () => {
-    const notice = stopRequestedNotice("octocat", false, [], extra);
+    const notice = stopRequestedNotice("octocat", false, [], "run", extra);
     expect(notice).toContain("could not be removed");
     expect(notice).not.toContain("<details>");
     expect(notice).not.toContain(QUOTES_TAG.write(77));
@@ -127,7 +179,7 @@ describe("stopRequestedNotice on a comment that also carried commands", () => {
   });
 
   test("says each one, for more than two commands", () => {
-    const notice = stopRequestedNotice("octocat", true, [], {
+    const notice = stopRequestedNotice("octocat", true, [], "run", {
       commands: ["/reviewer", "/engineer"],
       original: "/stop\n/reviewer\n/engineer",
       commentId: 78,
@@ -495,9 +547,10 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
   const ASK = 500;
   const ask = { id: ASK, body: "<!-- atomaton:dispatch=engineer -->", created_at: minutesAgo(90), user: { type: "Bot" } };
 
-  // The thread reads, in order: the park's read, the standing-ask read, the
-  // judgment's read. The first two see the node as the stop read it; the third is
-  // where each test puts what arrived in the window.
+  // The attempts answer the reads before the judgment — the stop's own reads and the ones
+  // that find the ask stranded, four of them today — and the tail answers every read after
+  // them, which is the judgment's own (#1066). So the tail is where each test puts what
+  // arrived in the window, and a handback judged on a reused listing never sees it.
   const thread = (attempts: { attempt: number; comments: unknown[] }[], tail: { comments: unknown[]; code?: number } | undefined, code = 0) =>
     [
       ...attempts.map(({ attempt, comments }) => ({
@@ -544,20 +597,30 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("the stranded-ask handback posts and moves the labels when nothing newer took the turn", () => {
     const r = stop(
-      // The thread reads, in order: the subtree read, the park's read, the standing-ask
-      // read — all before the judgment, which is the tail.
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
+      [
+        { attempt: 1, comments: [ask] },
+        { attempt: 2, comments: [ask] },
+        { attempt: 3, comments: [ask] },
+        { attempt: 4, comments: [ask] },
+      ],
       { comments: [ask] },
       [],
     );
     expect(r.status).toBe(0);
+    // Read → judge → write (#1066): four reads happen before the judgment and the
+    // judgment makes its own fifth, which the notice follows. The tail in this file's
+    // `thread()` fixture IS that fifth read, so the "claimed in the window" case below
+    // puts a claim on it that the four before never saw — a reused listing makes it four,
+    // and the claim is never read at all.
+    expect(r.ghCalls.filter((call) => call.includes("--paginate") && call.join(" ").includes("/comments"))).toHaveLength(5);
+    expect(threadReadPrecedes(r.ghCalls, (call) => call[0] === "issue" && call[1] === "comment")).toBe(true);
     expect(posted(r), "the receipt, then the record").toHaveLength(2);
     expect(labelCalls(r).some((call) => call.includes("--add-label") && call.includes("atomaton/waiting-for-person"))).toBe(true);
   });
 
   test("a run that claimed the ask in the window stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
       {
         comments: [
           ask,
@@ -577,7 +640,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("a newer dispatch on the thread stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
       {
         comments: [
           ask,
@@ -598,7 +661,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("an unreadable thread stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
       { comments: [], code: 1 },
       [],
     );
@@ -633,7 +696,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
       },
     ];
     const r = stop(
-      [{ attempt: 1, comments: parked }, { attempt: 2, comments: parked }, { attempt: 3, comments: parked }],
+      [{ attempt: 1, comments: parked }, { attempt: 2, comments: parked }, { attempt: 3, comments: parked }, { attempt: 4, comments: parked }],
       { comments: parked },
       [],
     );
@@ -655,7 +718,13 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
  */
 describe("request-stop.ts and the person who typed it", () => {
   const NOW = Date.now();
-  /** A run in flight: a dispatch marker, recent enough that no wait is being settled. */
+  /**
+   * A run in flight: the dispatch marker, and the claim the run wrote when it started.
+   *
+   * The claim is what the receipt's sentence about a run is judged on (#1051) — a marker
+   * alone is a request nobody has picked up yet, and a run that has not started polls for
+   * a stop from its own start.
+   */
   const RUNNING_THREAD = JSON.stringify([
     {
       id: 700,
@@ -663,6 +732,12 @@ describe("request-stop.ts and the person who typed it", () => {
       created_at: new Date(NOW - 60_000).toISOString(),
       user: { type: "Bot" },
     },
+    {
+      id: 701,
+      body: "<!-- atomaton:took=700 run=7 -->",
+      created_at: new Date(NOW - 59_000).toISOString(),
+      user: { type: "Bot" },
+    },
   ]);
   const OF_OCTOCAT = {
     match: ["api", "issues/900"],
@@ -686,7 +761,6 @@ describe("request-stop.ts and the person who typed it", () => {
     }),
   };
   const RULES = [
-    { match: ["api", "issues/900/comments"], stdout: RUNNING_THREAD },
     OF_OCTOCAT,
     NO_PRS,
     NO_LINKS,
@@ -697,13 +771,17 @@ describe("request-stop.ts and the person who typed it", () => {
     { match: ["label"] },
   ];
 
-  function stop(commenter: string, env: Record<string, string> = {}) {
+  function stop(commenter: string, env: Record<string, string> = {}, thread = RUNNING_THREAD) {
     const configDir = makeConfigDir({});
     try {
       return runWithFakeGh(
         scriptPath("request-stop.ts"),
         ["--number", "900", "--comment-id", "7001", "--commenter", commenter],
-        { cwd: configDir, env: { GITHUB_REPOSITORY: "owner/repo", ...env }, rules: RULES },
+        {
+          cwd: configDir,
+          env: { GITHUB_REPOSITORY: "owner/repo", ...env },
+          rules: [{ match: ["api", "issues/900/comments"], stdout: thread }, ...RULES],
+        },
       );
     } finally {
       rmSync(configDir, { recursive: true, force: true });
@@ -738,4 +816,28 @@ describe("request-stop.ts and the person who typed it", () => {
     expect(r.status).toBe(0);
     expect(posts(r).bodies[0]).toContain("not acted on");
   });
+
+  /**
+   * #1051, through the flow: a `/stop` on a node nothing is working on. The dispatch
+   * marker is there and no run has claimed it, which is the state the receipt used to
+   * describe as "the run will stop ... and it will report here" — a stop that reached
+   * nothing, reading exactly like one that reached a run.
+   */
+  test("with no run on the node, the receipt says there was nothing to stop", () => {
+    const askedNotTaken = JSON.stringify([
+      {
+        id: 700,
+        body: "<!-- atomaton:dispatch=engineer -->",
+        created_at: new Date(NOW - 60_000).toISOString(),
+        user: { type: "Bot" },
+      },
+    ]);
+    const r = stop("hubot", {}, askedNotTaken);
+    expect(r.status).toBe(0);
+    const body = posts(r).bodies[0] ?? "";
+    expect(body).toContain("Atomaton: stop requested.");
+    expect(body).toContain("No run was working on this node");
+    expect(body).not.toContain("The run will stop");
+    expect(body).not.toContain("report here");
+  });
 });
diff --git a/src/entrypoints/machinery/request-stop.ts b/src/entrypoints/machinery/request-stop.ts
index 43012feb2..83f9808d1 100644
--- a/src/entrypoints/machinery/request-stop.ts
+++ b/src/entrypoints/machinery/request-stop.ts
@@ -88,19 +88,19 @@ import { parseArgs } from "node:util";
 import { gh } from "../../adapters/github/gh.ts";
 import { ENDED_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG, proseOnly } from "../../adapters/github/tags.ts";
 import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
-import { descendants, nodesToStop, subtree } from "../../domain/work/work-tree.ts";
-import { openClaimOn, readRunWatchThread, readers } from "../../adapters/github/thread.ts";
+import type { RunHolding } from "../../domain/work/work-tree.ts";
+import { openClaimOn } from "../../adapters/github/thread.ts";
 import { standingAskOn } from "../../adapters/github/node-lock.ts";
-import { readTargetState } from "../../adapters/github/target-state.ts";
 import { handbackStands } from "../../domain/work/handback.ts";
-import type { WatchComment } from "../../domain/work/run-report.ts";
 import { handoverRecordBody } from "../../adapters/github/handover-record.ts";
 import { askFreshness, type StandingAsk } from "../../domain/work/stale-lock.ts";
 import type { WrappedUpHandover } from "../../domain/work/handover.ts";
-import { readWorkTree, requestStopAcross } from "../../adapters/github/work-tree.ts";
+import { requestStopAcross } from "../../adapters/github/work-tree.ts";
 import { applyTurnLabels } from "./lib/turn-labels.ts";
 import { preservedCommentBlock } from "../../adapters/github/removed-comment.ts";
 import { defineScript } from "./lib/script-ref.ts";
+import { runHoldingOn } from "./lib/run-holding.ts";
+import { threadStandingOn } from "./lib/thread-standing.ts";
 
 export interface RequestStopArgs {
   number: string | number;
@@ -260,8 +260,19 @@ export function strandedAskNotice(record: WrappedUpHandover): string {
  * comment mentions them. The login is still named, because whose comment was removed
  * is a fact worth recording — written without the `@`, which is what would turn a
  * record into a second notification.
+ *
+ * `holding` is the thread read at the moment this is written (#1051). The sentence
+ * about a run used to be unconditional, so a `/stop` on a node nothing was working on
+ * told the person to expect a stop that was already true and a report that was never
+ * coming.
  */
-export function stopRequestedNotice(commenter: string, deleted: boolean, alsoReached: number[], extra?: StopNoticeExtra): string {
+export function stopRequestedNotice(
+  commenter: string,
+  deleted: boolean,
+  alsoReached: readonly number[],
+  holding: RunHolding,
+  extra?: StopNoticeExtra,
+): string {
   const whose = commenter ? `${commenter}'s` : "The";
   const quoted = extra !== undefined && deleted && extra.original !== "";
   const lines = [
@@ -280,16 +291,19 @@ export function stopRequestedNotice(commenter: string, deleted: boolean, alsoRea
       "",
       `It also carried ${named}, which was not acted on. Atomaton acts on one command per comment, and a stop ` +
         "is the one command that has to reach a running agent, so the stop is the one that ran. Comment " +
-        `${extra.commands.length > 1 ? "each of them" : "it"} on its own once the run has reported.`,
+        `${extra.commands.length > 1 ? "each of them" : "it"} on its own` +
+        // The advice is about the in-progress guard, which a run holds up: with no run
+        // there is nothing to wait for, and with an unreadable thread nobody knows.
+        `${holding === "run" ? " once the run has reported" : ""}.`,
     );
   }
   lines.push(
     "",
     // The lag is real and it is the thing people will misread. A stop is picked up on
-    // the next poll and taken at the next turn, so the agent can finish a tool call
-    // and start another one after the request. Without this line that reads as the
-    // command having done nothing.
-    "The run will stop after its current step, so it may take a minute, and it will report here when it has.",
+    // the next poll and taken at the next turn, so the agent can finish a tool call and
+    // start another one after the request. Without this line that reads as the command
+    // having done nothing.
+    stopLagNotice(holding),
   );
   if (extra && quoted) {
     // Deleted, and there was more in it than the stop: show the text so it can be
@@ -312,6 +326,28 @@ export function stopRequestedNotice(commenter: string, deleted: boolean, alsoRea
   return lines.join("\n");
 }
 
+/**
+ * What this node's stop does next, in the three states the read at the write can answer
+ * (#1051).
+ *
+ * A stop is not instant, and that is the part people misread — but only a run that is
+ * watching this thread will stop and report here. A node with none says so, and a thread
+ * nobody could read says that instead of either answer, because "nothing was running"
+ * is the one guess this must not make.
+ */
+function stopLagNotice(holding: RunHolding): string {
+  if (holding === "idle") {
+    return "No run was working on this node when the stop arrived, so there is nothing here to stop.";
+  }
+  if (holding === "unknown") {
+    return (
+      "Whether a run was working on this node could not be read, so this receipt cannot say " +
+      "whether anything here has to stop. The stop went out anyway, in case one is there."
+    );
+  }
+  return "The run will stop after its current step, so it may take a minute, and it will report here when it has.";
+}
+
 /**
  * The run making this read — Actions' `GITHUB_RUN_ID` — so #985's device does not count
  * the stop's own workflow as the run that is coming.
@@ -367,11 +403,11 @@ function main(): void {
   // it — `domain/work/work-tree.ts` has why stop and close differ in finality rather than
   // in reach.
   //
-  // Read before posting, so the receipt can name what the stop actually reached rather
-  // than what it could not.
+  // It is read once, by `requestStopAcross`, and what the stop reached comes back from
+  // that walk's own results. This used to read the tree here as well, to name the
+  // descendants in the receipt: a second walk whose answer could disagree with the one
+  // the stop was aimed by (#1051).
   const root = Number(number);
-  const { nodes } = readWorkTree(repo, root);
-  const under = nodesToStop(descendants(subtree(nodes, root), root)).map((node) => node.number);
 
   // The target's own thread, read for the park (#208): a `/stop` on a node whose
   // turn is parked on its subtree is the ONLY thing that returns the turn — the run
@@ -406,11 +442,14 @@ function main(): void {
 
   const commenter = values.commenter ?? "";
   const result = requestStopAcross(repo, root, {
-    receipt: stopRequestedNotice(commenter, deleted, under, extra),
+    // Built inside the post, from the read taken there (#1051): which descendants the
+    // stop reached, and whether a run is on this node to be stopped at all.
+    receipt: (at) => stopRequestedNotice(commenter, deleted, at.stopped, at.holding, extra),
     actor: commenter,
     // A receipt that also says what became of a deleted comment's other commands is
     // the only copy of that, so it is posted whoever reads it (#297).
     rootReceiptOnlyRepeats: extra === undefined,
+    runHoldingRoot: () => runHoldingOn({ repo, number: root }),
   });
   // Fatal only when the root got nothing. That comment IS the request: without it the
   // run polls, finds nothing, and keeps going, and the person is told a stop is coming
@@ -462,27 +501,13 @@ function main(): void {
     // against run 0) is the check that can catch the window, and a newer event is
     // what the newest-event rule catches. A stand-down posts no notice and moves no
     // labels — the newer flow will speak for the node.
-    let thread: WatchComment[] | undefined;
-    try {
-      thread = readRunWatchThread(repo, number).entries;
-    } catch (e) {
-      console.error(`::warning::could not read the thread on #${number}: ${e}`);
-    }
-    let nodeClosed = false;
-    try {
-      const state = readTargetState(number, repo);
-      if (state.known && state.state !== "open") nodeClosed = true;
-    } catch (e) {
-      console.error(`::warning::could not read #${number}'s state: ${e}`);
-    }
     const verdict = handbackStands({
-      thread,
-      readers,
-      checks: undefined,
+      // Read at the judgment (#1066): the ask was found stranded on an earlier read,
+      // and a run that claimed it in the window makes "no run ever took it" false.
+      standing: threadStandingOn({ repo, number }),
+      // Nothing machinery-side stands behind the head's checks for a stranded ask.
       checksScope: "none",
-      nodeClosed,
       anchor: { newest: stranded.ask, ask: stranded.ask, run: 0 },
-      justWritten: false,
     });
     if (verdict.stands) {
       gh("issue", "comment", String(number), "--body", strandedAskNotice(stranded));
diff --git a/src/entrypoints/machinery/stop-on-close.test.ts b/src/entrypoints/machinery/stop-on-close.test.ts
index b52e83816..bd78f2800 100644
--- a/src/entrypoints/machinery/stop-on-close.test.ts
+++ b/src/entrypoints/machinery/stop-on-close.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, test } from "bun:test";
 import { rmSync } from "node:fs";
-import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
+import { makeConfigDir, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
 
 /**
  * Closing ends a line of work, not one node. What these assert is the reach: the right
@@ -18,12 +18,14 @@ describe("stop-on-close.ts", () => {
   const CLOSED_ARGS = ["--number", "803", "--closer", "octocat", "--closer-type", "User"];
 
   /**
-   * A thread whose last turn-changing event is a request for an agent -- a run is in
-   * flight. `running` is read from the thread now, not the `atomaton/in-progress`
-   * label, so a fixture that wants a live node says so with a comment.
+   * A thread whose last turn-changing event is a request for an agent, with the claim
+   * the run wrote when it started -- a run is in flight. `running` is read from the
+   * thread now, not the `atomaton/in-progress` label, and the claim is what a receipt's
+   * sentence about a run is judged on (#1051).
    */
   const RUNNING_THREAD = JSON.stringify([
     { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } },
+    { id: 2, body: "<!-- atomaton:took=1 run=7 -->", user: { type: "Bot" } },
   ]);
   /** A thread with nothing asked for: no run is in flight. */
   const IDLE_THREAD = "[]";
@@ -80,7 +82,7 @@ describe("stop-on-close.ts", () => {
   });
   const NO_NATIVE_LINKS = subIssues();
 
-  function run(args: string[], rules: { match: string[]; stdout?: string; code?: number }[]) {
+  function run(args: string[], rules: FakeGhRule[]) {
     const configDir = makeConfigDir({});
     try {
       return runWithFakeGh(scriptPath("stop-on-close.ts"), args, {
@@ -142,6 +144,83 @@ describe("stop-on-close.ts", () => {
     expect(r.ghCalls.some((c) => c[0] === "issue" && c[1] === "close" && c.includes("807"))).toBe(true);
   });
 
+  /**
+   * The receipt is what the close did, not what the walk expected it to do (#1044).
+   *
+   * Two things are asserted, and both were wrong before: the list of closed nodes comes
+   * from the closes' own results, and the receipt is written after them — so a node
+   * GitHub refuses is reported as still open rather than counted in a list nobody could
+   * check until later.
+   */
+  const closedUnder = (r: ReturnType<typeof run>, number: string) => {
+    const call = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === number);
+    return call?.[call.indexOf("--body") + 1] ?? "";
+  };
+
+  test("names the work it actually closed, after closing it", () => {
+    const r = run(CLOSED_ARGS, [
+      { match: ["api", "issues/803/comments"], stdout: IDLE_THREAD },
+      { match: ["api", "issues/807/comments"], stdout: IDLE_THREAD },
+      { match: ["api", "issues/803"], stdout: JSON.stringify({ state: "closed", labels: [] }) },
+      { match: ["pr", "list", "parent-issue="], stdout: "[]" },
+      subIssues({ number: 807 }),
+      { match: ["issue", "comment"] },
+      { match: ["issue", "close"] },
+    ]);
+    expect(r.status).toBe(0);
+    const close = r.ghCalls.findIndex((c) => c[0] === "issue" && c[1] === "close" && c.includes("807"));
+    const receipt = r.ghCalls.findIndex((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "803");
+    expect(close).toBeGreaterThan(-1);
+    // Written after the close it reports: a sentence about a close cannot be true before
+    // the close was attempted.
+    expect(receipt).toBeGreaterThan(close);
+    const body = closedUnder(r, "803");
+    expect(body).toContain("The work under it is closed too: #807");
+    expect(body).not.toContain("Could not close");
+  });
+
+  test("a close GitHub refused is named as still open, not counted as closed", () => {
+    const r = run(CLOSED_ARGS, [
+      { match: ["api", "issues/803/comments"], stdout: IDLE_THREAD },
+      { match: ["api", "issues/807/comments"], stdout: IDLE_THREAD },
+      { match: ["api", "issues/803"], stdout: JSON.stringify({ state: "closed", labels: [] }) },
+      { match: ["pr", "list", "parent-issue="], stdout: "[]" },
+      subIssues({ number: 807 }),
+      { match: ["issue", "comment"] },
+      { match: ["issue", "close"], code: 1, stdout: "gh: HTTP 422" },
+    ]);
+    // The close attempt is reported, not swallowed: a warning in the log, and the
+    // receipt saying which node is still open.
+    expect(r.status).toBe(0);
+    const body = closedUnder(r, "803");
+    expect(body).not.toContain("closed too");
+    expect(body).toContain("Could not close #807, so it is still open");
+    expect(r.stderr).toContain("could not close #807");
+  });
+
+  // A tree read that failed already fails the step (above). This is the OTHER read — the
+  // one taken at the write (#1051) — and its failure must not become either answer: the
+  // receipt says it could not tell, and the tag goes out anyway.
+  test("a thread nobody could read at the moment of the write says so, and still asks", () => {
+    const r = run(CLOSED_ARGS, [
+      // The walk's read answers; every read after it fails.
+      { match: ["api", "issues/803/comments"], attempt: 1, stdout: IDLE_THREAD },
+      { match: ["api", "issues/803/comments"], code: 1, stdout: "gh: HTTP 403" },
+      { match: ["api", "issues/807/comments"], stdout: IDLE_THREAD },
+      { match: ["api", "issues/803"], stdout: JSON.stringify({ state: "closed", labels: [] }) },
+      { match: ["pr", "list", "parent-issue="], stdout: "[]" },
+      subIssues({ number: 807 }),
+      { match: ["issue", "comment"] },
+      { match: ["issue", "close"] },
+    ]);
+    expect(r.status).toBe(0);
+    const body = closedUnder(r, "803");
+    expect(body).toContain("could not be read");
+    expect(body).not.toContain("Nothing was running on it");
+    expect(body).toContain("atomaton:stop=requested");
+    expect(r.stderr).toContain("could not read the thread on #803");
+  });
+
   test("nothing running and nothing open under it is nothing to do", () => {
     const r = run(CLOSED_ARGS, [
       { match: ["api", "issues/803/comments"], stdout: IDLE_THREAD },
@@ -343,6 +422,7 @@ describe("stop-on-close.ts and the person who closed it", () => {
   });
   const RUNNING_THREAD = JSON.stringify([
     { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } },
+    { id: 2, body: "<!-- atomaton:took=1 run=7 -->", user: { type: "Bot" } },
   ]);
   const IDLE_THREAD = "[]";
   const NO_PRS = { match: ["pr", "list", "parent-issue="], stdout: "[]" };
@@ -364,7 +444,7 @@ describe("stop-on-close.ts and the person who closed it", () => {
   };
   const POST = { match: ["issue", "comment"] };
 
-  function run(args: string[], rules: { match: string[]; stdout?: string; code?: number }[]) {
+  function run(args: string[], rules: FakeGhRule[]) {
     const configDir = makeConfigDir({});
     try {
       return runWithFakeGh(scriptPath("stop-on-close.ts"), args, {
diff --git a/src/entrypoints/machinery/stop-on-close.ts b/src/entrypoints/machinery/stop-on-close.ts
index 53436fbfa..5df552a65 100644
--- a/src/entrypoints/machinery/stop-on-close.ts
+++ b/src/entrypoints/machinery/stop-on-close.ts
@@ -37,9 +37,11 @@ import { parseArgs } from "node:util";
 import { LLM_CONTEXT_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
 import { actorOfUserType } from "../../adapters/github/actor.ts";
 import { closedTheTreeNotice, stopOnCloseNotice } from "../../domain/work/closed-target.ts";
+import type { StopFacts } from "../../domain/work/work-tree.ts";
 import { descendants, nodesToClose, nodesToStop, subtree } from "../../domain/work/work-tree.ts";
 import { closeSubtreeUnder, readWorkTree } from "../../adapters/github/work-tree.ts";
 import { defineScript } from "./lib/script-ref.ts";
+import { runHoldingOn } from "./lib/run-holding.ts";
 
 export interface StopOnCloseArgs {
   number: string | number;
@@ -56,25 +58,24 @@ export const ref = defineScript<StopOnCloseArgs>(import.meta.url);
  * session, for the same reason `/stop`'s own notice is excluded — it is addressed to
  * a person, and an agent reading it would take it as something it was told.
  *
- * The tag goes on only when the root itself is running (#449). A stop tag is a request
- * to a job polling THIS node's thread; posted on a parent with no run of its own it
- * requests nothing, and — with the merged-pull-request defect — it was posted on every
- * close of a parent that had ever merged a pull request, saying `stop=requested` about
- * work nobody was doing. The descendant that IS running gets its own tag on its own
- * node, which is where its job is watching.
+ * The tag goes on only when a run holds the root, read when this is written (#449,
+ * #1051). A stop tag is a request to a job polling THIS node's thread; posted on a
+ * parent with no run of its own it requests nothing, and — with the merged-pull-request
+ * defect — it was posted on every close of a parent that had ever merged a pull request,
+ * saying `stop=requested` about work nobody was doing. The descendant that IS running
+ * gets its own tag on its own node, which is where its job is watching. An unreadable
+ * thread still gets the tag: the request is worth making when nobody can rule a run out.
+ *
+ * The prose is built from `facts` — what the close and the read at this moment actually
+ * did — so no sentence here names a run or a closed node the act had not produced.
  */
-export function stopOnCloseBody(args: {
-  number: number;
-  /** The root itself has a run in flight, as the tree read it. */
-  rootRunning: boolean;
-  /** The nodes under the root that were closed. */
-  closed: readonly number[];
-  /** The nodes under the root a stop was posted on. */
-  stopped: readonly number[];
-}): string {
+export function stopOnCloseBody(number: number, facts: StopFacts): string {
   const lines = [LLM_CONTEXT_TAG.write("exclude")];
-  if (args.rootRunning) lines.push(STOP_TAG.write("requested"));
-  lines.push(stopOnCloseNotice(args.number, args.rootRunning), closedTheTreeNotice(args.closed, args.stopped));
+  if (facts.holding !== "idle") lines.push(STOP_TAG.write("requested"));
+  lines.push(
+    stopOnCloseNotice(number, facts.holding),
+    closedTheTreeNotice(facts.closed, facts.stopped, facts.failed),
+  );
   return lines.join("\n");
 }
 
@@ -121,7 +122,6 @@ function main(): void {
 
   const all = subtree(nodes, root);
   const under = descendants(all, root);
-  const rootRunning = all.find((node) => node.number === root)?.running === true;
   const toStop = nodesToStop(all);
   const toClose = nodesToClose(under);
   if (toStop.length === 0 && toClose.length === 0) {
@@ -130,15 +130,12 @@ function main(): void {
   }
 
   const result = closeSubtreeUnder(repo, root, {
-    receipt: stopOnCloseBody({
-      number: root,
-      rootRunning,
-      closed: toClose.map((n) => n.number),
-      // The descendants only: the root is what the notice's own sentence is about, and
-      // listing it among "runs were going on" as well would say it twice.
-      stopped: nodesToStop(under).map((n) => n.number),
-    }),
+    // Built after the closes, from what they did and from a thread read taken at the
+    // post (#1044, #1051). The prewalk above decides only whether there is anything to
+    // do here; it is not what the person is told.
+    receipt: (facts) => stopOnCloseBody(root, facts),
     actor: closer,
+    runHoldingRoot: () => runHoldingOn({ repo, number: root }),
   });
   result.problems.push(...readProblems);
 
@@ -154,6 +151,7 @@ function main(): void {
     `#${root} was closed by ${closer || "(unknown)"}. ` +
       `Stopped: ${result.stopped.map((n) => `#${n}`).join(", ") || "none"}. ` +
       `Closed under it: ${result.closed.map((n) => `#${n}`).join(", ") || "none"}.` +
+      (result.failed.length > 0 ? ` Could not close: ${result.failed.map((n) => `#${n}`).join(", ")}.` : "") +
       (result.suppressed.length > 0
         ? ` Receipt left off on ${result.suppressed.map((n) => `#${n}`).join(", ")}: the run's own report reaches the same person.`
         : ""),

From 5fbb494b99bebdef1eb8d46179a259f67caf0e55 Mon Sep 17 00:00:00 2001
From: GitHub Actions <action@github.com>
Date: Mon, 7 Dec 2026 18:47:09 +0000
Subject: [PATCH 5/8] Rebuild the stop receipt on this branch, and read the
 claim it has
MIME-Version: 1.0
Content-Type: text/plain; charset=UTF-8
Content-Transfer-Encoding: 8bit

The stop-receipt change was written against a base carrying the canonical
thread-standing read, which this branch does not have yet, so the file asked a
module that is not here and the receipt's two facts came from a caller that no
longer had them.

Rebuilt on this base. The receipt is handed the stop's own results — the nodes it
reached — and whether a run holds the node now is `openClaimStopState`: the claim
read the pull-request close already judges its own stop by, over the same thread.
A read that fails is still its own answer and never "nothing is running".
---
 src/entrypoints/machinery/lib/run-holding.ts  | 33 ++++++++++---------
 .../machinery/request-stop.test.ts            | 33 +++++++------------
 src/entrypoints/machinery/request-stop.ts     | 27 +++++++++++----
 3 files changed, 49 insertions(+), 44 deletions(-)

diff --git a/src/entrypoints/machinery/lib/run-holding.ts b/src/entrypoints/machinery/lib/run-holding.ts
index 413fedda6..66958549b 100644
--- a/src/entrypoints/machinery/lib/run-holding.ts
+++ b/src/entrypoints/machinery/lib/run-holding.ts
@@ -1,5 +1,6 @@
 /**
- * run-holding.ts — whether a run holds a node, asked of the canonical read (#1051).
+ * run-holding.ts — whether a run holds a node, asked at the moment a receipt is written
+ * (#1051).
  *
  * ## Why not the tree's `running`
  *
@@ -9,27 +10,27 @@
  * for a stop from its own start, so one that has not started yet never sees the tag this
  * sentence promises will reach it.
  *
- * The open claim is that run: `atomaton:took` written at start, with no ending answering
- * it. `adapters/github/thread.ts`'s `openClaimStopState` asks the same question of the
- * same thread for the pull-request path; this asks it of the one canonical read, so a
- * stop's sentence and a stop's judgment cannot come to different answers.
+ * The open claim is that run: the `atomaton:took` a run writes when it starts, with no
+ * ending answering it. `openClaimStopState` in `adapters/github/thread.ts` is that
+ * question already asked of a thread, and it is what the pull-request close judges its
+ * stop by — so a stop's sentence and a stop's own gate cannot come to different answers.
  *
  * ## Why a failed read is `unknown` and not `idle`
  *
- * The read that failed has already said why (`threadStandingOn` logs it), and the answer
- * is carried rather than folded: "nobody could tell" and "nothing is there" are the two
- * answers a person acts on differently, and turning the first into the second is how a
- * receipt tells somebody no run was working on a node while one was.
+ * "Nobody could tell" and "nothing is there" are the two answers a person acts on
+ * differently, and turning the first into the second is how a receipt tells somebody no
+ * run was working on a node while one was. So the failure is logged where it happens and
+ * carried on as its own answer.
  */
+import { openClaimStopState } from "../../../adapters/github/thread.ts";
 import type { RunHolding } from "../../../domain/work/work-tree.ts";
-import { threadStandingOn } from "./thread-standing.ts";
 
 /** Whether a run holds `number` now, read by this call. */
 export function runHoldingOn(source: { repo: string; number: string | number }): RunHolding {
-  // The node's closure is not this question's: a run that closed the issue it works is
-  // still holding it (`runInFlight` says so too), so reading it would cost a request
-  // that could not change the answer.
-  const standing = threadStandingOn({ repo: source.repo, number: source.number, nodeClosed: false });
-  if (!standing.readable) return "unknown";
-  return standing.openClaim !== undefined ? "run" : "idle";
+  try {
+    return openClaimStopState(source.repo, source.number).claimed ? "run" : "idle";
+  } catch (error) {
+    console.error(`::warning::could not read the thread on #${source.number}: ${(error as Error).message}`);
+    return "unknown";
+  }
 }
diff --git a/src/entrypoints/machinery/request-stop.test.ts b/src/entrypoints/machinery/request-stop.test.ts
index 0300988a7..1a2d169e1 100644
--- a/src/entrypoints/machinery/request-stop.test.ts
+++ b/src/entrypoints/machinery/request-stop.test.ts
@@ -9,7 +9,7 @@ import {
   strandedAskNotice,
 } from "./request-stop.ts";
 import { stopRequested } from "./watch-for-stop.ts";
-import { makeConfigDir, runWithFakeGh, scriptPath, threadReadPrecedes } from "./testing/harness.ts";
+import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
 import { ENDED_TAG, HANDOVER_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
 import { readers } from "../../adapters/github/thread.ts";
 import { shapedThread } from "../../domain/work/thread.ts";
@@ -547,10 +547,9 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
   const ASK = 500;
   const ask = { id: ASK, body: "<!-- atomaton:dispatch=engineer -->", created_at: minutesAgo(90), user: { type: "Bot" } };
 
-  // The attempts answer the reads before the judgment — the stop's own reads and the ones
-  // that find the ask stranded, four of them today — and the tail answers every read after
-  // them, which is the judgment's own (#1066). So the tail is where each test puts what
-  // arrived in the window, and a handback judged on a reused listing never sees it.
+  // The thread reads, in order: the park's read, the standing-ask read, the
+  // judgment's read. The first two see the node as the stop read it; the third is
+  // where each test puts what arrived in the window.
   const thread = (attempts: { attempt: number; comments: unknown[] }[], tail: { comments: unknown[]; code?: number } | undefined, code = 0) =>
     [
       ...attempts.map(({ attempt, comments }) => ({
@@ -597,30 +596,20 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("the stranded-ask handback posts and moves the labels when nothing newer took the turn", () => {
     const r = stop(
-      [
-        { attempt: 1, comments: [ask] },
-        { attempt: 2, comments: [ask] },
-        { attempt: 3, comments: [ask] },
-        { attempt: 4, comments: [ask] },
-      ],
+      // The thread reads, in order: the subtree read, the park's read, the standing-ask
+      // read — all before the judgment, which is the tail.
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
       { comments: [ask] },
       [],
     );
     expect(r.status).toBe(0);
-    // Read → judge → write (#1066): four reads happen before the judgment and the
-    // judgment makes its own fifth, which the notice follows. The tail in this file's
-    // `thread()` fixture IS that fifth read, so the "claimed in the window" case below
-    // puts a claim on it that the four before never saw — a reused listing makes it four,
-    // and the claim is never read at all.
-    expect(r.ghCalls.filter((call) => call.includes("--paginate") && call.join(" ").includes("/comments"))).toHaveLength(5);
-    expect(threadReadPrecedes(r.ghCalls, (call) => call[0] === "issue" && call[1] === "comment")).toBe(true);
     expect(posted(r), "the receipt, then the record").toHaveLength(2);
     expect(labelCalls(r).some((call) => call.includes("--add-label") && call.includes("atomaton/waiting-for-person"))).toBe(true);
   });
 
   test("a run that claimed the ask in the window stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
       {
         comments: [
           ask,
@@ -640,7 +629,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("a newer dispatch on the thread stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
       {
         comments: [
           ask,
@@ -661,7 +650,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
 
   test("an unreadable thread stands the stranded handback down", () => {
     const r = stop(
-      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }, { attempt: 4, comments: [ask] }],
+      [{ attempt: 1, comments: [ask] }, { attempt: 2, comments: [ask] }, { attempt: 3, comments: [ask] }],
       { comments: [], code: 1 },
       [],
     );
@@ -696,7 +685,7 @@ describe("request-stop.ts and the handover judgment (#998)", () => {
       },
     ];
     const r = stop(
-      [{ attempt: 1, comments: parked }, { attempt: 2, comments: parked }, { attempt: 3, comments: parked }, { attempt: 4, comments: parked }],
+      [{ attempt: 1, comments: parked }, { attempt: 2, comments: parked }, { attempt: 3, comments: parked }],
       { comments: parked },
       [],
     );
diff --git a/src/entrypoints/machinery/request-stop.ts b/src/entrypoints/machinery/request-stop.ts
index 83f9808d1..af6410558 100644
--- a/src/entrypoints/machinery/request-stop.ts
+++ b/src/entrypoints/machinery/request-stop.ts
@@ -89,9 +89,11 @@ import { gh } from "../../adapters/github/gh.ts";
 import { ENDED_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, STOP_TAG, proseOnly } from "../../adapters/github/tags.ts";
 import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
 import type { RunHolding } from "../../domain/work/work-tree.ts";
-import { openClaimOn } from "../../adapters/github/thread.ts";
+import { openClaimOn, readRunWatchThread, readers } from "../../adapters/github/thread.ts";
 import { standingAskOn } from "../../adapters/github/node-lock.ts";
+import { readTargetState } from "../../adapters/github/target-state.ts";
 import { handbackStands } from "../../domain/work/handback.ts";
+import type { WatchComment } from "../../domain/work/run-report.ts";
 import { handoverRecordBody } from "../../adapters/github/handover-record.ts";
 import { askFreshness, type StandingAsk } from "../../domain/work/stale-lock.ts";
 import type { WrappedUpHandover } from "../../domain/work/handover.ts";
@@ -100,7 +102,6 @@ import { applyTurnLabels } from "./lib/turn-labels.ts";
 import { preservedCommentBlock } from "../../adapters/github/removed-comment.ts";
 import { defineScript } from "./lib/script-ref.ts";
 import { runHoldingOn } from "./lib/run-holding.ts";
-import { threadStandingOn } from "./lib/thread-standing.ts";
 
 export interface RequestStopArgs {
   number: string | number;
@@ -501,13 +502,27 @@ function main(): void {
     // against run 0) is the check that can catch the window, and a newer event is
     // what the newest-event rule catches. A stand-down posts no notice and moves no
     // labels — the newer flow will speak for the node.
+    let thread: WatchComment[] | undefined;
+    try {
+      thread = readRunWatchThread(repo, number).entries;
+    } catch (e) {
+      console.error(`::warning::could not read the thread on #${number}: ${e}`);
+    }
+    let nodeClosed = false;
+    try {
+      const state = readTargetState(number, repo);
+      if (state.known && state.state !== "open") nodeClosed = true;
+    } catch (e) {
+      console.error(`::warning::could not read #${number}'s state: ${e}`);
+    }
     const verdict = handbackStands({
-      // Read at the judgment (#1066): the ask was found stranded on an earlier read,
-      // and a run that claimed it in the window makes "no run ever took it" false.
-      standing: threadStandingOn({ repo, number }),
-      // Nothing machinery-side stands behind the head's checks for a stranded ask.
+      thread,
+      readers,
+      checks: undefined,
       checksScope: "none",
+      nodeClosed,
       anchor: { newest: stranded.ask, ask: stranded.ask, run: 0 },
+      justWritten: false,
     });
     if (verdict.stands) {
       gh("issue", "comment", String(number), "--body", strandedAskNotice(stranded));

From 79cc7cfe29f3a007ec9f946a25a876cb72b14385 Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Mon, 7 Dec 2026 19:22:07 +0000
Subject: [PATCH 6/8] resolve-resume-agent: keep an unread thread apart from
 "no previous run"

`commentBodies` throwing on the `/resume` read used to leave `agent` at `""`,
the same answer a thread that was read and names nobody gives, and the script
posts that answer on the issue -- so a read that never happened was reported to
the person as a confirmed "found no previous run on this issue" (#1047).

The read now answers `{readable: true, agent}` or `{readable: false, problem}`,
the shape `LastEnding` took in the sibling resume-subtree fix, with the same
`could not read the thread on #N` wording. An unread thread posts nothing, says
so as `::warning::`, and leaves the step output empty as before.

The tests run the script through the fake `gh`: an unreadable thread warns and
posts nothing, a readable thread naming an agent resumes it silently, and a
readable thread naming nobody still posts the report it always did.
---
 .../machinery/resolve-resume-agent.test.ts    | 91 +++++++++++++++++++
 .../machinery/resolve-resume-agent.ts         | 52 +++++++++--
 2 files changed, 133 insertions(+), 10 deletions(-)

diff --git a/src/entrypoints/machinery/resolve-resume-agent.test.ts b/src/entrypoints/machinery/resolve-resume-agent.test.ts
index 5217c0553..d48053ea1 100644
--- a/src/entrypoints/machinery/resolve-resume-agent.test.ts
+++ b/src/entrypoints/machinery/resolve-resume-agent.test.ts
@@ -1,11 +1,58 @@
 import { describe, expect, test } from "bun:test";
+import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
 import { mostRecentAgent } from "./resolve-resume-agent.ts";
 import { AGENT_TAG, DISPATCH_TAG } from "../../adapters/github/tags.ts";
+import { runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
 
 const from = (agent: string) => `${AGENT_TAG.write(agent)}\nwork happened`;
 const asked = (agent: string) => `/${agent}`;
 const dispatched = (agent: string) => `${DISPATCH_TAG.write(agent)}\nAtomaton: \`${agent}\` starting on this issue.`;
 
+/** The thread on #5, as `gh` answers it: whole comment objects, newest last. */
+function thread(bodies: string[]): FakeGhRule {
+  return {
+    match: ["repos/o/r/issues/5/comments"],
+    stdout: JSON.stringify(bodies.map((body, i) => ({ id: i + 1, body }))),
+  };
+}
+
+/** A thread that could not be read: `gh` exited non-zero, so nothing says anything. */
+const UNREADABLE: FakeGhRule = {
+  match: ["repos/o/r/issues/5/comments"],
+  code: 1,
+  stdout: '{"message":"Not Found"}',
+};
+
+/**
+ * Run the script the way `!resume`'s workflow step runs it, and keep the two things a
+ * caller acts on: the `agent` step output, and every comment that reached the issue.
+ */
+function resume(rules: FakeGhRule[]): { status: number | null; stderr: string; agent: string; posted: string[] } {
+  const dir = mkdtempSync(join(tmpdir(), "atomaton-resume-"));
+  try {
+    const out = join(dir, "out");
+    writeFileSync(out, "");
+    const r = runWithFakeGh(scriptPath("resolve-resume-agent.ts"), ["--number", "5"], {
+      env: { GITHUB_REPOSITORY: "o/r", GITHUB_OUTPUT: out },
+      // A comment post is answered so a case that wrongly makes one fails on the
+      // assertions below rather than on a fake with no rule for it.
+      rules: [...rules, { match: ["issue comment"], stdout: "" }],
+    });
+    return {
+      status: r.status,
+      stderr: r.stderr,
+      agent: readFileSync(out, "utf8").match(/^agent=(.*)$/m)?.[1] ?? "",
+      posted: r.ghCalls
+        .filter((argv) => argv.slice(0, 2).join(" ") === "issue comment")
+        .map((argv) => argv[argv.indexOf("--body") + 1] ?? ""),
+    };
+  } finally {
+    rmSync(dir, { recursive: true, force: true });
+  }
+}
+
 describe("resolve-resume-agent.ts", () => {
   // An issue worked by an atomaton and then an engineer must resume the
   // engineer. Reading in chronological order would resume whoever went first, for
@@ -61,3 +108,47 @@ describe("resolve-resume-agent.ts", () => {
     expect(mostRecentAgent([dispatched("atomaton"), notice])).toBe("atomaton");
   });
 });
+
+/**
+ * What the script does with the answer, which is where #1047 lived.
+ *
+ * The read can fail, and a failure used to arrive as `""` -- the same answer as "nothing
+ * has ever run here" -- and this caller POSTS that answer on the issue. So a thread nobody
+ * read was reported to the person as a fact about the thread ("found no previous run"),
+ * and the one thing a `!resume` in that state needs to be told is that nobody looked.
+ */
+describe("resolve-resume-agent.ts under `!resume`", () => {
+  test("a thread that could not be read is a warning, not a 'found no previous run'", () => {
+    const r = resume([UNREADABLE]);
+
+    // The failure is visible as itself, and nothing claims the issue never ran.
+    expect(r.stderr).toContain("::warning::could not read the thread on #5");
+    expect(r.stderr).toContain("whether there is a run here to continue is unknown");
+    expect(r.stderr).not.toContain("found no previous run");
+    expect(r.posted).toEqual([]);
+    // No agent to start, which is what an empty output means -- the step still answers.
+    expect(r.agent).toBe("");
+    expect(r.status).toBe(0);
+  });
+
+  test("a thread that was read and names an agent resumes it, and says nothing on the issue", () => {
+    const r = resume([thread([from("atomaton"), from("engineer")])]);
+
+    expect(r.agent).toBe("engineer");
+    expect(r.stderr).toContain("Resuming engineer");
+    expect(r.stderr).not.toContain("::warning::");
+    expect(r.posted).toEqual([]);
+  });
+
+  // The behaviour this script always had, kept: a thread that WAS read and names nobody
+  // is a confirmed answer, and the report that `!resume` produced no run goes on the
+  // issue so the person is not left watching nothing happen.
+  test("a thread that was read and names nobody reports it", () => {
+    const r = resume([thread(["please look at this"])]);
+
+    expect(r.agent).toBe("");
+    expect(r.stderr).not.toContain("::warning::");
+    expect(r.posted).toHaveLength(1);
+    expect(r.posted[0]).toContain("found no previous run on this issue to continue");
+  });
+});
diff --git a/src/entrypoints/machinery/resolve-resume-agent.ts b/src/entrypoints/machinery/resolve-resume-agent.ts
index 2647973a5..0dfed68f6 100644
--- a/src/entrypoints/machinery/resolve-resume-agent.ts
+++ b/src/entrypoints/machinery/resolve-resume-agent.ts
@@ -13,7 +13,8 @@
  * own past output -- so the most recent one is the answer, and there is nothing extra
  * to keep in sync.
  *
- * Writes `agent` to $GITHUB_OUTPUT, empty when there is nothing to resume.
+ * Writes `agent` to $GITHUB_OUTPUT, empty when there is nothing to resume -- and when the
+ * thread could not be read, which the log and a `::warning::` tell apart.
  *
  * Usage:
  *   resolve-resume-agent.ts --number N
@@ -40,6 +41,21 @@ export const ref = defineScript<ResolveResumeAgentArgs>(import.meta.url);
 // because this module's own tests and `resume-subtree.ts` import them from here.
 export { mostRecentAgent, mostRecentAgentOn };
 
+/**
+ * What `/resume` should continue, or that the thread could not be read at all.
+ *
+ * `mostRecentAgent`'s `""` is "nobody ran here", and the `catch` below used to answer the
+ * same `""` for a read that never happened. This script POSTS the first answer on the
+ * issue, so a thread nobody read was reported as a confirmed "no previous run" (#1047).
+ * The shape is `work-tree.ts`'s `LastEnding`: a union rather than a value with a flag
+ * beside it, so a caller cannot reach the answer without saying whether there was one to
+ * read, and a failure carries the same `could not read the thread on #N` wording that
+ * one grep finds in both.
+ */
+type ResumeTarget =
+  | { readonly readable: true; readonly agent: string }
+  | { readonly readable: false; readonly problem: string };
+
 function main(): void {
   const { values } = parseArgs({ args: Bun.argv.slice(2), options: { number: { type: "string" } } });
   if (!values.number) {
@@ -52,14 +68,19 @@ function main(): void {
   // pages past the first are split there, so a long thread names its agent instead of
   // throwing. This caller's policy differs from `mostRecentAgentOn`'s on purpose: it
   // logs the failure AND says so on the issue below, rather than answering "" silently.
-  let agent = "";
-  try {
-    agent = mostRecentAgent(commentBodies(repo, values.number));
-  } catch (error) {
-    console.error(`Could not read comments on #${values.number}: ${error instanceof Error ? error.message : error}`);
-  }
+  // That is why it reads the failure as itself instead of through `mostRecentAgentOn`,
+  // which folds both into "nobody to start" for callers that must not fail a dispatch.
+  const target = resumeTarget(repo, values.number);
 
-  if (!agent) {
+  if (!target.readable) {
+    // Not the comment below: "found no previous run" is a fact about the thread, and a
+    // read that failed is not a fact about the thread. The warning is the visible half —
+    // `!resume` produces no run either way, and a person seeing nothing happen needs to
+    // know which of the two it was.
+    console.error(
+      `::warning::${target.problem}; whether there is a run here to continue is unknown, so nothing was resumed.`,
+    );
+  } else if (!target.agent) {
     // Said on the issue, not only in the log. `!resume` produces no run when it
     // resolves to nothing, and a command that silently does nothing is
     // indistinguishable from a broken workflow.
@@ -70,8 +91,19 @@ function main(): void {
     );
   }
 
-  writeStepOutput({ agent });
-  console.error(agent ? `Resuming ${agent}` : "Nothing to resume");
+  writeStepOutput({ agent: target.readable ? target.agent : "" });
+  if (!target.readable) console.error("Nothing to resume: the thread could not be read");
+  else console.error(target.agent ? `Resuming ${target.agent}` : "Nothing to resume");
+}
+
+/** The read, with a failure kept as a failure rather than folded into `""`. */
+function resumeTarget(repo: string, number: string): ResumeTarget {
+  try {
+    return { readable: true, agent: mostRecentAgent(commentBodies(repo, number)) };
+  } catch (error) {
+    const reason = error instanceof Error ? error.message : error;
+    return { readable: false, problem: `could not read the thread on #${number}: ${reason}` };
+  }
 }
 
 if (import.meta.main) main();

From edab0f446cc00ab7015a0bc176bded04319aef6f Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Mon, 7 Dec 2026 19:25:21 +0000
Subject: [PATCH 7/8] Say only what was read about closing, and only what
 happened when a filing is a duplicate
MIME-Version: 1.0
Content-Type: text/plain; charset=UTF-8
Content-Transfer-Encoding: 8bit

Two comments asserted states and futures nobody had checked (#1054).

`request_close_issue` and `merge_pr`'s close both worded "please close it yourself" without reading the issue: a person who had already closed it by hand was asked to close it, and an issue nobody could read got the same request. Both now read the state immediately before writing and the wording follows the answer — asked, already closed, or a read that failed and is reported as such. Already closed is stated rather than asked, because a comment that says nothing about closing is indistinguishab
le from one that never arrived.

The duplicate filing's comment ended "the run on this issue will read it", written before the dispatch was attempted and never corrected when it failed. It reports what happened instead; whether a run started is the tool result's to say, from the attempt's own outcome.

Tests: the three answers in `close-request.test.ts`, the closed and unreadable paths through `request_close_issue`, the closed path through merge_pr's close, and a duplicate whose dispatch fails.
---
 src/domain/work/close-request.test.ts         |  65 ++++-
 src/domain/work/close-request.ts              |  92 +++++-
 src/entrypoints/tools/lib/conclude-issue.ts   | 120 +++++---
 .../tools/mcp/lib/github/issues.ts            |  94 ++++--
 src/entrypoints/tools/mcp/mcp.test.ts         | 274 +++++++++++++++++-
 tests/e2e/request-close-issue.e2e.test.ts     |   5 +-
 6 files changed, 566 insertions(+), 84 deletions(-)

diff --git a/src/domain/work/close-request.test.ts b/src/domain/work/close-request.test.ts
index 1791f9262..10e9e2d80 100644
--- a/src/domain/work/close-request.test.ts
+++ b/src/domain/work/close-request.test.ts
@@ -1,30 +1,81 @@
 import { describe, expect, test } from "bun:test";
-import { CLOSE_REQUEST_LINE, closeRequestComment } from "./close-request.ts";
+import {
+  ALREADY_CLOSED_LINE,
+  CLOSE_REQUEST_LINE,
+  conclusionComment,
+  type CloseAsk,
+} from "./close-request.ts";
+import type { TargetState } from "./closed-target.ts";
 
-describe("closeRequestComment", () => {
+const OPEN: TargetState = { known: true, kind: "issue", state: "open" };
+const CLOSED: TargetState = { known: true, kind: "issue", state: "done" };
+const DROPPED: TargetState = { known: true, kind: "issue", state: "abandoned" };
+const UNREADABLE: TargetState = { known: false, why: "HTTP 502: Bad Gateway" };
+
+describe("conclusionComment", () => {
   test("asks in the first line, above what the agent had to say", () => {
-    const comment = closeRequestComment({ notify: "alice", body: "Atomaton: work complete.\n\nMerged." });
+    const { comment, ask } = conclusionComment({
+      notify: "alice",
+      body: "Atomaton: work complete.\n\nMerged.",
+      state: OPEN,
+    });
     const [first] = comment.split("\n");
     expect(first).toBe(`@alice ${CLOSE_REQUEST_LINE}`);
     // The report follows it rather than burying it.
     expect(comment.indexOf(CLOSE_REQUEST_LINE)).toBeLessThan(comment.indexOf("Merged."));
+    expect(ask).toBe<CloseAsk>("asked");
   });
 
   test("still posts the request when nobody could be resolved to mention", () => {
-    const comment = closeRequestComment({ notify: "", body: "Atomaton: work complete." });
+    const { comment } = conclusionComment({ notify: "", body: "Atomaton: work complete.", state: OPEN });
     expect(comment.startsWith(CLOSE_REQUEST_LINE)).toBe(true);
     expect(comment).not.toContain("@");
   });
 
   test("is the request alone when the caller has nothing to add", () => {
-    expect(closeRequestComment({ notify: "bob" })).toBe(`@bob ${CLOSE_REQUEST_LINE}`);
-    expect(closeRequestComment({ notify: "bob", body: "   " })).toBe(`@bob ${CLOSE_REQUEST_LINE}`);
+    expect(conclusionComment({ notify: "bob", state: OPEN }).comment).toBe(`@bob ${CLOSE_REQUEST_LINE}`);
+    expect(conclusionComment({ notify: "bob", body: "   ", state: OPEN }).comment).toBe(
+      `@bob ${CLOSE_REQUEST_LINE}`,
+    );
   });
 
   test("does not say the tool refused anything", () => {
-    const comment = closeRequestComment({ notify: "alice", body: "done" });
+    const { comment } = conclusionComment({ notify: "alice", body: "done", state: OPEN });
     for (const word of ["refus", "cannot", "could not", "failed", "not be closed"]) {
       expect(comment.toLowerCase()).not.toContain(word);
     }
   });
+
+  /**
+   * #1054: the request was written without reading the state, so an issue a person
+   * had already closed by hand was asked to be closed. Both ways of being closed
+   * answer the same here — a `done` issue and a dropped one are both waiting on
+   * nobody.
+   */
+  for (const [what, state] of [["closed as done", CLOSED], ["dropped", DROPPED]] as const) {
+    test(`an issue already ${what} is not asked to be closed`, () => {
+      const { comment, ask } = conclusionComment({ notify: "alice", body: "Shipped it.", state });
+      expect(comment).not.toContain(CLOSE_REQUEST_LINE);
+      expect(comment).not.toContain("please close it yourself");
+      expect(comment).toContain(ALREADY_CLOSED_LINE);
+      // The confirmation comes first, exactly where the request would have been, and
+      // the report is still posted: it is the run's conclusion either way.
+      expect(comment.indexOf(ALREADY_CLOSED_LINE)).toBeLessThan(comment.indexOf("Shipped it."));
+      expect(ask).toBe<CloseAsk>("already-closed");
+    });
+  }
+
+  /**
+   * The middle answer, and the one that must not be silence. A request written over a
+   * state nobody read is the defect; a comment that says nothing about closing is
+   * indistinguishable from one that was never posted.
+   */
+  test("an unread state is said out loud, with what came back, and nothing is asked", () => {
+    const { comment, ask } = conclusionComment({ notify: "alice", body: "Shipped it.", state: UNREADABLE });
+    expect(comment).not.toContain(CLOSE_REQUEST_LINE);
+    expect(comment).toContain("Whether this issue is still open could not be read");
+    expect(comment).toContain("HTTP 502: Bad Gateway");
+    expect(comment).toContain("Shipped it.");
+    expect(ask).toBe<CloseAsk>("state-unreadable");
+  });
 });
diff --git a/src/domain/work/close-request.ts b/src/domain/work/close-request.ts
index e63a5d816..00855a9fb 100644
--- a/src/domain/work/close-request.ts
+++ b/src/domain/work/close-request.ts
@@ -27,10 +27,23 @@
  * person to close it. Nothing errors, and nothing in the agent's result invites
  * it to explain a decision it did not make.
  *
- * This module is the one place that line is written, so the two paths cannot
- * word it differently or forget it. Pure: the caller resolves who to mention and
- * what the agent had to say.
+ * ## What it may say was read, and not assumed (#1054)
+ *
+ * The line asking a person to close an issue was written without looking at the
+ * issue first. An issue a person had already closed by hand therefore got a
+ * comment asking them to close it, and one whose state nobody could read got the
+ * same comment — the failure this repository keeps finding, a sentence asserting
+ * what was never checked. So the state is read immediately before the comment is
+ * written and passed in here, which is the one place the three answers are
+ * worded: open, closed, and "nobody could tell". The last two ask for no close
+ * and say which of them it is; silence about a close is not one of the options,
+ * because the reader cannot tell it from a request they never got.
+ *
+ * This module is the one place the wording lives, so the two paths cannot say it
+ * differently or forget it. Pure: the caller reads the state, resolves who to
+ * mention, and says what the agent had to say.
  */
+import type { TargetState } from "./closed-target.ts";
 import { mentionPrefix } from "./mention.ts";
 
 export interface CloseRequest {
@@ -45,23 +58,81 @@ export interface CloseRequest {
   notify?: string;
   /** What the agent had to say about the work, posted underneath the request. */
   body?: string;
+  /**
+   * The issue's state, read immediately before this comment is written.
+   *
+   * Required rather than optional, because the optional version is the defect: a
+   * caller that does not read it gets a comment claiming the issue is open.
+   */
+  state: TargetState;
+}
+
+/**
+ * Whether the comment asks the reader to close the issue, and when not, why.
+ *
+ * The caller's own outcome turns on this: an issue nobody was asked about is not
+ * one waiting on a person's answer, and a comment posted on an already-closed
+ * issue is not a close requested.
+ */
+export type CloseAsk = "asked" | "already-closed" | "state-unreadable";
+
+/** The comment to post, and which of the three things it says about closing. */
+export interface CloseConclusion {
+  comment: string;
+  ask: CloseAsk;
 }
 
 /**
  * The one line asking a person to close their own issue.
  *
  * Exported for the tests and for anything that needs to recognise it; callers
- * building a comment want `closeRequestComment` below, which puts it where it
- * has to be.
+ * building a comment want `conclusionComment` below, which puts it where it has
+ * to be and only when it is true.
  */
 export const CLOSE_REQUEST_LINE =
   "**This issue was opened by a person, so please close it yourself if you agree that the work below is done.** " +
   "Atomaton leaves that to you; comment with further instructions instead if it is not done.";
 
 /**
- * The comment to post when the close is the reader's to make.
+ * What the comment says when the issue is already closed.
+ *
+ * It still asks something, because the reader came to act and "nothing happened"
+ * is not an instruction: reopening is the one way back, and it is the person's to
+ * take.
+ */
+export const ALREADY_CLOSED_LINE =
+  "**This issue is already closed, so there is nothing here to ask you to close.** " +
+  "Reopen it if the work it describes is not done.";
+
+/**
+ * What the comment says when nobody could read the state.
+ *
+ * The alternative — writing the request anyway — is a sentence about a state
+ * nobody looked at, which is exactly what #1054 is. So it says the read failed,
+ * names what came back, and leaves the decision where it belongs: the person can
+ * see whether the issue is still open, and this cannot.
+ */
+function stateUnreadableLine(why: string): string {
+  return (
+    "**Whether this issue is still open could not be read, so this does not ask you to close it.** " +
+    `The read failed with: ${why}. If it is still open and the work below looks done, close it yourself.`
+  );
+}
+
+/** The line this comment opens with, and what it says about closing. */
+function closingLine(state: TargetState): { line: string; ask: CloseAsk } {
+  if (!state.known) return { line: stateUnreadableLine(state.why), ask: "state-unreadable" };
+  // Only an open issue is one a close can still be asked for. `done` and
+  // `abandoned` are both closed, and which way it was closed changes nothing here:
+  // neither is waiting on anybody to close it.
+  if (state.state === "open") return { line: CLOSE_REQUEST_LINE, ask: "asked" };
+  return { line: ALREADY_CLOSED_LINE, ask: "already-closed" };
+}
+
+/**
+ * The comment to post when closing the issue is not this call's to do.
  *
- * The request goes FIRST, above the agent's own conclusion. It used to
+ * The line about closing goes FIRST, above the agent's own conclusion. It used to
  * be appended after it, which put the only sentence addressed to the reader
  * under however many paragraphs of report the agent had written — and the reader
  * is the one being asked to act.
@@ -71,9 +142,10 @@ export const CLOSE_REQUEST_LINE =
  * was told. The tag is the caller's because this module is pure and the tag format
  * lives in `adapters/github/tags.ts`.
  */
-export function closeRequestComment(request: CloseRequest): string {
+export function conclusionComment(request: CloseRequest): CloseConclusion {
   const mention = mentionPrefix(request.notify);
   const body = (request.body ?? "").trim();
-  const head = `${mention}${CLOSE_REQUEST_LINE}`;
-  return body ? `${head}\n\n${body}` : head;
+  const { line, ask } = closingLine(request.state);
+  const head = `${mention}${line}`;
+  return { comment: body ? `${head}\n\n${body}` : head, ask };
 }
diff --git a/src/entrypoints/tools/lib/conclude-issue.ts b/src/entrypoints/tools/lib/conclude-issue.ts
index 80943e62b..abfbd38e2 100644
--- a/src/entrypoints/tools/lib/conclude-issue.ts
+++ b/src/entrypoints/tools/lib/conclude-issue.ts
@@ -6,24 +6,32 @@ import {
   dispatchOrchestratorIfSubIssueReady,
   type DispatchGateResult,
 } from "../../../adapters/aggregation.ts";
-import { closeRequestComment } from "../../../domain/work/close-request.ts";
+import { conclusionComment, type CloseAsk } from "../../../domain/work/close-request.ts";
 import { actorOfIsBot } from "../../../adapters/github/actor.ts";
 import { commentIdFromUrl } from "../../../adapters/github/ending-comment.ts";
 import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
+import { readTargetState } from "../../../adapters/github/target-state.ts";
 import { reportSubIssueToParent } from "../../../adapters/github/sub-issue-report.ts";
 import { endingIdentity } from "./turn-identity.ts";
 import type { GhIssueAuthor } from "../../../adapters/github/wire-types.ts";
 
 export interface ConcludeIssueResult {
   /**
-   * Whether this closed the issue or asked its author to.
+   * What this call did about the issue, which is what its caller turns on.
    *
-   * Both are conclusions, and the caller ends the session on either. The
-   * distinction exists because the two leave the world differently — only a
-   * closed issue wakes its parent — not because one of them failed. See
-   * `domain/work/close-request.ts` for why the second is not a refusal.
+   * `"closed"` — the issue is closed: this call closed it, or it was already closed
+   * when the person branch found it — and the parent's aggregation gate has been
+   * asked. `"close-requested"` — it is open, its author is a person, and they were
+   * asked on the thread to close it. `"state-unreadable"` — nobody could read it, so
+   * nothing was asked and the comment says so.
+   *
+   * All three are conclusions, and the caller ends the session on any of them. The
+   * distinction exists because they leave the world differently — only a closed issue
+   * wakes its parent — not because one of them failed. See
+   * `domain/work/close-request.ts` for why the second is not a refusal, and for why
+   * the third exists at all (#1054).
    */
-  outcome: "closed" | "close-requested";
+  outcome: "closed" | "close-requested" | "state-unreadable";
   /**
    * The comment this conclusion went out as, when GitHub gave one back.
    *
@@ -48,13 +56,14 @@ export interface ConcludeIssueResult {
 }
 
 /**
- * Concludes the issue: closes an agent-opened one, asks the author to close a
- * person-opened one.
+ * Concludes the issue: closes an agent-opened one, and for a person-opened one says
+ * what closing it now means — asks them to close an open issue, reports one that is
+ * already closed, or says nobody could read it.
  *
- * Neither branch fails, and the caller ends the session on both. Who opened the
+ * No branch fails, and the caller ends the session on all of them. Who opened the
  * issue is this function's question to ask, not its caller's to handle — see
- * `domain/work/close-request.ts` for the reports that came out of answering it
- * the other way.
+ * `domain/work/close-request.ts` for the reports that came out of answering it the
+ * other way, and for why the state is read before anything is written (#1054).
  */
 export async function concludeIssue(issue: number, summary: string): Promise<ConcludeIssueResult> {
   const repo = process.env.GITHUB_REPOSITORY ?? "";
@@ -80,43 +89,59 @@ export async function concludeIssue(issue: number, summary: string): Promise<Con
   // was the report.
   const body = `Atomaton: the agent on this issue considers its work complete.\n\n${summary}`;
 
+  let commentId: string | undefined;
+
   if (!isBot) {
+    // What closing this now means, decided from a state read immediately before the
+    // comment is written. Reading it is the point of #1054: the request used to be
+    // written over an issue that might have been closed by hand an hour earlier, and
+    // the reader was asked to close something already closed.
+    const { comment, ask } = conclusionComment({
+      notify: resolveNotify(repo, issue),
+      body,
+      state: readTargetState(issue, repo),
+    });
     // The request goes above the conclusion, not after it. It is the
     // only sentence in the comment addressed to the person reading it.
     //
-    // `ended: "done"` because this IS the turn ending: the run is over, the issue stays
-    // open, and the ball is with the person who was just asked to close it. Leaving it
-    // out left the node's last turn event as the `asked` that started the run, so the
-    // guard read "the ball is with an agent" and DELETED the person's next comment —
-    // which, on this path, is their agreement to close the issue. The failure notice's
-    // half is #90's; this is the same defect here, in code written to fix #90. See
-    // `turn-comment.ts`.
-    const request = closeRequestComment({ notify: resolveNotify(repo, issue), body });
-    // A refused mutation throws rather than reporting success: this call ends the
-    // session, so a comment that did not land leaves nobody to notice the person was
-    // never asked to close anything — and a close that did not happen is what
-    // `dispatchOrchestratorIfSubIssueReady` then counts the siblings against.
-    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }));
+    // `ended: "done"` because this IS the turn ending: the run is over and the ball is
+    // with the person who was just asked to close it — or, when there is nothing to
+    // ask, with nobody. Leaving it out left the node's last turn event as the `asked`
+    // that started the run, so the guard read "the ball is with an agent" and DELETED
+    // the person's next comment — which, on this path, is their agreement to close the
+    // issue. The failure notice's half is #90's; this is the same defect here, in code
+    // written to fix #90. See `turn-comment.ts`.
+    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }));
     mustSucceed(posted, `comment on issue #${issue}`);
+    commentId = commentIdFromUrl(posted.stdout);
     // stderr, where the tool's own decisions belong. Putting it in the result is
     // what put it in the agent's report.
-    console.error(`close requested: issue=#${issue} (opened by a person, left open for them)`);
-    return { outcome: "close-requested", commentId: commentIdFromUrl(posted.stdout) };
+    console.error(describeCloseAsk(issue, ask));
+    if (ask !== "already-closed") {
+      return { outcome: ask === "asked" ? "close-requested" : "state-unreadable", commentId };
+    }
+    // Already closed, by someone else and before this call. Falling through rather
+    // than returning: the issue is closed, so the parent is owed the report and its
+    // aggregation gate is the one that decides whether it is now ready. Both are safe
+    // on this path — a close that already ran the gate answers `already-aggregated`,
+    // because the gate's marker is per closed sub-issue.
+  } else {
+    // The conclusion itself. `audience: "model"` because this is what the parent agent
+    // reads when it aggregates what its children found — the summary is written for that
+    // reader, and was reaching it only because an untagged comment is included by
+    // default rather than by anybody deciding.
+    //
+    // `ended: "done"` for the same reason as the branch above: this run is over and the
+    // session ends on this call. It closes the issue just below, so the thread has an
+    // answer either way — but a close is not an event to `domain/work/thread.ts`, and the
+    // turn's ending has to be written down rather than inferred from one.
+    const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));
+    mustSucceed(posted, `comment on issue #${issue}`);
+    mustSucceed(gh("issue", "close", String(issue), "--repo", repo), `close issue #${issue}`);
+    commentId = commentIdFromUrl(posted.stdout);
+    console.error(`closed: issue=#${issue} (bot-authored)`);
   }
 
-  // The conclusion itself. `audience: "model"` because this is what the parent agent
-  // reads when it aggregates what its children found — the summary is written for that
-  // reader, and was reaching it only because an untagged comment is included by
-  // default rather than by anybody deciding.
-  //
-  // `ended: "done"` for the same reason as the branch above: this run is over and the
-  // session ends on this call. It closes the issue just below, so the thread has an
-  // answer either way — but a close is not an event to `domain/work/thread.ts`, and the
-  // turn's ending has to be written down rather than inferred from one.
-  const posted = commentOnDetailed(repo, issue, turnCommentBody({ ended: "done", audience: "model", body, ...endingIdentity() }));
-  mustSucceed(posted, `comment on issue #${issue}`);
-  mustSucceed(gh("issue", "close", String(issue), "--repo", repo), `close issue #${issue}`);
-  console.error(`closed: issue=#${issue} (bot-authored)`);
   // The parent's thread, not this one, is where the agent about to be re-invoked reads
   // what happened here. Posted before the gate, so it is there whether the gate
   // dispatches the parent or stands down with an outcome a person has to resolve.
@@ -125,5 +150,18 @@ export async function concludeIssue(issue: number, summary: string): Promise<Con
   reportSubIssueToParent(repo, issue, summary);
   const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue);
   console.error(describeGateResult(aggregation, issue));
-  return { outcome: "closed", aggregation, commentId: commentIdFromUrl(posted.stdout) };
+  return { outcome: "closed", aggregation, commentId };
+}
+
+/**
+ * The run log's one line about what the person branch decided.
+ *
+ * stderr, where the tool's own decisions belong: putting this in the result is what
+ * put it in the agent's report (#933), and the three cases are the tool's answer to a
+ * question the agent did not ask.
+ */
+function describeCloseAsk(issue: number, ask: CloseAsk): string {
+  if (ask === "asked") return `close requested: issue=#${issue} (opened by a person, left open for them)`;
+  if (ask === "already-closed") return `close not requested: issue=#${issue} (already closed, no request written)`;
+  return `close not requested: issue=#${issue} (its state could not be read, and the comment says so)`;
 }
diff --git a/src/entrypoints/tools/mcp/lib/github/issues.ts b/src/entrypoints/tools/mcp/lib/github/issues.ts
index cf9a71515..84282c5d8 100644
--- a/src/entrypoints/tools/mcp/lib/github/issues.ts
+++ b/src/entrypoints/tools/mcp/lib/github/issues.ts
@@ -14,7 +14,8 @@ import { getLabel } from "../../../../../adapters/runner/config.ts";
 import { resolveNotify } from "../../../../../adapters/github/notify.ts";
 import { describeGateResult, dispatchOrchestratorIfSubIssueReady, needsAttention, type DispatchGateResult } from "../../../../../adapters/aggregation.ts";
 import { logOp } from "../../../../../adapters/runner/ops-log.ts";
-import { closeRequestComment } from "../../../../../domain/work/close-request.ts";
+import { conclusionComment } from "../../../../../domain/work/close-request.ts";
+import { readTargetState } from "../../../../../adapters/github/target-state.ts";
 import { turnCommentBody } from "../../../../../adapters/github/turn-comment.ts";
 import { withoutTags } from "../../../../../adapters/github/tags.ts";
 import { endingIdentity } from "../../../lib/turn-identity.ts";
@@ -309,10 +310,17 @@ export async function createRootIssue(a: z.infer<typeof ISSUE_ARGS_SCHEMA>): Pro
  * What to tell the caller when an open issue already carries this title.
  *
  * The second report is not thrown away. Its body goes onto the issue that already
- * exists, ahead of the run that issue will start, because the run is the reader that
+ * exists, ahead of the run that issue may start, because the run is the reader that
  * would otherwise never see it — and a report an agent took the trouble to write is
  * the one thing this path could lose.
  *
+ * The comment says only what happened: the search, the decision not to file, and the
+ * body it is posting. It used to end "the run on this issue will read it", written
+ * before the dispatch was even attempted and never corrected when the dispatch failed
+ * — so a person reading the thread was told about a run that never started (#1054).
+ * Whether a run starts is `filedIssueStartNote`'s to say, on the issue, from the
+ * attempt's own outcome.
+ *
  * The body is stripped of tags where it is re-posted (#972). It is an agent's text,
  * and this comment is the machinery's: a report that quotes the wire form inline — as
  * #969's two did — would otherwise put a `took` marker on the thread in prose, where
@@ -330,7 +338,7 @@ function linkToExisting(number: number, title: string, body: string): string {
     "",
     "`create_root_issue` searched the open issues for this title, found this one, and opened",
     "nothing new — a second issue would have been a second run on one report. The body the",
-    "second filing would have carried is below, and the run on this issue will read it.",
+    "second filing would have carried is below.",
     ...(body ? ["", "---", "", withoutTags(body)] : []),
   ].join("\n");
   const posted = commentOnWithId(REPO, number, comment);
@@ -586,6 +594,16 @@ export function getIssueComments(a: z.infer<typeof ISSUE_COMMENTS_SCHEMA>): stri
   });
 }
 
+/**
+ * What `closeIssue` answers: the issue is closed, a person was asked to close it, or
+ * nobody could read whether either was needed.
+ *
+ * `"already-closed"` is not one of them, and that is the difference from the domain's
+ * `CloseAsk`: an issue found closed is closed, so it is answered `"closed"` and the
+ * caller goes on to tell the parent. The comment is simply not written.
+ */
+type CloseOutcome = "closed" | "asked" | "state-unreadable";
+
 /**
  * Close the issue, or ask the person who opened it to.
  *
@@ -604,10 +622,13 @@ export function getIssueComments(a: z.infer<typeof ISSUE_COMMENTS_SCHEMA>): stri
  * through `closeParentAndReport` -- an agent concludes its own issue with
  * `request_close_issue`, which this tool surface no longer duplicates.
  *
- * Returns whether the close actually happened, because the caller's aggregation
- * gate counts siblings and an issue that is still open is not one of them.
+ * It reads the issue's state before writing anything, the way `concludeIssue` does,
+ * and for the same reason (#1054): a merge can land against an issue a person closed
+ * themselves, and asking them to close it then is a sentence about a state nobody
+ * looked at. Already closed is the one outcome with no comment at all -- the comment
+ * here exists only to ask for a close, and there is nothing to ask.
  */
-function closeIssue(a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>): boolean {
+function closeIssue(a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>): CloseOutcome {
   const num = a[ISSUE_NUMBER_ARG];
   log(`closeIssue: #${num}`);
   // NOTE: `gh issue view --json author` returns {id, is_bot, login, name} --
@@ -618,31 +639,40 @@ function closeIssue(a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>): boolean {
   const isBot = actorOfIsBot(d?.author?.is_bot) === "machinery";
   log(`closeIssue: author.is_bot=${isBot}`);
   if (!isBot) {
-    const request = closeRequestComment({
+    const { comment, ask } = conclusionComment({
       notify: resolveNotify(REPO, num),
       body: "Atomaton: an agent finished the work on this issue and asked for it to be closed.",
+      state: readTargetState(num, REPO),
     });
+    if (ask === "already-closed") {
+      // Nothing is posted. On this path the comment is the request and nothing else,
+      // and a request for something done is what #1054 reported.
+      log(`closeIssue: #${num} is already closed, nothing to ask`);
+      logOp("close_issue", { number: num, closed: true });
+      return "closed";
+    }
     // `ended: "done"`, `audience: "person"`: this is the turn ending (the run is over and
-    // the issue stays open for the person who was just asked), and it is addressed to
-    // that person rather than to the model. Both used to be missing — the `exclude` tag
-    // was written by hand and the ending was not written at all — and the missing ending
-    // is what let the guard delete the person's agreement to close the issue. See
-    // `conclude-issue.ts`, which has the same bug, and `turn-comment.ts`.
+    // the issue stays open for the person who was just asked, or nobody could tell it was
+    // not), and it is addressed to that person rather than to the model. Both used to be
+    // missing — the `exclude` tag was written by hand and the ending was not written at
+    // all — and the missing ending is what let the guard delete the person's agreement to
+    // close the issue. See `conclude-issue.ts`, which has the same bug, and
+    // `turn-comment.ts`.
     const posted = commentOnDetailed(
       REPO, num,
-      turnCommentBody({ ended: "done", audience: "person", body: request, ...endingIdentity() }),
+      turnCommentBody({ ended: "done", audience: "person", body: comment, ...endingIdentity() }),
     );
     // The one failure still worth an error. Saying nothing here would leave an
     // issue that nobody has been asked to close and an agent that believes
     // somebody has -- which is the defect above with the comment removed.
     if (!posted.ok) mcpFail(`Could not ask for issue #${num} to be closed: ${posted.stderr || posted.stdout}`);
-    logOp("close_issue", { number: num, closed: false });
-    return false;
+    logOp("close_issue", { number: num, closed: false, close_request: ask });
+    return ask;
   }
   const { code, stdout, stderr } = gh("issue", "close", String(num), "--repo", REPO);
   if (code) mcpFail(stderr || stdout);
   logOp("close_issue", { number: num, closed: true });
-  return true;
+  return "closed";
 }
 
 /**
@@ -655,10 +685,11 @@ function closeIssue(a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>): boolean {
  * Bun.spawnSync-based blocking behavior) so the tool response isn't
  * returned before phase-gating has actually run.
  *
- * The gate is skipped entirely when the close was only requested. Aggregation
- * asks whether every sibling is closed, and this one is not -- running it would
- * either answer "not yet" pointlessly or, worse, re-invoke a parent on the
- * strength of an issue that is still open.
+ * The gate is skipped entirely when the close was only requested, or when nobody
+ * could read whether it was needed. Aggregation asks whether every sibling is
+ * closed, and on those two paths this one is not known to be -- running it would
+ * either answer "not yet" pointlessly or, worse, re-invoke a parent on the strength
+ * of an issue that is still open.
  */
 async function closeIssueAndDispatch(
   a: z.infer<typeof ISSUE_NUMBER_ARG_SCHEMA>,
@@ -667,15 +698,23 @@ async function closeIssueAndDispatch(
   const closed = closeIssue(a);
   const num = a[ISSUE_NUMBER_ARG];
 
-  if (!closed) {
+  if (closed !== "closed") {
     // Success, stated as what happened rather than as what was declined. It says
     // the close was requested because an agent that believed it had closed the
     // issue would go on to tell a person so -- the honest half of the old refusal,
     // kept, with the part that read as a failure to work around removed.
+    //
+    // The unread state is its own sentence, because "asked to close it" would be a
+    // claim about an issue nobody read: the comment on the thread says the read
+    // failed, and so does this.
     return JSON.stringify({
       ok: true,
       close_requested: num,
-      note: "The issue's author was asked on the thread to close it.",
+      close_request_state: closed,
+      note:
+        closed === "asked"
+          ? "The issue's author was asked on the thread to close it."
+          : "Whether the issue is still open could not be read; the comment on the thread says so.",
     });
   }
 
@@ -733,15 +772,24 @@ export async function closeParentAndReport(
       await closeIssueAndDispatch({ [ISSUE_NUMBER_ARG]: parentIssue }, { continuesChain: true }),
     ) as {
       close_requested?: number;
+      close_request_state?: Exclude<CloseOutcome, "closed">;
     };
     if (outcome.close_requested !== undefined) {
+      // Which of the two the thread says, not one sentence for both: the author was
+      // asked only when the issue was read as open, and on the other path nobody
+      // knows whether there was anything to close (#1054).
+      const asked = outcome.close_request_state !== "state-unreadable";
       return JSON.stringify({
         merged: true,
         closed_issue: null,
         parent_issue: parentIssue,
         parent_outcome: "close-requested",
         ...extra,
-        note: `The pull request merged. Issue #${parentIssue} was opened by a person, so it was not closed -- they have been asked on the thread to close it. Nothing further is needed from you.`,
+        note: `The pull request merged. Issue #${parentIssue} was opened by a person, so it was not closed -- ${
+          asked
+            ? "they have been asked on the thread to close it"
+            : "whether it is still open could not be read, and the comment on the thread says so"
+        }. Nothing further is needed from you.`,
       });
     }
     return JSON.stringify({
diff --git a/src/entrypoints/tools/mcp/mcp.test.ts b/src/entrypoints/tools/mcp/mcp.test.ts
index 47ff902e7..a4fdb627c 100644
--- a/src/entrypoints/tools/mcp/mcp.test.ts
+++ b/src/entrypoints/tools/mcp/mcp.test.ts
@@ -3263,6 +3263,62 @@ describe("mcp/github.ts", () => {
       }
     });
 
+    /**
+     * #1054, the other half: the duplicate's reply said what was going to happen.
+     *
+     * The comment posted for a second filing ended "the run on this issue will read it",
+     * written before the dispatch was attempted and never corrected — so when the
+     * dispatch failed, the thread went on promising a run that never started, and the
+     * failure notice that followed contradicted it. It says only what happened now, which
+     * is also why a failed dispatch needs no correction: there is no claim to take back.
+     */
+    test("a duplicate report promises no run, so a failed dispatch leaves nothing to correct", async () => {
+      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-nostart-"));
+      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
+      const log = join(dir, "gh.log");
+      try {
+        const r = await sendRequest(
+          "github.ts",
+          {
+            jsonrpc: "2.0", id: 55, method: "tools/call",
+            params: { name: "create_root_issue", arguments: { title: "Search server reports nothing", body: "Seen again on main." } },
+          },
+          {
+            ...fakeGhSeam(),
+            NUMBER: "21",
+            NOTIFY: "octocat",
+            ATOMATON_MACHINERY_ROOT: configDir,
+            FAKE_GH_LOG: log,
+            FAKE_GH_RESPONSES: JSON.stringify([
+              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
+              { match: ["api", "issues/644/comments", "POST"], stdout: "901" },
+              { match: ["api", "issues/644/comments"], stdout: JSON.stringify([{ id: 901, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
+              { match: ["api", "issues/644"], stdout: JSON.stringify({ state: "open" }) },
+              // The dispatch itself is refused: nothing was ever started on #644.
+              { match: ["workflow", "run"], code: 1, stdout: "HTTP 422: Validation Failed" },
+            ]),
+          },
+        );
+        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
+        const parsed = JSON.parse(r.result.content[0].text) as { auto_start?: { outcome: string; note?: string } };
+        expect(parsed.auto_start?.outcome, "the fixture refuses the dispatch").not.toBe("dispatched");
+
+        const posted = callsIn(log)
+          .filter((argv) => argv[0] === "api" && argv.includes("POST"))
+          .map((argv) => argv[argv.indexOf("-f") + 1] ?? "");
+        const duplicate = posted.find((body) => body.includes("Seen again on main.")) ?? "";
+        expect(duplicate, "the second report is still posted").not.toBe("");
+        // The claim that had to be corrected. Nothing here says what a run will do.
+        expect(duplicate).not.toMatch(/\bwill\b/);
+        // The failure is reported where the filing agent reads it, so the comment on the
+        // thread is not the only account of what happened.
+        expect(parsed.auto_start?.note).toContain("GitHub did not accept the start");
+      } finally {
+        removeTemp(dir);
+        removeTemp(configDir);
+      }
+    });
+
     /**
      * #972: the re-post is the machinery's comment, and the body in it is the agent's
      * text.
@@ -4326,6 +4382,109 @@ describe("mcp/github.ts", () => {
       }
     }, 30_000);
 
+    /**
+     * The other half of #1054, on the path `merge_pr` owns.
+     *
+     * `closeIssue` asks a person to close the issue a merge delivered. It did that
+     * without reading the issue first, so a parent a person had already closed between
+     * the merge's own read and this one got a comment asking them to close something
+     * already closed. It reads the state now, and where the request would have gone the
+     * thread gets nothing at all: on this path the comment IS the request.
+     *
+     * The two state reads are answered in order — open for the hand-off decision, closed
+     * for the close — because that is the race this is for.
+     */
+    test("merge_pr's close asks nobody to close a parent issue that is already closed", async () => {
+      const dir = mkdtempSync(join(tmpdir(), "atomaton-close-already-"));
+      const ghLog = join(dir, "gh.log");
+      const configDir = makeConfigDir({ merge: { policy: "auto" } });
+      try {
+        const r = await sendRequest(
+          "github.ts",
+          { jsonrpc: "2.0", id: 49, method: "tools/call", params: { name: "merge_pr", arguments: {} } },
+          {
+            ...fakeGhSeam(),
+            GITHUB_REPOSITORY: "owner/repo",
+            TYPE: "pr",
+            NUMBER: "802",
+            ATOMATON_MACHINERY_ROOT: configDir,
+            FAKE_GH_LOG: ghLog,
+            FAKE_GH_RESPONSES: JSON.stringify([
+              // First, for the reason the test above gives: a GraphQL query's own text
+              // carries "issue" and "close", so a later `gh issue close` rule swallows it.
+              {
+                match: ["graphql"],
+                stdout: JSON.stringify({
+                  data: {
+                    repository: {
+                      issueOrPullRequest: {
+                        __typename: "Issue",
+                        parent: { number: 250, title: "the parent", state: "OPEN" },
+                        subIssues: { nodes: [] },
+                        closedByPullRequestsReferences: {
+                          nodes: [{ number: 802, title: "Deliver #300", state: "MERGED", merged: true, body: "" }],
+                        },
+                        timelineItems: { nodes: [] },
+                      },
+                    },
+                  },
+                }),
+              },
+              {
+                match: ["pr", "view", "802", "isDraft,author"],
+                stdout: JSON.stringify({
+                  isDraft: false,
+                  author: { is_bot: true, login: "engineer" },
+                  state: "OPEN",
+                  headRefOid: "abc123",
+                  headRefName: "atomaton/issue-300",
+                  baseRefName: "atomaton/issue-300",
+                  title: "Deliver #300",
+                  labels: [],
+                }),
+              },
+              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
+              {
+                match: ["commits/abc123/check-runs"],
+                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }] }),
+              },
+              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
+              { match: ["rules/branches/atomaton/issue-300"], stdout: "[]" },
+              { match: ["pulls/802/files"], stdout: "" },
+              { match: ["pr", "merge", "802"], stdout: "" },
+              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
+              { match: ["pr", "view", "802", "body"], stdout: JSON.stringify({ body: "<!-- atomaton:parent-issue=300 -->\n" }) },
+              // resolveNotify's own lookup, which asks the same URL with a `--jq`.
+              { match: ["api", "--jq"], stdout: JSON.stringify({ body: "", login: "alice", type: "User" }) },
+              // The hand-off's read: open, so the merge goes on to close #300 itself.
+              { match: ["api", "repos/owner/repo/issues/300"], attempt: 1, stdout: JSON.stringify({ state: "open" }) },
+              // The close's own read, a moment later: a person closed it in between.
+              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
+              { match: ["issue", "view", "300"], stdout: JSON.stringify({ author: { is_bot: false, login: "alice" } }) },
+              // Deliberately answered, rather than left to fail: the assertion below is
+              // what should catch a request posted here, not a fixture with no rule.
+              { match: ["issue", "comment", "300", "--repo"], stdout: "" },
+            ]),
+          },
+        );
+        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
+        const parsed = JSON.parse(r.result.content[0].text) as { merged: boolean; parent_outcome: string };
+        // Closed is what it is: the issue is closed, so the merge's hand-off reports that
+        // rather than "close-requested", which nobody asked for.
+        expect(parsed).toMatchObject({ merged: true, parent_outcome: "closed" });
+
+        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
+        expect(calls.some((c) => c[0] === "issue" && c[1] === "close" && c[2] === "300")).toBe(false);
+        expect(
+          calls.some((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "300"),
+          "a closed issue is not asked to be closed",
+        ).toBe(false);
+      } finally {
+        removeTemp(dir);
+        rmSync(configDir, { recursive: true, force: true });
+      }
+    }, 30_000);
+
     /**
      * GitHub allows ten code searches a minute, and a 429 names its own wait. Thirty
      * recorded failures were that, each one costing an iteration to learn something the
@@ -4749,8 +4908,11 @@ describe("mcp/github.ts", () => {
           FAKE_GH_RESPONSES: JSON.stringify([
             // A person opened it, so the tool asks rather than closes.
             { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
-            // resolveNotify reads the issue's own body and author.
-            { match: ["api"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+            // resolveNotify reads the issue's own body and author, with a `--jq` of its own.
+            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+            // And the state read that decides what the comment may say about closing
+            // (#1054): the same URL as the lookup above, without the `--jq`.
+            { match: ["api"], stdout: JSON.stringify({ state: "open" }) },
             { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-777" },
           ]),
         },
@@ -4776,6 +4938,114 @@ describe("mcp/github.ts", () => {
       removeTemp(dir);
     }
   });
+  /**
+   * #1054: the close request was written without reading the issue's state.
+   *
+   * A person who had already closed the issue by hand — because it was done, or
+   * because they had decided not to do it — was then asked on the thread to close
+   * it. Both halves of the answer below are what the fix owes: the request is not
+   * written, and the confirmed state is stated instead, so a reader can tell this
+   * apart from a request that never arrived.
+   */
+  test("request_close_issue on a person's already-closed issue asks for nothing and says so", async () => {
+    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-already-closed-"));
+    const log = join(dir, "gh.log");
+    try {
+      const r = await sendRequest(
+        "atomaton.ts",
+        {
+          jsonrpc: "2.0", id: 27, method: "tools/call",
+          params: {
+            name: "request_close_issue",
+            arguments: { summary: "The work is delivered. It landed in #123." },
+          },
+        },
+        {
+          ...fakeGhSeam(),
+          NUMBER: "12",
+          ATOMATON_RUN_DIR: dir,
+          FAKE_GH_LOG: log,
+          FAKE_GH_RESPONSES: JSON.stringify([
+            { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
+            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+            // The state read: a person closed it themselves before this run concluded.
+            { match: ["api"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
+            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-778" },
+            // The gate's parent read: #12 is under nothing, so the conclusion stops
+            // there rather than waiting on an aggregation nobody asked for.
+            { match: ["graphql", "parent{number}"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
+          ]),
+        },
+      );
+      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
+
+      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
+      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "a closed issue is not closed again").toBe(false);
+      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
+      const body = comment?.join(" ") ?? "";
+      expect(body, "the request is what #1054 reported").not.toContain("please close it yourself");
+      expect(body).toContain("This issue is already closed");
+      // The conclusion itself is still posted: it is the run's report, and the reason
+      // the reader has anything to judge.
+      expect(body).toContain("It landed in #123.");
+      // Still an ending, so nothing reads the thread as waiting on an agent.
+      expect(readers.ending(body)).toBe("returned");
+    } finally {
+      removeTemp(dir);
+    }
+  });
+
+  /**
+   * The third answer, and the one that must not be silence.
+   *
+   * A state nobody could read is not evidence that the issue is open. Asking anyway is
+   * the sentence #1054 is about, and posting nothing about it is worse than either: the
+   * reader cannot tell a request they never got from one that was never written. So the
+   * comment says the read failed, carries what came back, and asks for nothing.
+   */
+  test("request_close_issue says the state could not be read instead of asking to close", async () => {
+    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-state-unread-"));
+    const log = join(dir, "gh.log");
+    try {
+      const r = await sendRequest(
+        "atomaton.ts",
+        {
+          jsonrpc: "2.0", id: 28, method: "tools/call",
+          params: {
+            name: "request_close_issue",
+            arguments: { summary: "The work is delivered. It landed in #123." },
+          },
+        },
+        {
+          ...fakeGhSeam(),
+          NUMBER: "12",
+          ATOMATON_RUN_DIR: dir,
+          FAKE_GH_LOG: log,
+          // No rule answers the state read (`gh api repos/owner/repo/issues/12`, without
+          // the notify lookup's `--jq`), so the fake exits 1 and the read fails.
+          FAKE_GH_RESPONSES: JSON.stringify([
+            { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
+            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-779" },
+          ]),
+        },
+      );
+      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
+      expect(r.result._meta).toEqual({ session_ends: true });
+
+      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
+      expect(calls.some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
+      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
+      const body = comment?.join(" ") ?? "";
+      expect(body, "the request is a claim about a state nobody read").not.toContain("please close it yourself");
+      expect(body).toContain("Whether this issue is still open could not be read");
+      // What came back is quoted, so the reader is not told "something failed".
+      expect(body).toContain("no matching rule");
+      expect(body).toContain("It landed in #123.");
+    } finally {
+      removeTemp(dir);
+    }
+  });
 
   test("list_issues accepts a bare string for labels", async () => {
     const dir = mkdtempSync(join(tmpdir(), "atomaton-list-issues-labels-"));
diff --git a/tests/e2e/request-close-issue.e2e.test.ts b/tests/e2e/request-close-issue.e2e.test.ts
index cfe3f780e..76ca654d8 100644
--- a/tests/e2e/request-close-issue.e2e.test.ts
+++ b/tests/e2e/request-close-issue.e2e.test.ts
@@ -34,7 +34,10 @@ describe.skipIf(!atomaAvailable)("E2E: real atoma binary + real mcp/atomaton.ts"
       // concludeIssue: `gh issue view 99 --repo ... --json author`
       { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
       // resolveNotify: `gh api repos/.../issues/99 --jq ...`
-      { match: ["issues/99"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+      { match: ["issues/99", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
+      // And the state read that decides what the comment may say about closing (#1054):
+      // the same URL, without the `--jq`.
+      { match: ["issues/99"], stdout: JSON.stringify({ state: "open" }) },
       { match: ["issue", "comment"] },
     ]);
 

From ad42742f61dd1f8498a779625938a6311f3b21ae Mon Sep 17 00:00:00 2001
From: atomaton-engineer <atomaton-engineer@users.noreply.github.com>
Date: Tue, 8 Dec 2026 03:47:53 +0000
Subject: [PATCH 8/8] Say the current policy in the read's comment, not the old
 one

The comment above the read still described the behaviour this branch removed --
"it logs the failure AND says so on the issue below" -- which is what #1047 was
about, and would have invited the next change to restore it. It now says why the
read is made here rather than through `mostRecentAgentOn`: that one folds a
failed read into `""` for callers that must not fail a dispatch, and this
caller's answer is posted on the issue.
---
 .../machinery/resolve-resume-agent.ts         | 21 +++++++++----------
 1 file changed, 10 insertions(+), 11 deletions(-)

diff --git a/src/entrypoints/machinery/resolve-resume-agent.ts b/src/entrypoints/machinery/resolve-resume-agent.ts
index 0dfed68f6..b3b649609 100644
--- a/src/entrypoints/machinery/resolve-resume-agent.ts
+++ b/src/entrypoints/machinery/resolve-resume-agent.ts
@@ -44,13 +44,13 @@ export { mostRecentAgent, mostRecentAgentOn };
 /**
  * What `/resume` should continue, or that the thread could not be read at all.
  *
- * `mostRecentAgent`'s `""` is "nobody ran here", and the `catch` below used to answer the
- * same `""` for a read that never happened. This script POSTS the first answer on the
- * issue, so a thread nobody read was reported as a confirmed "no previous run" (#1047).
- * The shape is `work-tree.ts`'s `LastEnding`: a union rather than a value with a flag
- * beside it, so a caller cannot reach the answer without saying whether there was one to
- * read, and a failure carries the same `could not read the thread on #N` wording that
- * one grep finds in both.
+ * `mostRecentAgent`'s `""` is "nobody ran here"; a read that never happened used to arrive
+ * as the same `""`, and this script POSTS that answer on the issue — so a thread nobody
+ * read was reported as a confirmed "no previous run" (#1047). The shape is
+ * `work-tree.ts`'s `LastEnding`: a union rather than a value with a flag beside it, so a
+ * caller cannot reach the answer without saying whether there was one to read, and a
+ * failure carries the same `could not read the thread on #N` wording that one grep finds
+ * in both.
  */
 type ResumeTarget =
   | { readonly readable: true; readonly agent: string }
@@ -66,10 +66,9 @@ function main(): void {
   const repo = process.env.GITHUB_REPOSITORY ?? "";
   // The same read `/resume`'s sibling callers make, through `commentBodies` — the
   // pages past the first are split there, so a long thread names its agent instead of
-  // throwing. This caller's policy differs from `mostRecentAgentOn`'s on purpose: it
-  // logs the failure AND says so on the issue below, rather than answering "" silently.
-  // That is why it reads the failure as itself instead of through `mostRecentAgentOn`,
-  // which folds both into "nobody to start" for callers that must not fail a dispatch.
+  // throwing. Read here rather than through `mostRecentAgentOn`, which folds a failed
+  // read into "" for callers that must not fail a dispatch: this caller's answer can be
+  // posted on the issue, so the fold would publish a fact nobody read (#1047).
   const target = resumeTarget(repo, values.number);
 
   if (!target.readable) {
