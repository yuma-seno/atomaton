p='src/entrypoints/machinery/lib/atomaton-data.ts'
s=open(p).read()
def sub(old,new,count=1):
    global s
    assert s.count(old)==count,(old,s.count(old))
    s=s.replace(old,new)

start=s.index("/**\n * Writes `content` to `targetPath` on the `atomaton-data` branch")
end=s.index("/**\n * Preserve a session before recovery")
new='''/**
 * How often a push to `atomaton-data` is tried. Every rejected round means another writer's
 * push landed, so this many writers at once all get through.
 */
const PUSH_ATTEMPTS = 10;

/** Random, so writers rejected by the same push do not all come back at the same instant. */
function pushBackoff(attempt: number): void {
  if (attempt < PUSH_ATTEMPTS) Bun.sleepSync(Math.random() * Math.min(attempt, 5) * 1000);
}

/** What one commit on `atomaton-data` changes. Paths are relative to the branch's root. */
export interface DataChanges {
  writes?: readonly { path: string; content: string }[];
  /** A path that is already gone is not an error. */
  deletes?: readonly string[];
}

/**
 * Applies `changes` to the `atomaton-data` branch as ONE commit and pushes it, retrying
 * on push races (parallel jobs each write their own paths, but all push to the SAME
 * branch, so a race is expected, not exceptional). A retry applies the same changes to
 * the new tip, so a caller that rewrites a file from what it read must be that file's
 * only writer.
 *
 * Uses a separate git worktree (unlike `restoreSession`, which is a safe
 * read-only `git show`) so the CURRENT checkout/branch -- which may hold the
 * agent's own real, possibly-uncommitted code changes at this point in the
 * job -- is never disturbed.
 *
 * Undefined when the changes are pushed (or the branch already matched them). Otherwise
 * why they were not, the shape `saveAsOnlyCommit` answers with and for the same reason:
 * the caller's notice has to be able to say what failed. The reason is bounded to git's
 * own stderr: no file content and no credential travels either way.
 */
export function commitDataChanges(changes: DataChanges, commitMessage: string): string | undefined {
  const exists = () => gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH).code === 0;
  if (!exists()) {
    gitRun("config", "user.email", "action@github.com");
    gitRun("config", "user.name", "GitHub Actions");
    // 4b825dc6... is Git's canonical empty-tree SHA (never changes).
    const commit = gitRun("commit-tree", "4b825dc642cb6eb9a060e54bf8d69288fbee4904", "-m", `init: ${DATA_BRANCH} session store`).stdout;
    const created = gitRun("push", "origin", `${commit}:refs/heads/${DATA_BRANCH}`);
    // Another first writer may have created it in between, which is as good.
    if (created.code !== 0 && !exists()) {
      return `could not create ${DATA_BRANCH}: ${created.stderr || created.stdout || "(no output)"}`;
    }
  }

  const fetched = gitRun("fetch", "origin", DATA_BRANCH);
  if (fetched.code !== 0) {
    return `could not fetch ${DATA_BRANCH}: ${fetched.stderr || fetched.stdout || "(no output)"}`;
  }
  const worktreeDir = mkdtempSync(join(tmpdir(), "atomaton-data-wt-"));
  const added = gitRun("worktree", "add", worktreeDir, `origin/${DATA_BRANCH}`);
  if (added.code !== 0) {
    discardWorktree(worktreeDir);
    return `could not check out ${DATA_BRANCH}: ${added.stderr || added.stdout || "(no output)"}`;
  }

  let why: string | undefined;
  try {
    gitIn(worktreeDir, "config", "user.email", "action@github.com");
    gitIn(worktreeDir, "config", "user.name", "GitHub Actions");

    for (let attempt = 1; attempt <= PUSH_ATTEMPTS; attempt++) {
      gitIn(worktreeDir, "fetch", "origin", DATA_BRANCH);
      gitIn(worktreeDir, "reset", "--hard", `origin/${DATA_BRANCH}`);

      for (const { path, content } of changes.writes ?? []) {
        const fullTarget = join(worktreeDir, path);
        mkdirSync(dirname(fullTarget), { recursive: true });
        writeFileSync(fullTarget, content);
        gitIn(worktreeDir, "add", "--", path);
      }
      for (const path of changes.deletes ?? []) {
        gitIn(worktreeDir, "rm", "--quiet", "--ignore-unmatch", "--", path);
      }

      if (gitIn(worktreeDir, "diff", "--cached", "--quiet").code === 0) {
        return undefined;
      }

      gitIn(worktreeDir, "commit", "-m", commitMessage);

      const pushed = gitIn(worktreeDir, "push", "origin", `HEAD:${DATA_BRANCH}`);
      if (pushed.code === 0) {
        return undefined;
      }
      why = `could not push to ${DATA_BRANCH}: ${pushed.stderr || pushed.stdout || "(no output)"}`;

      console.error(`Push attempt ${attempt} failed (concurrent push) -- resetting and retrying with a fresh pull...`);
      pushBackoff(attempt);
    }
  } finally {
    discardWorktree(worktreeDir);
  }

  return why ?? `could not commit to ${DATA_BRANCH}`;
}

/** `commitDataChanges` for one session file. */
export function saveSession(targetPath: string, content: string, commitMessage: string): string | undefined {
  return commitDataChanges({ writes: [{ path: targetPath, content }] }, commitMessage);
}

'''
s=s[:start]+new+s[end:]
sub("for (let attempt = 1; attempt <= 5; attempt++) {","for (let attempt = 1; attempt <= PUSH_ATTEMPTS; attempt++) {",2)
sub("Bun.sleepSync(attempt * 2000);","pushBackoff(attempt);",2)
s=s.replace("`saveSession` checks out a worktree because","`commitDataChanges` checks out a worktree because")
s=s.replace("the same two lines `saveSession` runs before","the same two lines `commitDataChanges` runs before")
s=s.replace("The retry loop is `saveSession`'s, for","The retry loop is `commitDataChanges`'s, for")
open(p,'w').write(s)
