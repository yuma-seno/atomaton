import { describe, expect, test } from "bun:test";
import { atomatonRunner } from "./atomaton-runner.wac.ts";

/**
 * The runner's privilege split, checked where it is written.
 *
 * These are facts about the shell the generator emits, so they cannot be stated as a
 * property of a job and step graph — which is why they moved here from
 * `tests/contract/generated-workflows.test.ts` when that file stopped matching bash
 * fragments. Reading them off the generator rather than off the generated YAML also
 * means this test does not depend on `bun run synth` having run.
 *
 * The promise being held: two operating-system users, exactly one privilege between
 * them, and it points downward. A sudoers rule whose target were `(ALL)` would be the
 * same as giving the tool user root, and write access to the run directory would let a
 * shell command rewrite the tools file the next turn starts from — neither of which a
 * tool server could notice from inside its own process.
 */

type GeneratedStep = { name?: string; run?: string; env?: Record<string, string> };

/** The steps of the agent's job, as the generator emits them. */
function runnerSteps(): GeneratedStep[] {
  const job = atomatonRunner.workflow.jobs?.run as unknown as { steps?: GeneratedStep[] } | undefined;
  return job?.steps ?? [];
}

function runOf(name: string): string {
  const found = runnerSteps().find((step) => step.name === name);
  expect(found, `no step named "${name}" in the generated runner`).toBeDefined();
  return found?.run ?? "";
}

/**
 * The names are typed here rather than imported. They are the contract with
 * `/etc/passwd` and with the sudoers file, so a rename is a thing this test should
 * have to be told about.
 */
const TOOL_USER = "atomaton-tools";
const UNTRUSTED_USER = "atomaton-untrusted";
const RUN_DIR = "${RUNNER_TEMP}/atomaton-run";

describe("the runner's two users and the one privilege between them", () => {
  test("both users exist, with no home and no shell", () => {
    const run = runOf("Put the tool servers on users without sudo");
    for (const user of [TOOL_USER, UNTRUSTED_USER]) {
      expect(run, `${user} must be created without a home or a login shell`).toContain(
        `sudo useradd -M -U -s /usr/sbin/nologin "${user}"`,
      );
    }
  });

  test("the untrusted user gets its own runtime directory, owned by it and closed to others", () => {
    const run = runOf("Put the tool servers on users without sudo");
    expect(run).toContain(
      `sudo install -d -o "${UNTRUSTED_USER}" -g "${UNTRUSTED_USER}" -m 0700 "/run/user/$(id -u ${UNTRUSTED_USER})"`,
    );
  });

  test("podman uses cgroupfs, since the tool users have no systemd user session", () => {
    const run = runOf("Put the tool servers on users without sudo");
    expect(run).toContain(
      `printf '[engine]\\ncgroup_manager = "cgroupfs"\\n' | sudo tee /etc/containers/containers.conf.d/50-atomaton-cgroupfs.conf`,
    );
  });

  test("the untrusted user's bun cache is in a directory only it owns, outside the shared tool cache", () => {
    const run = runOf("Put the tool servers on users without sudo");
    expect(run).toContain(`sudo install -d -o "${UNTRUSTED_USER}" -m 0700 "\${RUNNER_TEMP}/atomaton-shell-cache"`);
    const step = runnerSteps().find((s) => s.name === "Run agent");
    expect(step?.env?.["ATOMATON_UNTRUSTED_BUN_CACHE"]).toBe("${{ runner.temp }}/atomaton-shell-cache/bun");
  });

  test("there is one sudoers rule, and it reaches downward only", () => {
    const run = runOf("Put the tool servers on users without sudo");
    // One rule, and it asks for nothing environment-shaped: the wrapper carries a
    // server's environment by spelling each entry on the env that sudo runs (#777),
    // and the parenthesised target is what keeps the privilege downward.
    expect(run, "the one rule, naming the user it may become").toContain(
      `${TOOL_USER} ALL=(${UNTRUSTED_USER}) NOPASSWD: ALL`,
    );
    expect(run, "nothing may target every user").not.toMatch(/\(ALL\)/);
    expect(run, "and the untrusted user gets no rule of its own").not.toMatch(
      new RegExp(`${UNTRUSTED_USER} ALL=`),
    );
  });

  test("the sudoers rule is validated before it is installed", () => {
    const run = runOf("Put the tool servers on users without sudo");
    const validatedAt = run.indexOf('sudo visudo -cf "$SUDOERS_TMP"');
    const installedAt = run.indexOf(`/etc/sudoers.d/${UNTRUSTED_USER}`);
    expect(validatedAt, "the rule is validated before it takes effect").toBeGreaterThan(-1);
    // A malformed line in `/etc/sudoers.d/` breaks sudo for the whole machine, so the
    // file is checked while it is still a temporary one.
    expect(installedAt, "and installed only after that check").toBeGreaterThan(validatedAt);
    expect(run, "as a root-owned file sudo will not refuse").toContain("-o root -g root");
  });

  test("the run's own directory is readable for the shell user, never writable", () => {
    const run = runOf("Put the tool servers on users without sudo");
    // It holds the tools file, which the runner re-reads for a second turn.
    expect(run, "the run directory must be traversable and readable").toContain(
      `sudo setfacl -R -m "u:${UNTRUSTED_USER}:rX" "${RUN_DIR}"`,
    );
    expect(run, "and not writable, or a command chooses what the next turn starts").not.toMatch(
      new RegExp(`u:${UNTRUSTED_USER}:rwX[^\\n]*atomaton-run"`),
    );
  });

  test("the work tree and the tool cache are shared, the machinery is not", () => {
    const run = runOf("Put the tool servers on users without sudo");
    // The shell writes work the trusted servers read, and package managers on either
    // side write the same caches; the machinery is programs and a wrapper, which
    // nothing but the runner may change.
    for (const shared of ['"$GITHUB_WORKSPACE"', '"${RUNNER_TEMP}/atomaton-tool-cache"']) {
      for (const [who, recursive] of [
        [`u:${UNTRUSTED_USER}`, true],
        // The runner owns both directories already; what it needs is the default ACL,
        // for the files the tool user creates after this step runs.
        ["u:$(id -un)", false],
      ] as const) {
        if (recursive) {
          expect(run, `${who} must be able to write ${shared} now`).toContain(
            `sudo setfacl -R -m "${who}:rwX" ${shared}`,
          );
        }
        expect(run, `${who} must be able to write what is created later in ${shared}`).toContain(
          `sudo setfacl -R -d -m "${who}:rwX" ${shared}`,
        );
      }
    }
    for (const user of [TOOL_USER, UNTRUSTED_USER]) {
      expect(run, `${user} must only read the machinery`).toContain(
        `sudo setfacl -R -m "u:${user}:rX" "$ATOMATON_MACHINERY_ROOT"`,
      );
    }
  });

  test("gh's configuration tree is created here, one install per directory and before the ACL pass", () => {
    const run = runOf("Put the tool servers on users without sudo");
    const cache = '"${RUNNER_TEMP}/atomaton-tool-cache"';
    const config = '"${RUNNER_TEMP}/atomaton-tool-cache/config"';
    const ghConfig = '"${RUNNER_TEMP}/atomaton-tool-cache/config/gh"';
    // The agent step sets XDG_CONFIG_HOME to this cache's config directory and gh
    // reads gh/config.yml under it. Created by the setup as the tool user, the tree
    // no longer takes the umask of whichever process would have made it first, which
    // is what made reading it depend on the order of two users.
    const configAt = run.indexOf(`sudo install -d -o "${TOOL_USER}" -m 0700 ${config}`);
    const ghAt = run.indexOf(`sudo install -d -o "${TOOL_USER}" -m 0700 ${ghConfig}`);
    expect(configAt, "config is its own install, so the mode reaches it").toBeGreaterThan(-1);
    expect(ghAt, "and config/gh is its own install, not a deeper path on the first").toBeGreaterThan(-1);

    // install -d -m applies the mode to the last component only, so a single line
    // naming config/gh would leave config at the umask's 0755. And a default ACL on
    // the parent narrows the mask of a restrictive mode here, leaving named-user
    // entries ineffective -- the recursive pass below is what widens it, and it must
    // therefore come after both directories exist.
    const firstAclAt = run.indexOf(`sudo setfacl -R -m "u:${TOOL_USER}:rwX" ${cache}`);
    expect(firstAclAt, "the tool cache's recursive ACL pass").toBeGreaterThan(-1);
    expect(configAt, "config exists before the ACL pass that widens its mask").toBeLessThan(firstAclAt);
    expect(ghAt, "and so does config/gh").toBeLessThan(firstAclAt);
  });

  test("traversal is granted from the paths in use, in the Run agent step, and not by climbing to HOME", () => {
    const run = runOf("Run agent");
    const toolsAt = run.indexOf("tools.yaml");
    const grantAt = run.indexOf("grant-tool-traversal.ts");
    expect(grantAt, "the grant is called").toBeGreaterThan(-1);
    expect(grantAt, "after the tools file it reads exists").toBeGreaterThan(toolsAt);
    expect(grantAt, "before the sudo preflight").toBeLessThan(run.indexOf(`sudo -n -u "${TOOL_USER}" true`));
    const setup = runOf("Put the tool servers on users without sudo");
    expect(setup).not.toContain('[ "$DIR" = "$HOME" ]');
    expect(setup).not.toContain(`setfacl -m "u:${TOOL_USER}:x"`);
  });

  test("both drops are preflighted, so a missing rule is named rather than surfacing as a dead server", () => {
    const run = runOf("Run agent");
    expect(run, "the first drop").toContain(`sudo -n -u "${TOOL_USER}" true`);
    expect(run, "and the downward one the wrapper uses").toContain(
      `sudo -n -u "${TOOL_USER}" sudo -n -u "${UNTRUSTED_USER}" true`,
    );
    // The carry preflight asserts a VALUE crossed, not an exit code: sudo's -E
    // there warns and exits 0, so status alone read a stripped environment as
    // healthy and every wrapped server started without its env block (#777).
    expect(run, "and what the grant does with a value").toContain(
      'printf %s "$ATOMATON_PREFLIGHT_CARRY"',
    );
    expect(run, "and nothing of the drop leans on -E").not.toMatch(/^[^#]*sudo [^#\n]*-E\b/);
  });
});

describe("the agent step's exit, and the flag that says whose failure it was", () => {
  /**
   * The shell the agent step emits, stripped of the comments it carries.
   *
   * The comments rest on the same strings as the code — one of them spells
   * `|| EXIT_CODE=$?` while explaining why the launch is not a stdout capture — so a
   * containment asserted on the raw step would pass on prose alone.
   */
  function bashOf(name: string): string {
    return runOf(name)
      .split("\n")
      .filter((line) => !line.trimStart().startsWith("#"))
      .join("\n");
  }

  test("the agent's exit is carried off the invocation with ||, not accepted from a stdout capture", () => {
    expect(bashOf("Run agent"), "the capture survives the generator").toContain("|| EXIT_CODE=$?");
  });

  test("atoma_failed is written only in the arm that rules success and the soft stop out", () => {
    const code = bashOf("Write the turn's ending");
    // The ending step judges the last turn's exit code, whatever turn that was; 0
    // and 2 both reach the ending reader as ending facts, and a code outside them
    // is atoma's own failure. A sudo that passed the preflight and failed inside the
    // real invocation arrives as one of those too, which the log says and this cannot.
    //
    // An `if` of its own rather than an `elif`, because the step now reads the run's
    // facts BEFORE this arm and a failed run has to reach both: the read publishes
    // `changed` from the ops log (a crashed run still pushed commits), and the arm
    // publishes whose failure it was. See `tests/contract/limit-notice.test.ts` for the
    // ordering, which is the half a bash `elif` got wrong.
    const arm = code.indexOf('if [ "$EXIT_CODE" != "0" ] && [ "$EXIT_CODE" != "2" ]');
    const write = code.indexOf('echo "atoma_failed=true" >> "$GITHUB_OUTPUT"');
    for (const [at, what] of [
      // Every exit reaches read-run-ending, which writes an ending for 0, 2 and a
      // person's stop, and none for a failure.
      [code.indexOf('if [ -n "$EXIT_CODE" ]'), "the ending read, for every exit"],
      [arm, "the unhandled-failure arm"],
      [write, "the atoma_failed write"],
    ] as const) {
      expect(at, `${what} is there — silently none of them would say whose failure it was`).toBeGreaterThan(-1);
    }
    expect(write, "the flag is published after both guarded exits are ruled out").toBeGreaterThan(arm);
  });
});

/**
 * The binary atoma's claude-code provider starts, which no project declares.
 *
 * It is machinery, not a project's environment: `environment.setup_commands` is what a
 * project declares for its own tree, and a run that reached its first inference without
 * this would fail in a message about the provider rather than about the environment.
 * The shipped npm list is empty, so the step's own PATH entry is the only thing that
 * puts the global bin where the shell that starts atoma looks.
 */
describe("the Claude Code CLI the provider starts", () => {
  test("every agent run installs it and its ACP adapter and finds them on PATH", () => {
    const run = runOf("Install MCP server packages");
    expect(run, "the provider's binaries are installed by the runner").toContain(
      "npm install -g @anthropic-ai/claude-code @agentclientprotocol/claude-agent-acp",
    );
    expect(run, "and the npm global bin is on PATH").toContain(
      'echo "$NPM_BIN" >> "$GITHUB_PATH"',
    );
  });
});

describe("the Codex ACP adapter the provider starts", () => {
  test("every agent run installs codex-acp and finds it on PATH", () => {
    const run = runOf("Install MCP server packages");
    expect(run, "the Codex ACP adapter is installed by the runner").toContain(
      "npm install -g @agentclientprotocol/codex-acp",
    );
    expect(run, "and the npm global bin is on PATH").toContain(
      'echo "$NPM_BIN" >> "$GITHUB_PATH"',
    );
  });
});

/**
 * The Antigravity CLI, `agy`, for the same reasons and with a shape of its own.
 *
 * It is not npm's, so the step runs Google's installer and then places the one
 * binary where atoma looks. What the test holds is that placement: the installer's
 * default directory is the runner user's home, which atoma neither looks at nor can
 * read as the user it drops to, so an install that skipped the second line would
 * pass a smoke test and fail every antigravity run.
 */
describe("the Antigravity CLI the provider starts", () => {
  const run = runOf("Install MCP server packages");

  test("every agent run installs it", () => {
    expect(run, "the provider's binary comes from its own installer").toContain(
      "https://antigravity.google/cli/install.sh",
    );
  });

  test("and it lands at the path atoma runs", () => {
    expect(run, "atoma's default binary path").toContain("/usr/local/bin/agy");
  });
});

/**
 * The repositories `defaults.yaml` declares, and where the step that fetches them sits.
 *
 * The list itself is deliberately absent from the workflow: the step is handed the
 * defaults file from the machinery tree, so a repository is added by editing YAML and
 * a pull request cannot choose what its own run clones. That is what is held here —
 * the step names the file and the directory, and no repository. What the file
 * declares is `domain/machinery/declared-repositories.test.ts`, and that a failed
 * fetch exits 0 with a warning is `entrypoints/machinery/clone-declared-repositories.test.ts`.
 */
describe("the repositories a run clones before the agent starts", () => {
  const STEP = "Clone declared repositories";

  test("the step runs the clone script from the machinery tree", () => {
    expect(runOf(STEP)).toContain(".github/atomaton-runtime/scripts/clone-declared-repositories.ts");
  });

  test("it reads the list from the machinery tree, not from this job's checkout", () => {
    // The same trust rule as `environment.setup_commands`: a pull request must not be
    // able to point the fetch at a repository of its choosing.
    expect(runOf(STEP)).toContain(
      '--defaults "${ATOMATON_MACHINERY_ROOT:?the machinery checkout step has not run}/.github/atomaton-runtime/defaults.yaml"',
    );
  });

  test("no repository is written into the workflow, so the file is the only place one is added", () => {
    expect(runOf(STEP)).not.toContain("awesome-atomaton");
    expect(runOf(STEP)).not.toContain("github.com/");
  });

  test("the clone root is outside the work tree, so nothing the agent does commits a clone", () => {
    expect(runOf(STEP)).toContain('--dest "${RUNNER_TEMP}/atomaton-repositories"');
  });

  test("it sits after environment setup and before the agent's own turn", () => {
    const names = runnerSteps().map((step) => step.name);
    const at = names.indexOf(STEP);
    expect(at, `no step named "${STEP}"`).toBeGreaterThan(-1);
    expect(at, "the project's environment is set up first").toBeGreaterThan(
      names.indexOf("Run configured system setup"),
    );
    expect(at, "the clone completes before the git identity the turn uses").toBeLessThan(
      names.indexOf("Configure git identity"),
    );
    expect(at, "and before the agent starts").toBeLessThan(names.indexOf("Run agent"));
  });
});

/** The project's setup runs the pull request's tree, so where it sits is the boundary. */
describe("the two stages of environment setup", () => {
  type Step = { name?: string; run?: string; env?: Record<string, string> };
  const steps = runnerSteps() as Step[];
  const index = (matches: (step: Step) => boolean): number => steps.findIndex(matches);
  const system = index((s) => s.name === "Run configured system setup");
  const separation = index((s) => (s.run ?? "").includes("chmod go-w"));
  const project = index((s) => s.name === "Run configured environment setup");
  const credentials = index((s) => (s.run ?? "").includes("write-credentials"));

  test("system setup, then the user separation, then the tree's setup, then the keys", () => {
    expect(system).toBeGreaterThan(-1);
    expect(separation).toBeGreaterThan(system);
    expect(project).toBeGreaterThan(separation);
    expect(credentials).toBeGreaterThan(project);
  });

  test("the tree's setup names the user to drop to, and is given no secret", () => {
    expect(steps[project]!.env?.ATOMATON_UNTRUSTED_USER).toBe("atomaton-untrusted");
    expect(JSON.stringify(steps[project]!.env)).not.toMatch(/secrets\.|github\.token/);
  });
});

/** The wiring of `rescue-work-tree.ts`, whose behaviour is tested beside the script. */
describe("the work tree of a run that does not finish", () => {
  type Step = { name?: string; if?: string; run?: string };
  const RESTORE = "Restore the work an unfinished run left";
  const WATCH = "Save the work tree periodically";
  const FINISH = "Save or discard the unfinished work";
  const steps = (): Step[] => runnerSteps() as Step[];
  const indexOf = (name: string): number => {
    const index = steps().findIndex((step) => step.name === name);
    expect(index, `no step named "${name}"`).toBeGreaterThanOrEqual(0);
    return index;
  };

  test("is put back before the agent starts, and snapshotted while it runs", () => {
    expect(indexOf(RESTORE)).toBeGreaterThan(indexOf("Run configured environment setup"));
    expect(indexOf(WATCH)).toBeGreaterThan(indexOf(RESTORE));
    expect(indexOf("Run agent")).toBeGreaterThan(indexOf(WATCH));
  });

  test("is saved however the run ended", () => {
    const finish = steps()[indexOf(FINISH)]!;
    expect(indexOf(FINISH)).toBeGreaterThan(indexOf("Run agent"));
    expect(finish.if).toBe("always()");
    expect(finish.run).toContain("--ended-because");
  });
});

/**
 * Whether the patrol resumes a failed run is decided from the session alone, so the count
 * taken before the run and the kind read after it have to reach the two scripts.
 */
describe("the kind of a failed run", () => {
  const run = (script: string): string => runnerSteps().find((step) => step.run?.includes(script))?.run ?? "";

  test("is read against the records the session held before the run", () => {
    expect(run("read-run-ending.ts")).toContain('--runs-before "${{ steps.context.outputs.runs_before }}"');
  });

  test("reaches the result comment", () => {
    expect(run("post-result-comment.ts")).toContain('--failure-kind "${{ steps.finish.outputs.failure_kind }}"');
  });
});

/**
 * A run's start moves nothing above its own node: nothing sits between naming the branch
 * and checking it out, and the claim waits on nothing but the run having a turn.
 */
describe("the start of an issue's run", () => {
  type Step = { name?: string; if?: string };
  const steps = (): Step[] => runnerSteps() as Step[];
  const indexOf = (name: string): number => {
    const index = steps().findIndex((step) => step.name === name);
    expect(index, `no step named "${name}"`).toBeGreaterThanOrEqual(0);
    return index;
  };

  test("checks out the branch right after naming it", () => {
    expect(indexOf("Check out the branch this run starts from")).toBe(indexOf("Resolve the issue's branch") + 1);
  });

  test("claims the turn without waiting on any branch above it", () => {
    expect(steps()[indexOf("Claim the turn")]!.if).not.toContain("ancestor");
    expect(steps()[indexOf("Claim the turn")]!.if).not.toContain("held");
  });
});

/** A refused label move or the run-end bookkeeping must not keep the next agent from starting (#2125). */
describe("starting the next agent", () => {
  type Step = { name?: string; if?: string; "continue-on-error"?: unknown };
  const steps = (): Step[] => runnerSteps() as Step[];
  const step = (name: string): Step => {
    const found = steps().find((candidate) => candidate.name === name);
    expect(found, `no step named "${name}"`).toBeDefined();
    return found!;
  };
  const LABEL_MOVE = "Move the turn labels: the labels the thread now says";
  const STARTERS = ["Dispatch next agent", "Arm the wait for the required checks", "Comment on loop limit reached"];

  test("an earlier failed step does not skip it, and a cancelled run does", () => {
    for (const name of STARTERS) {
      // Without a status function Actions adds `success()`; `always()` would ignore a cancel.
      expect(step(name).if, name).toStartWith("!cancelled() && ");
    }
  });

  test("nothing is dispatched or armed unless the loop control succeeded", () => {
    for (const name of ["Dispatch next agent", "Arm the wait for the required checks"]) {
      expect(step(name).if, name).toContain("steps.loop-control.outcome == 'success'");
    }
  });

  test("a refused label move still fails the run", () => {
    expect(step(LABEL_MOVE)["continue-on-error"]).toBeUndefined();
  });

  test("the metrics report runs after every step that starts somebody", () => {
    const names = steps().map((candidate) => candidate.name);
    const report = names.indexOf("Write the metrics report");
    for (const name of STARTERS) {
      step(name);
      expect(report, name).toBeGreaterThan(names.indexOf(name));
    }
  });
});

/** The work tree's `.git` can name programs to run, and no token may sit where a tool can read it. */
describe("the runner's git", () => {
  test("no checkout leaves its token on disk", () => {
    const checkouts = (runnerSteps() as { uses?: string; with?: Record<string, unknown> }[]).filter((step) =>
      step.uses?.startsWith("actions/checkout@"),
    );
    expect(checkouts.length, "the work tree and the machinery, at least").toBeGreaterThanOrEqual(2);
    expect(checkouts.map((step) => step.with?.["persist-credentials"])).toEqual(checkouts.map(() => false));
  });

  test("no step runs a work-tree command of git as the runner user", () => {
    const bare = runnerSteps().flatMap((step) =>
      (step.run ?? "")
        .split("\n")
        .filter((line) => /(^\s*|\$\(|&& |\|\| |; |\bif )git (status|add|commit|checkout|merge|diff|stash)\b/.test(line))
        .map((line) => `${step.name}: ${line.trim()}`),
    );
    expect(bare).toEqual([]);
  });

  // The fake sudo of these tests switches no user, so only the order can be pinned.
  test("the untrusted user can reach the work tree before any step runs git as it", () => {
    const steps = runnerSteps() as { name?: string; run?: string }[];
    const names = steps.map((step) => step.name);
    const setupAt = names.indexOf("Put the tool servers on users without sudo");
    const setup = steps[setupAt]!.run!;
    const openedAt = setup.indexOf('open_way "$(dirname "$GITHUB_WORKSPACE")"');
    expect(setup).toContain('sudo setfacl -m "u:atomaton-untrusted:x" "$1"');
    expect(openedAt).toBeGreaterThan(-1);
    expect(openedAt, "before later steps are told to use that user").toBeLessThan(setup.indexOf("ATOMATON_UNTRUSTED_USER="));
    expect(setupAt).toBeLessThan(names.indexOf("Restore the work an unfinished run left"));
  });
});
