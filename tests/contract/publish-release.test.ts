import { afterEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { ADOPT_MARK } from "../../src/domain/machinery/release-mark.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/**
 * publish-release.test.ts — the last step of a publish, run rather than read: which
 * releases are marked for adoption, and what a refused `gh release create` means.
 *
 * The build is stubbed out. `bun -e` is real, so the mark is the one
 * `release-mark.ts` spells.
 */
const SCRIPT = resolve(".github/atomaton/scripts/publish-release.sh");

const temps: string[] = [];
afterEach(() => {
  for (const dir of temps.splice(0)) rmSync(dir, { recursive: true, force: true });
});

interface Options {
  /** The message of the commit that declares the version. */
  declaration?: string;
  /** Whether `gh release create` succeeds. */
  creates?: boolean;
  /** What `gh release view --json isDraft` answers after a refused create; unset, there is no release. */
  isDraft?: "true" | "false";
  /** `docs/setup/upgrade-notes.md` as the previous release had it, and as this one does. */
  upgradeNotes?: { previous?: string; current: string };
}

/** A shallow checkout of a tag, the way the deploy job has it, and one publish in it. */
function publish(options: Options = {}) {
  const root = mkdtempSync(join(tmpdir(), "atomaton-publish-release-"));
  temps.push(root);
  const source = join(root, "source");
  const work = join(root, "work");
  const log = join(root, "create.json");
  const git = (cwd: string, ...args: string[]) => {
    const done = spawnSync("git", ["-c", "user.name=x", "-c", "user.email=x@example.com", ...args], {
      cwd,
      encoding: "utf8",
      env: hermeticEnv(),
    });
    if (done.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${done.stderr}`);
  };
  const write = (path: string, content: string, mode = 0o644) => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content, { mode });
  };
  const manifest = (description: string) => `{\n  "description": "${description}",\n  "version": "1.2.3"\n}\n`;

  git(root, "init", "-q", "-b", "main", "source");
  write(join(source, "package.json"), '{\n  "description": "a",\n  "version": "1.2.2"\n}\n');
  write(join(source, ".github/atomaton/scripts/check-live-tools.sh"), "mkdir -p dist/.github\n");
  write(join(source, "src/domain/machinery/release-mark.ts"), readFileSync("src/domain/machinery/release-mark.ts", "utf8"));
  const notes = join(source, "docs/setup/upgrade-notes.md");
  if (options.upgradeNotes?.previous) write(notes, options.upgradeNotes.previous);
  git(source, "add", "-A");
  git(source, "commit", "-qm", "before");
  git(source, "tag", "v1.2.2");
  if (options.upgradeNotes) write(notes, options.upgradeNotes.current);
  git(source, "add", "-A");
  write(join(source, "package.json"), manifest("a"));
  git(source, "commit", "-qam", options.declaration ?? "release: v1.2.3");
  // A later change to the file that leaves the version alone.
  write(join(source, "package.json"), manifest("b"));
  git(source, "commit", "-qam", "a dependency change");
  git(source, "tag", "v1.2.3");
  git(root, "clone", "-q", "--depth", "1", "--branch", "v1.2.3", `file://${source}`, "work");

  write(join(root, "bin/gh"), `#!/usr/bin/env bash
if [ "$1 $2" = "release create" ]; then
  : > ${JSON.stringify(join(root, "tried"))}
  printf '%s\\0' "$@" > ${JSON.stringify(log)}
  exit ${options.creates === false ? 1 : 0}
fi
[ -e ${JSON.stringify(join(root, "tried"))} ] || exit 1
${options.isDraft ? `echo ${options.isDraft}` : "exit 1"}
`, 0o755);
  write(join(root, "bin/bun"), `#!/usr/bin/env bash
[ "$1" = "-e" ] && exec ${JSON.stringify(process.execPath)} "$@"
exit 0
`, 0o755);
  for (const tool of ["zip", "unzip"]) write(join(root, "bin", tool), "#!/usr/bin/env bash\n", 0o755);

  const run = spawnSync("bash", [SCRIPT], {
    cwd: work,
    encoding: "utf8",
    env: { ...hermeticEnv(), PATH: `${join(root, "bin")}:${process.env.PATH ?? ""}` },
  });
  const argv = readFileSync(log, "utf8").split("\0").slice(0, -1);
  return { run, argv, output: `${run.stdout}${run.stderr}` };
}

describe("a release marked for prompt adoption", () => {
  test("the trailer on the commit that declared the version adds the mark beside the generated notes", () => {
    const r = publish({ declaration: "release: v1.2.3\n\nAtomaton-Adopt: true" });
    expect(r.run.status, r.output).toBe(0);
    expect(r.argv).toContain("--generate-notes");
    expect(r.argv.slice(r.argv.indexOf("--notes"))).toEqual(["--notes", ADOPT_MARK]);
  });

  test("without the trailer no notes are passed", () => {
    const r = publish();
    expect(r.run.status, r.output).toBe(0);
    expect(r.argv).toContain("--generate-notes");
    expect(r.argv).not.toContain("--notes");
  });
});

describe("the upgrade notes", () => {
  test("lead the generated notes of the first release that has them, under the adopt mark", () => {
    const r = publish({
      declaration: "release: v1.2.3\n\nAtomaton-Adopt: true",
      upgradeNotes: { previous: "old steps\n", current: "new steps\n" },
    });
    expect(r.run.status, r.output).toBe(0);
    expect(r.argv.slice(r.argv.indexOf("--notes"))).toEqual(["--notes", `${ADOPT_MARK}\n\nnew steps`]);
    expect(r.argv).toContain("--generate-notes");
  });

  test("are not repeated by a release that did not change them", () => {
    const r = publish({ upgradeNotes: { previous: "old steps\n", current: "old steps\n" } });
    expect(r.run.status, r.output).toBe(0);
    expect(r.argv).not.toContain("--notes");
  });
});

describe("a refused `gh release create`", () => {
  test("succeeds when the tag's release is published: another run got there first", () => {
    const r = publish({ creates: false, isDraft: "false" });
    expect(r.run.status, r.output).toBe(0);
    expect(r.output).toContain("published by another run");
  });

  test("fails when only a draft exists", () => {
    expect(publish({ creates: false, isDraft: "true" }).run.status).toBe(1);
  });

  test("fails when there is no release", () => {
    expect(publish({ creates: false }).run.status).toBe(1);
  });
});
