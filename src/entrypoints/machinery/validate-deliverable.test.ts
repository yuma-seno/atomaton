/**
 * validate-deliverable.test.ts — the two pieces of that script that are decisions
 * rather than plumbing: reading a verdict out of `atoma validate`'s output, and
 * choosing whose release's rules judge the tree under review.
 *
 * The rest of the script is filesystem and a subprocess, and the rules themselves
 * are tested in `domain/deliverable-integrity.test.ts`.
 */
import { afterAll, describe, expect, test } from "bun:test";
import { chmodSync, mkdirSync, statSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import {
  CannotCheck,
  DECLARATION_IN_RELEASE,
  collect,
  downloadAtoma,
  pinnedAtoma,
  declarationFor,
  declarationFromRelease,
  definitionsToValidate,
  treeVersion,
  validateAgentDefinition,
  validatorProblems,
} from "./validate-deliverable.ts";
import { hermeticEnv } from "./testing/harness.ts";
import { MODELS_MISSING_MESSAGE } from "../../adapters/runner/models.ts";
import { DEPLOYED_CONFIG_DECLARATION, configDeclaration } from "../../domain/delivery/deliverable-integrity.ts";

describe("validatorProblems", () => {
  // Shaped like the real thing: `application/validator.rs` prints a ✓ line per
  // thing that was fine to stdout, then a header and one ✗ line per error to
  // stderr.
  const output = [
    "✓ Agent definition parsed: engineer",
    "✓ Tools file parsed: 6 server(s) defined",
    "  ✓ mcp_servers 'acme' found in tools file",
    "",
    "Validation failed with 2 error(s):",
    "  ✗ mcp_servers 'shell': not found in tools file \"tools.yaml\"",
    "  ✗ knows_about 'reviewer': definition file not found at \"reviewer.md\"",
  ].join("\n");

  test("takes the errors and nothing else", () => {
    expect(validatorProblems(output)).toEqual([
      "mcp_servers 'shell': not found in tools file \"tools.yaml\"",
      "knows_about 'reviewer': definition file not found at \"reviewer.md\"",
    ]);
  });

  // A passing run says so and lists what it checked. None of that is a problem.
  test("a successful validation yields nothing", () => {
    expect(validatorProblems("✓ Agent definition parsed: engineer\n\nValidation passed.")).toEqual([]);
  });

  test("output with no errors at all yields nothing", () => {
    expect(validatorProblems("")).toEqual([]);
  });

  // Windows line endings, because the file this reads is a subprocess's output and
  // nothing guarantees which the host produced.
  test("reads CRLF output", () => {
    expect(validatorProblems("  ✗ one\r\n  ✗ two\r\n")).toEqual(["one", "two"]);
  });
});

/** Temp trees this file made, removed in one place rather than at every call site. */
const MADE: string[] = [];
afterAll(() => {
  for (const dir of MADE) rmSync(dir, { recursive: true, force: true });
});

/** A tree that says which release it is — or one that says nothing, or says nonsense. */
function tree(manifest: string | undefined): string {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-tree-version-"));
  MADE.push(dir);
  if (manifest !== undefined) {
    const path = join(dir, ".github", "atomaton-release.json");
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, manifest);
  }
  return dir;
}

/** A release asset as `releaseFiles` hands it over: its manifest and its members. */
function asset(tag: string, declaration?: unknown, manifestVersion = tag) {
  const files = new Map<string, string>();
  if (declaration !== undefined) {
    files.set(DECLARATION_IN_RELEASE, typeof declaration === "string" ? declaration : JSON.stringify(declaration));
  }
  return { manifest: { version: manifestVersion }, files };
}

/**
 * Which release's rules judge the tree, and how that is decided.
 *
 * The whole point of the mechanism is that the tree's own word is only which version it
 * is: these are the ways a tree or an asset can say something the release it names does
 * not, and each has to end in "cannot check" rather than in a verdict.
 */
describe("whose rules judge the tree", () => {
  test("a tree's version comes from its own release manifest", () => {
    expect(treeVersion(tree(JSON.stringify({ version: "v1.2.3", files: [] })))).toEqual({ version: "v1.2.3" });
  });

  test("a tree with no manifest cannot say which release it is", () => {
    const read = treeVersion(tree(undefined));
    expect("why" in read && read.why).toContain("is missing");
  });

  test("a manifest that is not JSON, or names no version, is refused", () => {
    for (const manifest of ["{", JSON.stringify({ files: [] }), JSON.stringify({ version: "  " })]) {
      expect("why" in treeVersion(tree(manifest)), manifest).toBe(true);
    }
  });

  // The ordinary pull request: the tree is this release, so the rules are this code's
  // and nothing is downloaded. The fetch throws to prove it was not reached.
  test("a tree of the deployed version is judged by this script's own rules, unfetched", () => {
    const judged = declarationFor(tree(JSON.stringify({ version: "v0.0.0" })), "v0.0.0", () => {
      throw new Error("the same-version path must not reach the network");
    });
    expect(judged).toEqual({ declaration: DEPLOYED_CONFIG_DECLARATION });
  });

  // The update pull request: another version's tree gets that version's declaration.
  test("a tree of another version is judged by that release's declaration", () => {
    const fetched: string[] = [];
    const judged = declarationFor(
      tree(JSON.stringify({ version: "v99.0.0" })),
      "v0.38.0",
      (tag) => {
        fetched.push(tag);
        return { declaration: { ...configDeclaration(tag), version: tag } };
      },
    );
    expect(fetched).toEqual(["v99.0.0"]);
    expect("declaration" in judged && judged.declaration.version).toBe("v99.0.0");
  });

  test("a tree that cannot say which release it is cannot be checked, and fetches nothing", () => {
    const judged = declarationFor(tree(undefined), "v0.38.0", () => {
      throw new Error("a tree with no version must not reach the network");
    });
    expect("why" in judged && judged.why).toContain("is missing");
  });

  test("an asset whose manifest is not the tag it was downloaded by is refused", () => {
    const read = declarationFromRelease("v99.0.0", asset("v99.0.0", configDeclaration("v99.0.0"), "v98.0.0"));
    expect("why" in read && read.why).toContain("says it is v98.0.0");
  });

  // Every release before the mechanism existed is this case: the asset is real, the
  // declaration is not in it, and the honest answer is that the rules are unknown.
  test("an asset that carries no declaration is refused", () => {
    for (const read of [
      declarationFromRelease("v99.0.0", asset("v99.0.0")),
      declarationFromRelease("v99.0.0", { why: "no such release" }),
    ]) {
      expect("why" in read).toBe(true);
    }
  });

  test("a declaration that is not one, or names another release, is refused", () => {
    for (const declaration of ["{", "{}", JSON.stringify({ version: "v99.0.0" }), configDeclaration("v98.0.0")]) {
      expect("why" in declarationFromRelease("v99.0.0", asset("v99.0.0", declaration)), String(declaration)).toBe(true);
    }
  });

  test("an asset that is the tag's own declaration is used", () => {
    const declaration = { ...configDeclaration("v99.0.0"), version: "v99.0.0" };
    const read = declarationFromRelease("v99.0.0", asset("v99.0.0", declaration));
    expect(read).toEqual({ declaration });
  });
});

/**
 * The download itself: a tag whose asset cannot be got is "cannot check".
 *
 * `declarationFor` with no injected fetch goes through `lib/release-files.ts` to `gh`,
 * which is the one step between "the tree names a version" and "the rules for it". A
 * release that is not there — an update pull request against a tag this repository has
 * not published, or a typo in the tree's manifest — must not fall back to this script's
 * own rules, which is what the fake answers here.
 */
describe("a release that cannot be downloaded", () => {
  test("ends the check rather than judging by the wrong rules", () => {
    const dir = tree(JSON.stringify({ version: "v99.0.0" }));
    const fake = join(dir, "fake-gh.ts");
    writeFileSync(fake, 'console.error("release not found");\nprocess.exit(1);\n');
    const before = process.env.ATOMATON_FAKE_GH;
    process.env.ATOMATON_FAKE_GH = fake;
    try {
      const judged = declarationFor(dir, "v0.38.0");
      expect("why" in judged && judged.why).toBeTruthy();
    } finally {
      if (before === undefined) delete process.env.ATOMATON_FAKE_GH;
      else process.env.ATOMATON_FAKE_GH = before;
    }
  });
});

describe("validateAgentDefinition with a skills tree", () => {
  /** An `atoma` that records its arguments and answers with the given stderr and exit code. */
  function stubAtoma(exitCode: number, stderr: string): { bin: string; args: string } {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stub-atoma-"));
    MADE.push(dir);
    const bin = join(dir, "atoma");
    const args = join(dir, "args");
    writeFileSync(bin, `#!/bin/sh\necho "$@" > '${args}'\necho '${stderr}' >&2\nexit ${exitCode}\n`);
    chmodSync(bin, 0o755);
    return { bin, args };
  }

  test("hands the skills directory to atoma validate", () => {
    const { bin, args } = stubAtoma(0, "");
    expect(validateAgentDefinition(bin, "a.md", "tools.yaml", "skills", ["--skills-dir", "/x/skills"])).toEqual([]);
    expect(readFileSync(args, "utf8")).toContain("--skills-dir /x/skills");
  });

  test("a skill atoma cannot load is a problem under the given label", () => {
    const { bin } = stubAtoma(1, "Skill name bad must be the directory it lives in");
    const found = validateAgentDefinition(bin, "a.md", "tools.yaml", "skills", ["--skills-dir", "/x/skills"]);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("skills:");
    expect(found[0]).toContain("Skill name bad");
  });
});

describe("the atoma that validates", () => {
  function atomaPrinting(version: string): string {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stub-atoma-"));
    MADE.push(dir);
    const bin = join(dir, "atoma");
    writeFileSync(bin, `#!/bin/sh\necho "atoma ${version}"\n`);
    chmodSync(bin, 0o755);
    return bin;
  }
  const never = () => {
    throw new Error("must not download");
  };

  test("a PATH atoma of the pinned version is used and nothing is downloaded", () => {
    const bin = atomaPrinting("0.12.0");
    expect(pinnedAtoma(bin, "v0.12.0", never)).toEqual({ bin });
  });

  test("a PATH atoma of another version is replaced by the pinned download", () => {
    const old = atomaPrinting("0.11.1");
    let asked = "";
    const got = pinnedAtoma(old, "v0.12.0", (tag, dest) => {
      asked = tag;
      writeFileSync(dest, "#!/bin/sh\n");
      return { ok: true };
    });
    expect(asked).toBe("v0.12.0");
    expect("bin" in got && got.bin).not.toBe(old);
  });

  test("a download that fails ends the check as cannot-check, never a pass", () => {
    const root = tree(JSON.stringify({ version: "v0.0.1" }));
    const old = atomaPrinting("0.11.1");
    expect(() => collect(root, old, () => ({ why: "connection refused" }))).toThrow(CannotCheck);
    expect(() => collect(root, old, () => ({ why: "connection refused" }))).toThrow(/could not obtain atoma .*connection refused/);
  });
});

describe("downloadAtoma retry policy", () => {
  const answering = (...answers: { exit: number; status: string }[]) => {
    let i = 0;
    return () => answers[i++]!;
  };

  test("618 and a connection that never completed are asked again, with 15/60/180s waits", () => {
    const waits: number[] = [];
    const got = downloadAtoma("v1", "/nonexistent", answering({ exit: 0, status: "618" }, { exit: 7, status: "000" }, { exit: 0, status: "618" }, { exit: 0, status: "618" }), (s) => waits.push(s));
    expect(waits).toEqual([15, 60, 180]);
    expect("why" in got && got.why).toContain("on all 4 attempts");
  });

  test("a 404 stops at once", () => {
    const waits: number[] = [];
    const got = downloadAtoma("v1", "/nonexistent", answering({ exit: 0, status: "404" }), (s) => waits.push(s));
    expect(waits).toEqual([]);
    expect("why" in got && got.why).toContain("no retry changes a 404");
  });

  test("a 200 with a failed transfer is not a success", () => {
    const got = downloadAtoma("v1", "/nonexistent", answering({ exit: 18, status: "200" }, { exit: 0, status: "404" }), () => {});
    expect("why" in got).toBe(true);
  });

  test("curl exit 0 and 200 succeeds and makes the file executable", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-dl-"));
    MADE.push(dir);
    const dest = join(dir, "atoma");
    writeFileSync(dest, "x");
    expect(downloadAtoma("v1", dest, answering({ exit: 0, status: "200" }), () => {})).toEqual({ ok: true });
    expect(statSync(dest).mode & 0o111).toBeTruthy();
  });
});

describe("definitionsToValidate", () => {
  const tree = (own: boolean): string => {
    const root = mkdtempSync(join(tmpdir(), "defs-to-validate-"));
    const dir = join(root, "atomaton");
    mkdirSync(join(dir, "agent-definitions"), { recursive: true });
    writeFileSync(join(dir, "agent-definitions", "a.md"), "---\nname: a\ndescription: d\n---\nbody\n");
    if (own) writeFileSync(join(dir, "models.yaml"), "agents:\n  a:\n    models: [{ provider: openai, model: own }]\n");
    return dir;
  };

  test("a tree with no models.yaml reports it as a problem and composes nothing", () => {
    const dir = tree(false);
    const problems: string[] = [];
    const found = definitionsToValidate(dir, problems);
    expect(found.names).toEqual([]);
    expect(problems.join("\n")).toContain(MODELS_MISSING_MESSAGE);
    rmSync(join(dir, ".."), { recursive: true, force: true });
  });

  test("a tree with its own models.yaml is composed from that, from another directory", () => {
    const dir = tree(true);
    const problems: string[] = [];
    const found = definitionsToValidate(dir, problems);
    expect(found.dir).not.toBe(join(dir, "agent-definitions"));
    expect(readFileSync(join(found.dir, "a.md"), "utf8")).toContain("model: own");
    expect(problems).toEqual([]);
    rmSync(join(dir, ".."), { recursive: true, force: true });
  });
});

describe("the script, run as a pull request's job runs it", () => {
  // The tree claims the release this checkout is, so its declaration is the one built in and
  // nothing is downloaded. No models.yaml of its own and no shipped copy in the runtime: what a run stops on.
  test("a tree with definitions and no models.yaml anywhere exits 1 and names models.yaml", () => {
    const deployed = JSON.parse(readFileSync(".github/atomaton-release.json", "utf8")).version;
    const root = tree(JSON.stringify({ version: deployed }));
    const atomaDir = join(root, ".github", "atomaton");
    mkdirSync(join(atomaDir, "agent-definitions"), { recursive: true });
    writeFileSync(join(atomaDir, "agent-definitions", "a.md"), "---\nname: a\ndescription: d\n---\nbody\n");
    writeFileSync(join(atomaDir, "config.yaml"), "{}\n");
    const report = join(root, "report.txt");
    const proc = Bun.spawnSync({
      cmd: ["bun", join(import.meta.dir, "validate-deliverable.ts"), "--root", root, "--report", report],
      env: hermeticEnv(),
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(proc.exitCode).toBe(1);
    expect(readFileSync(report, "utf8")).toContain("models.yaml is missing");
  });

  test("a server in the core's `builtin__` namespace fails the check", () => {
    const deployed = JSON.parse(readFileSync(".github/atomaton-release.json", "utf8")).version;
    const root = tree(JSON.stringify({ version: deployed }));
    const atomaDir = join(root, ".github", "atomaton");
    mkdirSync(join(atomaDir, "agent-definitions"), { recursive: true });
    writeFileSync(join(atomaDir, "agent-definitions", "a.md"), "---\nname: a\ndescription: d\n---\nbody\n");
    writeFileSync(join(atomaDir, "config.yaml"), "tools:\n  servers:\n    builtin:\n      command: x\n");
    const report = join(root, "report.txt");
    const proc = Bun.spawnSync({
      cmd: ["bun", join(import.meta.dir, "validate-deliverable.ts"), "--root", root, "--report", report],
      env: hermeticEnv(),
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(proc.exitCode).toBe(1);
    expect(readFileSync(report, "utf8")).toContain("`tools.servers` may not be named builtin —");
  });

  // Exit 1 here is the missing models.yaml; the removed setting adds nothing to the report.
  test("a removed setting is warned about and is not a problem", () => {
    const deployed = JSON.parse(readFileSync(".github/atomaton-release.json", "utf8")).version;
    const root = tree(JSON.stringify({ version: deployed }));
    const atomaDir = join(root, ".github", "atomaton");
    mkdirSync(join(atomaDir, "agent-definitions"), { recursive: true });
    writeFileSync(join(atomaDir, "agent-definitions", "a.md"), "---\nname: a\ndescription: d\n---\nbody\n");
    writeFileSync(join(atomaDir, "config.yaml"), "chain:\n  after_runs_without_change: 2\n");
    const report = join(root, "report.txt");
    const proc = Bun.spawnSync({
      cmd: ["bun", join(import.meta.dir, "validate-deliverable.ts"), "--root", root, "--report", report],
      env: hermeticEnv(),
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(readFileSync(report, "utf8")).not.toContain("after_runs_without_change");
    expect(proc.stdout.toString()).toMatch(/::warning::.*after_runs_without_change.*no longer reads/);
  });
});
