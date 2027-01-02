import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { hermeticEnv, makeConfigDir, serveAsRepository } from "../../../entrypoints/machinery/testing/harness.ts";
import { WORKSPACE_PATH } from "../../../domain/work/workspace.ts";
import { FETCH_BODY_FILE_BUDGET, fetchBodyPath } from "./lib/fetch-body.ts";
import { fakeGhEnv } from "../../../entrypoints/machinery/testing/fake-gh-env.ts";
import { removeTemp } from "../../../entrypoints/machinery/testing/harness.ts";
import { GITHUB_WORKFLOWS_REFUSAL, INIT_PARAMS, INIT_REQUEST, SCRIPTS_DIR, fakeGhSeam, git, makeRemoteBranchFixture, refusePushesAsGitHub, sendRequest } from "../../machinery/testing/mcp-server.ts";

// The servers other than `github` and `atomaton`, which are in `mcp.test.ts`. Two files
// so that neither is long enough to stretch the shard that draws it.

describe("mcp/shell.ts", () => {
  // It calls no `hardenCredentialHolder` and still serves, which is the one
  // exemption `serveMcpServer` takes (`hardening: "exempt"`). Every test in this
  // block would be an `isError` refusal if the exemption were removed, so this one
  // is what holds it: no credential, the untrusted class, and the tool lookups an
  // arbitrary-command server exists for.
  test("executes a foreground command and returns its output", async () => {
    const response = await sendRequest("shell.ts", {
      jsonrpc: "2.0", id: 1, method: "tools/call",
      params: { name: "bash", arguments: { command: "printf hello", timeout_seconds: 5 } },
    });
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "completed", exit_code: 0, stdout: "hello", stderr: "" });
    // A command that finishes inside its ceiling is never signalled, so nothing in
    // the result says one was.
    expect(result.signal).toBeUndefined();
  });

  // A result is resent on every later inference, so a long stream goes to a file.
  // The file persists on `atomaton-data`, so it is the redacted text that is saved.
  test("saves a long output to a file, redacted, and returns an excerpt naming it", async () => {
    const secret = "ghp_" + "a".repeat(36);
    const response = await sendRequest("shell.ts", {
      jsonrpc: "2.0", id: 4, method: "tools/call",
      params: {
        name: "bash",
        arguments: {
          command: "echo $PLANTED; for i in $(seq 1 2000); do echo line-$i; done; echo short >&2",
          environment_variables: { PLANTED: secret },
          timeout_seconds: 20,
        },
      },
    });
    const result = JSON.parse(response.result.content[0].text);
    const path = /saved at (\S+\.log)/.exec(result.stdout)?.[1] ?? "";
    try {
      expect(path, result.stdout.slice(0, 200)).toStartWith(`${WORKSPACE_PATH}/`);
      expect(result.output_truncated).toBe(true);
      expect(result.stdout.length).toBeLessThan(2_600);
      expect(result.stdout).toContain("line-2000");
      expect(result.stdout).not.toContain("line-1000\n");
      expect(result.stderr).toBe("short\n");
      const saved = readFileSync(path, "utf8");
      expect(saved).toContain("line-1000\n");
      expect(saved).not.toContain(secret);
    } finally {
      if (path) rmSync(path, { force: true });
    }
  });

  // The output goes into the session on the `atomaton-data` branch and can be
  // quoted into an issue comment, neither of which GitHub Actions masks. So it
  // has to leave this process already redacted.
  test("keeps a credential in its output from reaching the caller", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 3, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: 'printf "key=$OPENAI_API_KEY shape=ghp_abcdefghijklmnopqrstuvwx"', timeout_seconds: 5 },
        },
      },
      { OPENAI_API_KEY: "sekrit-value-from-the-environment" },
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result.stdout).toBe("key=[redacted] shape=[redacted]");
  });

  test("terminates commands that exceed their timeout", async () => {
    const response = await sendRequest("shell.ts", {
      jsonrpc: "2.0", id: 2, method: "tools/call",
      params: { name: "bash", arguments: { command: "sleep 2", timeout_seconds: 1 } },
    });
    const result = JSON.parse(response.result.content[0].text);
    // 143 is bash's 128+SIGTERM, and the signal being the TERM says the grace was
    // never needed: a command that obeys the first signal is not killed again.
    expect(result).toMatchObject({ status: "timeout", exit_code: 143, signal: "SIGTERM" });
  });

  /**
   * #1061: the ceiling was one SIGTERM, and `trap '' TERM` is enough to defeat it.
   * Measured before the fix: `trap '' TERM; sleep 30` with `timeout_seconds: 2` ran its
   * full thirty seconds and came back as `status: "timeout", exit_code: 0` with its own
   * output — the ceiling bounded nothing, and what it returned read as a success.
   *
   * The command's children are what makes this more than one signal: killing the shell
   * leaves its `sleep` holding the output pipes, so the wait for EOF outlasts the
   * ceiling by however long that child runs. The escalation is what ends the call; the
   * assertion on elapsed time is what says the pipes came with it.
   */
  test("kills a command that ignores SIGTERM, and never reports it as a success", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 6, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: "trap '' TERM; sleep 30; echo survived", timeout_seconds: 1 },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const elapsed = Date.now() - startedAt;
    const result = JSON.parse(response.result.content[0].text);
    // 137 is 128+SIGKILL: the TERM was ignored, so the grace ran out and the KILL ended it.
    expect(result).toMatchObject({ status: "timeout", exit_code: 137, signal: "SIGKILL" });
    // What the command had not finished writing is not output of anything.
    expect(result.stdout).not.toContain("survived");
    // The ceiling and its five-second grace, not the command's own thirty seconds.
    expect(elapsed).toBeLessThan(20_000);
  }, 30_000);

  /**
   * The escalation is a fact about the whole command, not about the shell. Here the
   * `bash` obeys the TERM and exits 143, while a descendant it started ignores the TERM
   * and holds the output pipes — so the call only settles when the grace expires and the
   * KILL reaches that descendant. Reporting the shell's 143 would call a forced kill a
   * graceful one, so the result names the KILL.
   */
  test("reports the KILL when only a descendant of the shell had to be killed", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 8, method: "tools/call",
        params: {
          name: "bash",
          arguments: {
            command: "sh -c 'trap \"\" TERM; while :; do sleep 1; done' & wait",
            timeout_seconds: 1,
          },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout", exit_code: 137, signal: "SIGKILL" });
  }, 30_000);

  /**
   * A descendant that left the process group (`setsid`) survives the group signal and
   * keeps the output pipes open. Measured before the fix: with `timeout_seconds: 2` the
   * call was still waiting after fifteen seconds while `child.exited` had resolved at 2.
   * The distinctive sleep length is what finds a survivor afterwards.
   */
  test("returns after a timeout when a descendant outside the process group holds the pipes, and kills it", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 9, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: 'echo before; setsid sh -c "sleep 7311" & sleep 7312', timeout_seconds: 2 },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const elapsed = Date.now() - startedAt;
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout" });
    expect(result.stdout).toContain("before");
    expect(elapsed).toBeLessThan(15_000);
    for (const length of ["7311", "7312"]) {
      expect(Bun.spawnSync(["pgrep", "-f", `sleep ${length}`]).exitCode, `sleep ${length} survived`).toBe(1);
    }
  }, 30_000);

  /**
   * Without a timeout, a background process that holds the pipes after the shell exits
   * used to hold the call until the ceiling. It is now cut off after the drain grace,
   * with what was written so far and a note saying the pipes never closed.
   */
  test("stops waiting for pipes a background process holds after the shell exited", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 10, method: "tools/call",
        params: { name: "bash", arguments: { command: "echo partial; setsid sleep 7313 &", timeout_seconds: 60 } },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "completed", exit_code: 0, stdout: "partial\n" });
    expect(result.note).toContain("pipes stayed open");
    expect(Date.now() - startedAt).toBeLessThan(15_000);
    expect(Bun.spawnSync(["pgrep", "-f", "sleep 7313"]).exitCode).toBe(1);
  }, 30_000);

  /**
   * The other half of the same defect: a command that ignores TERM and then finishes on
   * its own during the grace exits 0, and 0 is the success shape the ceiling exists to
   * prevent. Neither signal of ours ended it, so the deadline answers instead — 124 is
   * `timeout(1)`'s status for exactly this.
   */
  test("reports a command that outlives its deadline and then ends on its own as a timeout", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 7, method: "tools/call",
        params: { name: "bash", arguments: { command: "trap '' TERM; sleep 2", timeout_seconds: 1 } },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout", exit_code: 124 });
    expect(result.signal).toBeUndefined();
  });

  /**
   * #1033: `working_directory` is optional and defaulted to this server's own, so a
   * command's output said nothing about where it had run — and a relative path resolved
   * somewhere a caller did not expect reads as "the command found nothing" rather than
   * as the wrong directory. `pwd` is the control: the field and the command's own answer
   * agree only when the value reported is the one the process really started in.
   */
  test("names the directory the command actually ran in", async () => {
    const defaulted = JSON.parse(
      (
        await sendRequest("shell.ts", {
          jsonrpc: "2.0", id: 4, method: "tools/call",
          params: { name: "bash", arguments: { command: "pwd", timeout_seconds: 5 } },
        })
      ).result.content[0].text,
    );
    expect(defaulted.working_directory).toBe(process.cwd());
    expect(defaulted.stdout.trim()).toBe(defaulted.working_directory);

    // Relative in, absolute out: the frame the caller could not tell from the default.
    const named = JSON.parse(
      (
        await sendRequest("shell.ts", {
          jsonrpc: "2.0", id: 5, method: "tools/call",
          params: { name: "bash", arguments: { command: "pwd", working_directory: "src", timeout_seconds: 5 } },
        })
      ).result.content[0].text,
    );
    expect(named.working_directory).toBe(join(process.cwd(), "src"));
    expect(named.stdout.trim()).toBe(named.working_directory);
  });
});

/**
 * The delegate server, which is one program behind two entries and offers one tool
 * per folder its roster key names.
 *
 * What is checked here is the part that is a promise rather than an
 * implementation detail: a tool exists per folder, its name is the folder's, its
 * arguments are the two the design settled on, the tier is described from the
 * `model:` line rather than from the folder name, and the server refuses to start
 * when the roster would give it nothing — a server with no tools starts and offers
 * nothing, which is worse than not starting.
 *
 * The sub-run itself is not started here. It needs an `atoma` binary and a
 * provider key, neither of which a laptop running `bun test` has, and a test that
 * skipped itself in the environment it runs in would be a test that never runs.
 * What the sub-run does is covered by the `agent.md` definitions, which the contract
 * tests hold to the servers their `tools.yaml` declares.
 */
describe("mcp/delegate.ts", () => {
  /** The roster this repository ships, as both servers are pointed at it. */
  const ROSTER_DIR = "src/content/delegates";

  /**
   * Start a delegate server and return what it logged on stderr once it was up.
   *
   * The log line is the only place a definition's resolved tools file can be seen: it
   * names the servers the sub-run will be handed and the hook paths in them, and the
   * file itself is written into a temp directory and removed with it.
   */
  const startServer = async (args: string[], env: Record<string, string> = {}) => {
    const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, ...args], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ...env },
      cwd: process.cwd(),
    });
    let stderr = "";
    const started = new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`server did not start: ${stderr}`)), 5000);
      child.stderr.on("data", (d) => {
        stderr += d.toString();
        if (stderr.includes("Starting atomaton-delegate-mcp-server")) {
          clearTimeout(timer);
          resolve();
        }
      });
      child.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`delegate exited ${code}: ${stderr}`));
      });
    });
    await started;
    child.kill();
    return stderr;
  };

  test("initialize returns server info", async () => {
    const r = await sendRequest("delegate.ts", INIT_REQUEST, {}, process.cwd(), [
      "--roster", "delegate", "--delegates-dir", ROSTER_DIR,
    ]);
    expect(r.result.serverInfo.name).toBe("atomaton-delegate-mcp");
  });

  test("advertises one tool per folder the roster names, taking task and context", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    // The names are the FOLDER names, which is what makes two definitions two tools
    // rather than two servers claiming one name.
    const names = r.result.tools.map((t: { name: string }) => t.name);
    expect(names).toEqual(["delegate", "delegate_large"]);
    const tool = r.result.tools[0];
    expect(tool.inputSchema.required).toEqual(["task"]);
    expect(tool.inputSchema.properties).toHaveProperty("task");
    expect(tool.inputSchema.properties).toHaveProperty("context");
  });

  /**
   * Every roster entry gets its own server, and neither sees the other's folders.
   *
   * This is the confinement, and it is why the roster is keyed by server rather
   * than being one flat list: an agent holding `files_readonly` is given
   * `delegate_readonly`, and a writing delegate on the same server would be one tool
   * call away from the reach that agent's whole tool set says it does not have.
   */
  test("each roster key offers only its own folders", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 20, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    const names = r.result.tools.map((t: { name: string }) => t.name).sort();
    expect(names).toEqual(["delegate_readonly", "delegate_readonly_large"]);
  });

  /**
   * The read-only entry says so in the description, because the description is
   * what the model reads before deciding whether to ask for a change.
   */
  test("the read-only entry's description says it cannot change anything", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 3, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    expect(r.result.tools[0].description).toContain("CANNOT change anything");
  });

  /**
   * The command promise follows the shell, and the two rosters never share it.
   *
   * The description was one text for both rosters, so the read-only one promised
   * "running one command" — and a caller that delegated a command spent a whole run
   * being told the capability did not exist. The split is pinned on both sides: the
   * writing delegate promises the command, the read-only one refuses it in so many
   * words, and the phrasing the old shared text used appears in neither.
   */
  test("the command promise follows the shell, and the rosters do not share it", async () => {
    const descriptions = async (roster: string) => {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 5, method: "tools/list", params: {} },
        {},
        process.cwd(),
        ["--roster", roster, "--delegates-dir", ROSTER_DIR],
      );
      return new Map(
        (r.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
      );
    };
    const writing = await descriptions("delegate");
    const readOnly = await descriptions("delegate_readonly");

    for (const name of ["delegate", "delegate_large"]) {
      const d = writing.get(name) ?? "";
      expect(d, name).toContain("run one command to answer a question");
      expect(d, name).not.toContain("CANNOT run commands");
    }
    for (const name of ["delegate_readonly", "delegate_readonly_large"]) {
      const d = readOnly.get(name) ?? "";
      expect(d, name).toContain("CANNOT run commands");
      expect(d, name).toContain("no shell");
      expect(d, name).not.toMatch(/run(ning)? one command/);
    }
  });

  /**
   * The four reads worth delegating, and the boundary that keeps them from being read
   * as "delegate everything".
   *
   * #216, measured: the trigger ("reading you will not use again") was already in the
   * caller's prompt and in this description, and delegate calls were still 55 of 17,278
   * tool calls over 185 sessions — 1 call in the 67 sessions of the two days before this
   * was written. A rule whose edge a model cannot see is a rule it does not act on, so
   * the description names four shapes a caller can match against the tree in front of
   * it, each a read whose product is a line, a shortlist, or a yes.
   *
   * The boundary is pinned with them because the four alone read as an instruction to
   * delegate more: the file being edited, and anything consulted again during the run,
   * have to stay in the caller's own reading, or a run edits a file it never read.
   *
   * And a ceiling is pinned with both. A tool description is resent on every turn of
   * every run holding the tool, so the examples had to be paid for out of the budget the
   * old text already spent — the old one measured 1,918 characters, this one 1,982 — and
   * the ceiling is what stops the next good example from being added on top of it.
   */
  test("the delegate description names the four reads worth delegating, and the boundary", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 7, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    const d = (r.result.tools as { name: string; description: string }[]).find(
      (t) => t.name === "delegate",
    )!.description;

    // The trigger, unchanged, so the examples extend it rather than replace it.
    expect(d, "the trigger").toContain("reading you will not use again");
    // One thing out of a file that is not being edited.
    expect(d, "a single answer out of a large read").toContain(
      "opened for one thing you will not edit",
    );
    // Candidates opened to narrow down, where only the last one is kept.
    expect(d, "narrowing down by opening candidates").toContain(
      "candidate files opened in turn to narrow down",
    );
    // Search hits that would otherwise be read one by one.
    expect(d, "grep hits read in turn").toContain("grep hits you would otherwise read one by one");
    // A question whose answer is one line.
    expect(d, "an existence question").toContain("a question whose answer is one line");
    // What it buys, said once.
    expect(d, "the saving is named").toContain("What it saves is the transcript");
    // The boundary: the edits stay here, and so does anything read twice.
    expect(d, "the file being edited is read here").toContain("The file you are about to edit");
    expect(d, "and so is anything the run returns to").toContain("consult again during this run");
    // The limits are a tail, not a paragraph of their own.
    expect(d, "the limits are one short tail").toContain("Ten minutes, one report, no session");
    expect(
      d.length,
      "a tool description is prompt cost on every turn: reword inside this, do not append",
    ).toBeLessThan(2100);
  });

  /**
   * `task` is one text for both rosters, so it may promise only what every delegate
   * can do. It used to say "make one change, run one command" — neither of which the
   * read-only half could do — and what else a delegate takes now lives in the
   * description, which is per-roster.
   */
  test("the shared task description promises neither a change nor a command", async () => {
    for (const roster of ["delegate", "delegate_readonly"]) {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 6, method: "tools/list", params: {} },
        {},
        process.cwd(),
        ["--roster", roster, "--delegates-dir", ROSTER_DIR],
      );
      for (const tool of r.result.tools as {
        name: string;
        inputSchema: { properties: { task: { description: string } } };
      }[]) {
        const task = tool.inputSchema.properties.task.description;
        expect(task, `${roster}/${tool.name}`).not.toContain("make one change");
        expect(task, `${roster}/${tool.name}`).not.toContain("run one command");
        expect(task, `${roster}/${tool.name}`).toContain("read and report");
      }
    }
  });

  /**
   * Which delegate is free is read from the `model:` line, not from the folder name.
   *
   * This is the whole reason the tier is in the description rather than in the
   * caller's prompt: a project that points a folder at a paid model, or renames one,
   * changes what the caller is told without touching an agent definition. A folder
   * named for a tier its model does not belong to would be the drift this catches.
   */
  test("the tier a caller is told about comes from the model, not from the name", async () => {
    // The chosen row is read from the machinery root's models.yaml, so a file is put
    // there that names a `/free` model for the plain delegates and a paid one for the
    // `_large` ones. The shipped file is not used: it names no free model, and the tier
    // is a property of the model, which is what this test pins.
    const root = mkdtempSync(join(tmpdir(), "atomaton-tier-"));
    mkdirSync(join(root, ".github/atomaton"), { recursive: true });
    const free = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n`;
    const paid = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: z-ai/glm-5.3-flash, context_limit: 200000 }\n`;
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n" + free("delegate") + paid("delegate_large") + free("delegate_readonly") + paid("delegate_readonly_large"),
    );
    // The roster directory is resolved under the same root.
    mkdirSync(join(root, "src/content"), { recursive: true });
    symlinkSync(join(process.cwd(), ROSTER_DIR), join(root, ROSTER_DIR));
    const rootEnv = { ATOMATON_MACHINERY_ROOT: root };
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 4, method: "tools/list", params: {} },
      rootEnv,
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    const byName = new Map(
      (r.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
    );
    expect(byName.get("delegate")).toContain("FREE");
    expect(byName.get("delegate_large")).toContain("PAID");
    expect(byName.get("delegate_large")).toContain("reach for the free delegate first");
    // And the shared-limit consequence, which is what makes a refusal readable
    // rather than a failure: the caller is told to try it and read the answer.
    expect(byName.get("delegate")).toContain("shared with every other agent");
    // #238: the exhaustion case is named, and names no other delegate — the paid
    // delegates are files a project renames or deletes, so the description points
    // at "the paid delegates in your tool list", never at a spelled name.
    expect(byName.get("delegate")).toContain("no task fits");
    // #459: the fallback is said in so many words — a caller reading the 402 is
    // told where to take the task next, not left with the work alone.
    expect(byName.get("delegate")).toContain("paid delegates in your tool list");
    // `delegate_readonly` lives on the other roster; this test reads the `delegate`
    // roster's tools alone.
    const ro = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 5, method: "tools/list", params: {} },
      rootEnv,
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    const readOnly = new Map(
      (ro.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
    );
    expect(readOnly.get("delegate_readonly")).toContain("no task fits");
    removeTemp(root);
  });

  test("paid delegates do not tell callers to try a free delegate when the roster has none", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-tier-paid-only-"));
    mkdirSync(join(root, ".github/atomaton"), { recursive: true });
    // Put a free model on the other roster to verify the check stays scoped to one roster.
    const paid = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: z-ai/glm-5.3-flash, context_limit: 200000 }\n`;
    const free = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n`;
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n" + paid("delegate") + paid("delegate_large") + free("delegate_readonly") + paid("delegate_readonly_large"),
    );
    mkdirSync(join(root, "src/content"), { recursive: true });
    symlinkSync(join(process.cwd(), ROSTER_DIR), join(root, ROSTER_DIR));
    const rootEnv = { ATOMATON_MACHINERY_ROOT: root };
    try {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 8, method: "tools/list", params: {} },
        rootEnv,
        process.cwd(),
        ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
      );
      for (const tool of r.result.tools as { name: string; description: string }[]) {
        expect(tool.description, tool.name).toContain("This one is PAID.");
        expect(tool.description, tool.name).not.toContain("reach for the free delegate first");
      }
      const ro = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 9, method: "tools/list", params: {} },
        rootEnv,
        process.cwd(),
        ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
      );
      const readOnly = new Map(
        (ro.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
      );
      expect(readOnly.get("delegate_readonly_large")).toContain("reach for the free delegate first");
    } finally {
      removeTemp(root);
    }
  });

  test("refuses to start when the roster names no folders for this server", async () => {
    // A real roster whose key is absent, rather than an empty one: the failure this
    // guards is a `defaults.yaml` that disagrees with `delegates.yaml` about
    // which servers exist, and an absent roster would be a different fault. The
    // other key's list is empty so nothing else has to exist on disk.
    const dir = mkdtempSync(join(tmpdir(), "atomaton-delegate-roster-"));
    writeFileSync(join(dir, "delegates.yaml"), "someone_else: []\n");
    try {
      const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, "--roster", "delegate", "--delegates-dir", dir], {
        env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
        cwd: process.cwd(),
      });
      let stderr = "";
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
      expect(code).toBe(2);
      expect(stderr).toContain("declares no folders under");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * A folder the roster lists but that is missing a file is fatal, and the message
   * names the path. The alternative — starting and offering a tool whose sub-run then
   * fails — reports it as a tool that would not answer, at the moment an agent tried
   * to delegate, which is the worst place to learn about a typo.
   */
  test("refuses to start when a listed folder is missing its tools file", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-delegate-incomplete-"));
    writeFileSync(join(dir, "delegates.yaml"), "delegate:\n  - half\n");
    mkdirSync(join(dir, "half"), { recursive: true });
    writeFileSync(join(dir, "half", "agent.md"), "---\nname: half\nmcp_servers:\n  - files\n---\nbody\n");
    try {
      const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, "--roster", "delegate", "--delegates-dir", dir], {
        env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
        cwd: process.cwd(),
      });
      let stderr = "";
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
      expect(code).toBe(2);
      expect(stderr).toContain("half/tools.yaml");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * No `--roster` at all is a configuration error, not a default. A default would be
   * one server's key, and guessing it starts a server with the wrong reach — the
   * read-only entry and the writing entry are told apart by this flag.
   */
  test("refuses to start with no --roster", async () => {
    const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
      cwd: process.cwd(),
    });
    let stderr = "";
    child.stderr.on("data", (d) => (stderr += d.toString()));
    const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
    expect(code).toBe(2);
    expect(stderr).toContain("no --roster");
  });

  /**
   * #25: the sub-run the reviewer's `delegate` starts must actually carry
   * `files_readonly`.
   *
   * A sub-run with no tools answers every task with "I could not read it", which reads
   * as a refusal rather than as the environment being wrong — and the reviewer has no
   * shell, so this is the one path it has for offloading a large read.
   *
   * Both spellings of the path are tried — layout-relative (what `defaults.yaml` passes,
   * resolved by `machineryPath`) and absolute (what a caller with no
   * `ATOMATON_MACHINERY_ROOT` gets) — because a path that resolves to nothing is fatal
   * at startup and looks from the outside like the entry not being wired at all.
   *
   * The third case is the one a workflow hits: no flag, and the layout constant
   * resolved against the machinery root. It is pointed at `dist`, because
   * `.github/atomaton/delegates/` is a build output — it exists in the deployed tree a
   * run works in, and in this checkout only after the build.
   */
  test("the read-only delegate's sub-run is given files_readonly, both ways the path resolves", async () => {
    // Layout-relative, which is what `defaults.yaml` passes. `machineryPath`
    // resolves it against ATOMATON_MACHINERY_ROOT, and with that unset the cwd is the
    // job's own checkout — which is exactly the case a `bun test` run is in.
    const relative = await startServer(["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR]);
    expect(relative).toContain("delegate_readonly=files_readonly");

    // And an absolute path, which is what a caller with no machinery root gets.
    const absolute = await startServer([
      "--roster", "delegate_readonly", "--delegates-dir", join(process.cwd(), ROSTER_DIR),
    ]);
    expect(absolute).toContain("delegate_readonly=files_readonly");

    // No flag: `defaultDelegatesDir()` resolves the layout constant against the
    // machinery root, which is the shape a workflow runs in — the flag is what a
    // caller passes precisely BECAUSE the root supplies the rest. Pointed at `dist`,
    // because `.github/atomaton/delegates/` is a build output and exists in the
    // deployed tree rather than in this checkout.
    const deployed = await startServer(["--roster", "delegate_readonly"], { ATOMATON_MACHINERY_ROOT: "dist" });
    expect(deployed).toContain("delegate_readonly=files_readonly");
  }, 20_000);

  /**
   * The guard a sub-run's `shell` gets, as the path it will actually be spawned from.
   *
   * The tools file handed to `atoma` is written into a temp directory, and `atoma`
   * resolves a hook against the directory the file is in — so the `./hooks/...` the
   * YAML declares has to come out absolute, or the guard never starts. `before_tool` is
   * fail-closed, so that failure is every `shell` call to the sub-run refused rather
   * than a rule quietly not applying, and the log line is the only place it is visible
   * before a delegate is actually run.
   */
  test("the writing delegate's shell guard is resolved to an absolute path", async () => {
    const guardUnder = (root: string) =>
      `${join(process.cwd(), root).split("\\").join("/")}/.github/atomaton-runtime/tools/hooks/delegate-shell-guard.ts`;

    expect(await startServer(["--roster", "delegate", "--delegates-dir", ROSTER_DIR])).toContain(
      `shell:${guardUnder("")}`,
    );
    expect(await startServer(["--roster", "delegate"], { ATOMATON_MACHINERY_ROOT: "dist" })).toContain(
      `shell:${guardUnder("dist")}`,
    );
  }, 20_000);

  /**
   * The subset rule, refused at the call rather than described in a file.
   *
   * `delegate_readonly` exists so an agent holding `files_readonly` cannot reach a
   * writing server by delegating; that is worth nothing unless something checks it, and
   * the check has to run where the two sides are both known — the calling agent's own
   * definition beside the folder's tools file. It is asked here against a tree written
   * for the test, so the answer is the rule's rather than this repository's current
   * definitions.
   *
   * The refusals all come before the provider-credential check and before any sub-run
   * is spawned, which is why this needs neither: a run that cannot say what it holds
   * starts nothing. The pass case then stops at the credential, which is the proof that
   * it got past the subset.
   */
  test("a sub-run's servers must be a subset of the caller's, checked when it is called", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-subset-"));
    const agentDir = join(root, ".github/atomaton/agent-definitions");
    const delegatesDir = join(root, ".github/atomaton/delegates");
    mkdirSync(agentDir, { recursive: true });
    mkdirSync(join(delegatesDir, "one"), { recursive: true });

    writeFileSync(
      join(delegatesDir, "delegates.yaml"),
      "delegate_readonly:\n  - one\n",
    );
    writeFileSync(
      join(delegatesDir, "one/agent.md"),
      "---\nname: one\nmcp_servers:\n  - files_readonly\n---\n\nRead and report.\n",
    );
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n  one:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n",
    );
    writeFileSync(
      join(delegatesDir, "one/tools.yaml"),
      [
        "watch: {}",
        "servers:",
        "  files_readonly:",
        "    unprefixed: true",
        "    command: bun",
        '    args: ["run", "files.ts", "--mode", "readonly"]',
        "    env: {}",
        "    hooks: {}",
        "",
      ].join("\n"),
    );

    /** A caller that holds `files` and not `files_readonly`. */
    const definition = (servers: string[]) =>
      ["---", "name: caller", "mcp_servers:", ...servers.map((s) => `  - ${s}`), "---", "", "body", ""].join("\n");
    const CALLER = join(agentDir, "caller.md");
    writeFileSync(CALLER, definition(["files", "shell", "delegate_readonly"]));

    const ask = async (env: Record<string, string> = {}) =>
      sendRequest(
        "delegate.ts",
        {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: "one", arguments: { task: "read something" } },
        },
        { ATOMATON_MACHINERY_ROOT: root, AGENT: "caller", ...env },
        process.cwd(),
        ["--roster", "delegate_readonly", "--delegates-dir", ".github/atomaton/delegates"],
      );

    try {
      const refused = await ask();
      expect(refused.result.isError, "a sub-run holding more than its caller must not start").toBe(true);
      expect(refused.result.content[0].text).toContain("files_readonly");
      expect(refused.result.content[0].text).toContain("subset of its caller's");

      // A caller that holds it passes, and stops at the next thing it lacks — the
      // provider key this test does not have. That order is the point: the subset is
      // settled before anything is spawned.
      writeFileSync(CALLER, definition(["files_readonly", "delegate_readonly"]));
      const allowed = await ask();
      expect(allowed.result.isError).toBe(true);
      expect(allowed.result.content[0].text).toContain("no provider credential");

      // An unset key reaches this server as "" (the tools file passes `${NAME:-}`), and
      // "" must stop exactly as an absent key does, or a run with no key for its provider
      // would spawn a sub-run that fails at its first inference instead.
      const blank = Object.fromEntries(
        [
          "OPENAI_API_KEY", "OPENROUTER_API_KEY", "ORCAROUTER_API_KEY", "ANTHROPIC_API_KEY",
          "ATOMA_COPILOT_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN", "ANTIGRAVITY_OAUTH_TOKEN_FILE",
          "ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE", "CODEX_API_KEY", "CODEX_AUTH_JSON",
        ].map((name) => [name, ""]),
      );
      const empty = await ask(blank);
      expect(empty.result.isError).toBe(true);
      expect(empty.result.content[0].text).toContain("no provider credential");

      // Fail closed: no `AGENT`, or a definition that cannot be read, is not a pass.
      const anonymous = await ask({ AGENT: "" });
      expect(anonymous.result.isError).toBe(true);
      expect(anonymous.result.content[0].text).toContain("does not know which agent it is");

      // The definition it would have read is gone, which is a refusal too: a check
      // that passed when it could not read its own input would pass in exactly the
      // case it exists for.
      rmSync(CALLER);
      const unreadable = await ask();
      expect(unreadable.result.isError).toBe(true);
      expect(unreadable.result.content[0].text).toContain("could not be read");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 30_000);
});

// The two servers that had no round-trip test at all.
//
// Worth having on its own, and worth having now in particular: `serveMcpServer`
// replaced five hand-written request handlers with one, and each of those had
// been dropping a different part of a tool's result. `web` is the only server
// whose tools return images, so it is the one place the newly-preserved `images`
// field is exercised -- and it was outside the covered set.
describe("mcp/web.ts", () => {
  test("initializes and advertises fetch", async () => {
    const init = await sendRequest("web.ts", INIT_REQUEST);
    expect(init.result.serverInfo.name).toBe("atomaton-web-mcp");

    const list = await sendRequest("web.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    const names = list.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("fetch");
  });

  // Not "returns something": returns an ERROR. Every failure here used to come
  // back as an ordinary result whose body happened to be one English sentence,
  // so a model summarising several fetched pages had no structural signal that
  // one of them was never read.
  test("an unreachable host is an error, not a result", async () => {
    const r = await sendRequest("web.ts", {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "fetch", arguments: { url: "http://127.0.0.1:1/nothing" } },
    });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("127.0.0.1");
  });

  test("a misspelled argument is refused rather than dropped", async () => {
    const r = await sendRequest("web.ts", {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "fetch", arguments: { url: "https://example.com", rawe: true } },
    });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("rawe");
  });

  // This server declares `env: {}` so that it holds no credentials. Accepting
  // any scheme `new URL()` parses made it a local-file read instead -- the
  // cheapest route to `/proc/<pid>/environ` of a server that DOES hold one, and
  // to the `http.extraheader` line `actions/checkout` writes into `.git/config`.
  // No shell command, no routing rule to go around.
  test("refuses a file:// URL, which would make this a local-file read", async () => {
    for (const url of [
      "file:///proc/1/environ",
      "file:///home/runner/work/repo/repo/.git/config",
      "data:text/plain,hello",
    ]) {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "fetch", arguments: { url } },
      });
      expect(r.result.isError, url).toBe(true);
      expect(r.result.content[0].text, url).toContain("http");
    }
  });

  /** Something on a port the OS picks, answering every request with `body` as `type`. */
  function serve(body: string | Uint8Array, type = "application/json"): { url: string; stop: () => void } {
    const server = Bun.serve({
      port: 0,
      hostname: "127.0.0.1",
      fetch: () => new Response(body, { headers: { "content-type": type } }),
    });
    return { url: `http://127.0.0.1:${server.port}/api/files`, stop: () => void server.stop(true) };
  }

  /** The path the result names, and the position it says to continue from — `"12"` or `"12@345"`. */
  function savedIn(text: string): { path: string; position: string } {
    const path = new RegExp(`${WORKSPACE_PATH}/fetch/\\S+?\\.txt`).exec(text)?.[0];
    const position = /continue with read\(path: "[^"]*:([^"]+)"\)/.exec(text)?.[1];
    if (!path || !position) throw new Error(`the result named no saved file: ${text.slice(-500)}`);
    return { path, position };
  }

  // The defect this exists for, in the shape it was reported: a listing is one JSON line, the
  // part being looked for is after the cut, and re-fetching the URL was the only way to see
  // it. What has to hold is that the file is the response as it arrived, and that the `read` the
  // result names continues it at the very next character — nothing dropped between the head and
  // it, nothing shown twice.
  test("a response over the budget is saved as it arrived, and reading from the position it names continues it", async () => {
    const listing = `[${Array.from({ length: 1_200 }, (_, i) => `{"name":"file-${i}.ts","size":${i}}`).join(",")}]`;
    expect(listing.length).toBeGreaterThan(23_000);
    const site = serve(listing);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      const shown = Number(/Showing the first (\d+) of (\d+) characters/.exec(text)?.[1]);
      expect(Number(/Showing the first (\d+) of (\d+) characters/.exec(text)?.[2])).toBe(listing.length);
      // The head is the response's own front, character for character.
      expect(text.slice(0, shown)).toBe(listing.slice(0, shown));

      // The file is the response: not a break inserted, not a trailing newline added.
      expect(readFileSync(path, "utf8")).toBe(listing);
      // One line, entered part-way — the form `read` needs for a body written as a single line.
      expect(position).toBe(`1@${shown + 1}`);

      // The whole point: one `read` of the position the note names picks up exactly where the
      // head stopped, so a 23KB one-line response costs one call after the fetch rather than a
      // re-fetch or a hunt through character windows.
      const back = await sendRequest(
        "files.ts",
        {
          jsonrpc: "2.0",
          id: 7,
          method: "tools/call",
          params: { name: "read", arguments: { path: `${path}:${position}` } },
        },
        {},
        process.cwd(),
        ["--mode", "readonly"],
      );
      const read = String(back.result.content[0].text);
      const body = read.slice(read.indexOf("\t") + 1);
      expect(body.startsWith(listing.slice(shown, shown + 500))).toBe(true);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // konban #140 in the shape it was reported: a drawing exported as one 40KB line came back with
  // a break every 500 characters, so a number in it was split in half and the result said
  // nothing about it. The file must be the bytes that arrived.
  test("a one-line body is saved byte for byte, with no break added", async () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">' +
      Array.from({ length: 1_600 }, (_, i) => `<rect x="${i * 3}" y="${i * 5}" width="4" height="4"/>`).join("") +
      "</svg>";
    expect(svg.length).toBeGreaterThan(40_000);
    expect(svg.includes("\n")).toBe(false);
    const site = serve(svg, "image/svg+xml");
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      expect(readFileSync(path, "utf8")).toBe(svg);
      const shown = Number(/Showing the first (\d+) of/.exec(text)?.[1]);
      expect(position).toBe(`1@${shown + 1}`);
      // And the result says what the file is, so a reader does not have to work out whether the
      // characters it holds are the response's own.
      expect(text).toContain("The file is this text's own characters: no line break was inserted.");
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // The cut lands exactly on a line break, which no column can address: `read` refuses
  // `file:1@8001` where line 1 is 8,000 characters long. The position named has to be one `read`
  // accepts, checked by asking `read` rather than by arithmetic.
  test("a cut that lands on a line break names a position read accepts", async () => {
    const body = `${"a".repeat(8_000)}\n${"b".repeat(2_000)}`;
    const site = serve(body);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      expect(readFileSync(path, "utf8")).toBe(body);
      expect(position).toBe("2");

      const back = await sendRequest(
        "files.ts",
        {
          jsonrpc: "2.0",
          id: 12,
          method: "tools/call",
          params: { name: "read", arguments: { path: `${path}:${position}` } },
        },
        {},
        process.cwd(),
        ["--mode", "readonly"],
      );
      expect(back.result.isError).toBeFalsy();
      const read = String(back.result.content[0].text);
      const rest = read.slice(read.indexOf("\t") + 1);
      // The head ended with the break, and the read of line 2 is the text after it.
      expect(rest.startsWith("b".repeat(500))).toBe(true);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // A response past what one workspace file may hold. The front is saved and the rest is nowhere,
  // and `read` answers the end of that capped file exactly as it answers the end of a complete one
  // — so a result claiming the whole response would leave a caller searching a file for a tail
  // that was never written. What the note says about the two sizes is the whole of the evidence.
  test("a response past the workspace's file ceiling names what was saved and what was not", async () => {
    const body = "0123456789".repeat((FETCH_BODY_FILE_BUDGET + 20_000) / 10);
    const site = serve(body);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest(
        "web.ts",
        { jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "fetch", arguments: { url: site.url } } },
        {},
        process.cwd(),
        [],
        30_000,
      );
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const savedChars = Number(/(\d+) of them are saved at/.exec(text)?.[1]);
      const droppedChars = Number(/The last (\d+) characters were not saved anywhere/.exec(text)?.[1]);
      expect(savedChars).toBeGreaterThan(0);
      expect(droppedChars).toBeGreaterThan(0);
      // The two add up to the response, so neither number can be read as the other.
      expect(savedChars + droppedChars).toBe(body.length);
      expect(text).not.toMatch(/whole|in full/i);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 60_000);

  test("a response that fits is returned as it is, and writes no file", async () => {
    const site = serve('{"ok":true}');
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 7,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.content[0].text).toBe('{"ok":true}');
      expect(existsSync(fetchBodyPath(request))).toBe(false);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  });

  // palm#136: an SVG is `image/*` by declaration and text by body. The image path claimed it
  // on the declaration, `sniffMimeType` — which names only the four rasters a provider accepts
  // as an image — answered nothing, and the throw that followed took the text path with it,
  // `raw: true` included. What the caller wanted was a document it could read.
  test("an SVG announced as image/svg+xml comes back as text, raw or not", async () => {
    const svg =
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      "<!-- a drawing, as a tool exports it -->\n" +
      '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
    const site = serve(svg, "image/svg+xml");
    try {
      for (const raw of [false, true]) {
        const r = await sendRequest("web.ts", {
          jsonrpc: "2.0",
          id: 9,
          method: "tools/call",
          params: { name: "fetch", arguments: { url: site.url, raw } },
        });
        // The document itself, not Markdown derived from it: SVG is not HTML.
        expect(r.result.isError, `raw: ${raw}`).toBeFalsy();
        expect(r.result.content[0].text, `raw: ${raw}`).toBe(svg);
        expect(r.result.content, `raw: ${raw}`).toHaveLength(1);
      }
    } finally {
      site.stop();
    }
  });

  // SVG 1.1, the shape a drawing tool exports when it writes no XML declaration: a doctype
  // before the root element. `isSvg` accepts it, and the HTML detection in the text path
  // then read that doctype as an HTML document and converted the drawing away.
  test("an SVG that opens with a doctype and no XML declaration is returned whole", async () => {
    const svg =
      '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
    const site = serve(svg, "image/svg+xml");
    try {
      for (const raw of [false, true]) {
        const r = await sendRequest("web.ts", {
          jsonrpc: "2.0",
          id: 12,
          method: "tools/call",
          params: { name: "fetch", arguments: { url: site.url, raw } },
        });
        // Empty is the failure being guarded: it arrives as an ordinary result, so a caller
        // reads it as "fetched, and the document is blank".
        expect(r.result.isError, `raw: ${raw}`).toBeFalsy();
        expect(r.result.content[0].text, `raw: ${raw}`).toBe(svg);
      }
    } finally {
      site.stop();
    }
  });

  // An image the sniffer names is still sent as a picture, and what the fallback above must
  // not trade away.
  test("an image the sniffer names is still returned as an image block", async () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x01]);
    const site = serve(png, "image/png");
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.isError).toBeFalsy();
      expect(r.result.content[0].text).toContain("image/png");
      expect(r.result.content[1]).toMatchObject({ type: "image", mimeType: "image/png" });
      expect(r.result.content[1].data).toBe(Buffer.from(png).toString("base64"));
    } finally {
      site.stop();
    }
  });

  // The mismatch the image path exists to catch, and the case the SVG fallback must leave
  // alone: an image announced, and bytes that are neither a raster nor an SVG.
  test("an image/* whose bytes are not an image is still an error", async () => {
    const site = serve("this is not a JPEG", "image/jpeg");
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("is not an image format that can be shown");
    } finally {
      site.stop();
    }
  });
});

describe("mcp/files.ts", () => {
  /** A tree to work in, which is also the only place the server may reach. */
  function fixture(files: Record<string, string>): string {
    const root = mkdtempSync(join(tmpdir(), "atomaton-files-"));
    for (const [name, body] of Object.entries(files)) {
      const at = join(root, name);
      mkdirSync(dirname(at), { recursive: true });
      writeFileSync(at, body);
    }
    return root;
  }

  /**
   * One tool call, against a server started in `mode`.
   *
   * `readwrite` unless a test says otherwise: the mode is required and has no default,
   * so every start here passes one, and the tests that are about the mode itself pass
   * `readonly` or a broken value.
   */
  function call(
    root: string,
    name: string,
    args: Record<string, unknown>,
    mode = "readwrite",
  ) {
    return sendRequest(
      "files.ts",
      { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } },
      {},
      root,
      mode === "" ? [] : ["--mode", mode],
    );
  }

  /** The tools a start in `mode` advertises, and how it answered. */
  async function advertised(mode: string | undefined, root = process.cwd()): Promise<any> {
    return sendRequest(
      "files.ts",
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
      {},
      root,
      mode === undefined ? [] : ["--mode", mode],
    );
  }

  const NUMBERED = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`).join("\n");

  /**
   * The mode, which is the whole of what a read-only agent's confinement rests on.
   *
   * `files` and `files_readonly` are this one program, and the mode is what decides
   * whether the tools that write exist at all. It has no default: the entry that starts
   * the server is the only thing that knows which of the two it is meant to be, so a
   * start that does not say refuses to start rather than guessing — a `files_readonly`
   * that guessed `readwrite` is the reviewer editing the tree.
   */
  test("a start that does not name a mode refuses to start", () => {
    const r = Bun.spawnSync(["bun", "run", join(SCRIPTS_DIR, "files.ts")], {
      env: hermeticEnv(),
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(r.exitCode, "a start with no --mode must not serve anything").not.toBe(0);
    expect(r.stderr.toString()).toContain("--mode must be given exactly once");
  });

  test("a mode it does not have, and a mode given twice, both refuse", () => {
    const unknown = Bun.spawnSync(["bun", "run", join(SCRIPTS_DIR, "files.ts"), "--mode", "sideways"], {
      env: hermeticEnv(),
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(unknown.exitCode).not.toBe(0);
    expect(unknown.stderr.toString()).toContain("is not a mode this server has");

    const twice = Bun.spawnSync(
      ["bun", "run", join(SCRIPTS_DIR, "files.ts"), "--mode", "readwrite", "--mode", "readonly"],
      { env: hermeticEnv(), stdin: "ignore", stdout: "pipe", stderr: "pipe" },
    );
    expect(twice.exitCode).not.toBe(0);
    expect(twice.stderr.toString()).toContain("gave it 2 time(s)");
  });

  test("readwrite offers all six, and readonly the four that read", async () => {
    const names = async (mode: string) =>
      ((await advertised(mode)).result.tools as { name: string }[]).map((tool) => tool.name).sort();
    expect(await names("readwrite")).toEqual(["edit", "glob", "grep", "list", "read", "write"]);
    expect(await names("readonly")).toEqual(["glob", "grep", "list", "read"]);
  });

  /**
   * The second latch: a call to `edit` or `write` on a read-only server is refused by the
   * handler as well as left out of the list, and the answer says which mode it is rather
   * than that no such tool exists — "unknown tool" is true of the advertised list and
   * false about the program, and it invites `write` as the next attempt.
   */
  test("a write is refused in readonly mode, and nothing is written", async () => {
    const root = fixture({ "a.txt": "one\n" });
    for (const attempt of [
      { name: "edit", args: { path: "a.txt", old_string: "one", new_string: "two" } },
      { name: "write", args: { path: "a.txt", content: "two\n" } },
    ]) {
      const r = await call(root, attempt.name, attempt.args, "readonly");
      expect(r.result.isError, attempt.name).toBe(true);
      expect(r.result.content[0].text).toContain("--mode readonly");
    }
    expect(readFileSync(join(root, "a.txt"), "utf8"), "a refused write still wrote").toBe("one\n");
  });

  /**
   * The whole reason this server exists.
   *
   * A read that stops has to say where to start again. Without it an agent changes the
   * number it passed and tries once more -- measured, four reads of one file, because
   * `head: 760` and `head: 40` returned the same amount and nothing said why.
   */
  test("a truncated read names the offset to continue from", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const r = await call(root, "read", { path: "big.txt", offset: 5, limit: 10 });
    const text = r.result.content[0].text;
    expect(r.result.isError).toBe(false);
    expect(text).toContain("lines 5-14 of 40");
    expect(text).toContain("5\tline 5");
    expect(text).toContain("offset: 15");
    // The continuation, in the one argument a call is sure to carry. Every recorded
    // failure of this marker -- #607, #627, #644, #658 -- is a call whose second
    // argument never reached the server, so the marker names a `path` first and the
    // added `offset` second.
    expect(text).toContain('read(path: "big.txt:15")');
  });

  /**
   * The range a caller can always write, because it is the argument it always sends.
   * On #658's reviewer run the offset it meant to pass was absent from the recorded
   * call 11 reads out of 11, and the file was then unreadable past its first chunk.
   */
  test("a read takes its range from the path, so one argument is enough", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const both = (await call(root, "read", { path: "big.txt:5-14" })).result.content[0].text;
    expect(both).toContain("lines 5-14 of 40");
    expect(both).toContain("5\tline 5");
    expect(both).toContain("14\tline 14");

    // One line means "from here on": the same bound as `offset`, so a file is paged by
    // naming the line each time rather than by promising the end of it.
    const open = (await call(root, "read", { path: "big.txt:20" })).result.content[0].text;
    expect(open).toContain("lines 20-40 of 40");
  });

  test("an open-ended range stops where one read stops, and names what continues it", async () => {
    const long = Array.from({ length: 900 }, (_, i) => `line ${i + 1}`).join("\n");
    const root = fixture({ "long.txt": long });
    const text = (await call(root, "read", { path: "long.txt:20" })).result.content[0].text;
    expect(text).toContain(" of 900");
    expect(text).not.toContain("900\tline 900");
    expect(text).toContain('Continue with read(path: "long.txt:');
  });

  test("an offset and limit passed as arguments still win over the range in the path", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const text = (await call(root, "read", { path: "big.txt:5-14", limit: 2 })).result.content[0].text;
    expect(text).toContain("lines 5-6 of 40");
  });

  /**
   * #1060: one line wider than the whole budget.
   *
   * The answer was an empty body with a marker naming the position the caller had just
   * used -- `lines 1-0 of 1` with `Continue with read(path: "min.json:1")` -- so no read
   * ever got past the first character of a minified file, and "there is more" beside
   * nothing at all was the one shape that cannot be acted on. What comes back now is a
   * window of the line's characters, and the marker names the character the next window
   * starts at, in `path` because that is the argument a call is sure to carry.
   */
  test("a line wider than one result comes back in character windows that advance", async () => {
    const line = `{"k":"${"x".repeat(30_000)}"}`;
    const root = fixture({ "min.json": line });

    /** The characters of line 1 an answer carries, and the position it continues at. */
    const window = (text: string) => {
      expect(text).toContain("min.json lines 1-1 of 1");
      const body = text.slice(text.indexOf("\n\n") + 2).split("\n\n[")[0] ?? "";
      const said = /^1\t(.*?)(?: \.\.\. \[line 1 cut for display: characters (\d+)-(\d+) of (\d+)\])?$/s.exec(body);
      expect(said, body.slice(0, 80)).not.toBeNull();
      const [, carried = "", first, , of] = said!;
      const next = /Continue with read\(path: "min\.json:1@(\d+)"\)/.exec(text)?.[1];
      return { chars: carried, cut: first !== undefined, from: first === undefined ? null : Number(first), next: next === undefined ? null : Number(next) };
    };

    const first = window((await call(root, "read", { path: "min.json" })).result.content[0].text);
    // Non-empty, and a real window rather than a promise of one: what the whole budget
    // can afford of the line is here.
    expect(first.chars.length).toBeGreaterThan(1_000);
    expect(first.cut).toBe(true);
    expect(first.from).toBe(1);
    // The marker is a position inside the line, not the one this read was given.
    expect(first.next).toBe(first.chars.length + 1);

    // Following the marker reaches the end of the line, one window at a time, with no
    // position ever repeated -- which is what the old marker did forever.
    let gathered = first.chars;
    let at = first.next;
    const seen = new Set<number>();
    while (at !== null) {
      expect(seen.has(at), `character ${at} was named twice`).toBe(false);
      seen.add(at);
      const step = window((await call(root, "read", { path: `min.json:1@${at}` })).result.content[0].text);
      if (step.from !== null) expect(step.from).toBe(at);
      gathered += step.chars;
      at = step.next;
    }
    expect(gathered).toBe(line);
    // More than one window: a 30,000-character line takes several, which is the point.
    expect(seen.size).toBeGreaterThan(1);
  });

  test("a character position past the end of its line is named, not silently emptied", async () => {
    const root = fixture({ "small.txt": "short\n" });
    const r = await call(root, "read", { path: "small.txt:1@99" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("is past its end");
  });

  test("a file whose name holds a colon is read as named, not as a range", async () => {
    const root = fixture({ "odd:12": "colon in the name\n" });
    const text = (await call(root, "read", { path: "odd:12" })).result.content[0].text;
    expect(text).toContain("colon in the name");
    expect(text).toContain("lines 1-1 of 1");
  });

  test("a range that ends before it starts is an error naming the range", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const r = await call(root, "read", { path: "big.txt:20-10" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("is not a range");
  });

  test("a read that reaches the end says nothing about continuing", async () => {
    const root = fixture({ "small.txt": "one\ntwo\n" });
    const text = (await call(root, "read", { path: "small.txt" })).result.content[0].text;
    expect(text).toContain("lines 1-2 of 2");
    expect(text).not.toContain("offset:");
  });

  test("an offset past the end is an error, not an empty result", async () => {
    const root = fixture({ "small.txt": "one\n" });
    const r = await call(root, "read", { path: "small.txt", offset: 9 });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("past the end");
  });

  test("grep returns file and line, and says when it stopped early", async () => {
    const root = fixture({ "a.ts": "const x = 1;\nconst wanted = 2;\n", "b.md": "wanted\n" });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "*.ts" })).result.content[0].text;
    expect(text).toContain("a.ts:2:");
    // `glob` kept the markdown file out, so its line is not here.
    expect(text).not.toContain("b.md");

    // #1060: stopped by the budget or by `max_matches`, the answer says so either way,
    // and a limit that stopped the search never leaves its count presented as a total.
    const budget = (await call(root, "grep", { pattern: "wanted", path: ".", max_matches: 60 })).result.content[0].text;
    expect(budget.startsWith("2 matching line(s) under")).toBe(true);

    const capped = (await call(root, "grep", { pattern: "wanted", path: ".", max_matches: 1 })).result.content[0].text;
    expect(capped.startsWith("at least 2 matching line(s) under")).toBe(true);
    expect(capped).toContain("max_matches 1 reached");
  });

  /**
   * #918: the count line and the truncation note are two numbers about the same
   * matches, and they have to be the same number. A first matching line wider than the
   * whole output budget used to be dropped with nothing shown in its place, so the
   * answer read "0 matching line(s)" beside "[4 or more further lines]" -- and a caller
   * that believes the 0 takes the search as finished and stops, which is the one thing
   * a grep answer must not say about a pattern that is in the tree.
   *
   * A cut of that line is what the budget can hold, and the count is what the search
   * found rather than what survived the budget: shown lines plus the lines the note
   * says were left out add up to the count line, every time.
   *
   * Which matches survive the budget depends on the order the search reaches them in,
   * and a whole-tree search's visit order is the filesystem's readdir order — on #944
   * that flipped between CI runs on unchanged code and reddened pull requests that did
   * not touch this tool. So the orders are named as `path` operands, which grep visits
   * in argv order, and both are asserted: wide line first exercises the cut, small
   * lines first exercise the note. The count line is the same number under both.
   */
  test("a first match wider than the budget is shown cut, and the count counts the matches", async () => {
    const giant = `wanted=${"x".repeat(9000)}`;
    const root = fixture({
      "big.txt": `${giant}\nplain wanted line\n`,
      "small.txt": "wanted here\nwanted there\n",
    });

    // Wide line first: the budget can still afford the cut, so the over-long line is
    // shown truncated and the three small matches behind it reach the caller.
    const wideFirst = (await call(root, "grep", { pattern: "wanted", path: ["big.txt", "small.txt"] }))
      .result.content[0].text;
    // The four matching lines are in the tree, so four is what the count says -- not the
    // one budget-sized line the search could show.
    expect(wideFirst.startsWith("4 matching line(s) under")).toBe(true);
    expect(wideFirst).toContain("big.txt:1:wanted=");
    expect(wideFirst).toMatch(/\[line truncated for display: showing first 2000 of \d+ chars\]/);
    expect(wideFirst).toContain("big.txt:2:plain wanted line");
    expect(wideFirst).toContain("small.txt:1:wanted here");
    expect(wideFirst).toContain("small.txt:2:wanted there");
    // Nothing was left out, so there is nothing to warn about -- and no empty body.
    expect(wideFirst).not.toContain("further lines");

    // Small lines first: the budget is spent by the time the wide line arrives, so it
    // is dropped rather than cut, and the note is what carries it -- two shown, two in
    // the note, four in the count. The dropped line is never shown and no cut marker
    // appears: this is the shape the flipped walk order produced on CI (#944).
    const smallFirst = (await call(root, "grep", { pattern: "wanted", path: ["small.txt", "big.txt"] }))
      .result.content[0].text;
    expect(smallFirst.startsWith("4 matching line(s) under")).toBe(true);
    expect(smallFirst).toContain("small.txt:1:wanted here");
    expect(smallFirst).toContain("small.txt:2:wanted there");
    expect(smallFirst).toContain("[2 or more further lines.");
    expect(smallFirst).not.toContain("big.txt:1");
    expect(smallFirst).not.toMatch(/\[line truncated for display/);
    const droppedBody = smallFirst.slice(smallFirst.indexOf("\n\n") + 2, smallFirst.indexOf("\n\n["));
    expect(droppedBody.split("\n")).toHaveLength(2);

    // `max_matches` bounds what is shown, and with the cap reached the search itself
    // stopped counting: the count line says "at least" rather than claiming a total.
    const one = fixture({ "big.txt": `${giant}\nplain wanted line\n` });
    const capped = (await call(one, "grep", { pattern: "wanted", path: ".", max_matches: 1 })).result.content[0].text;
    expect(capped.startsWith("at least 2 matching line(s) under")).toBe(true);
    expect(capped).toContain("max_matches 1 reached");
    // One line shown, and the answer says the number above is not the total.
    const body = capped.slice(capped.indexOf("\n\n") + 2, capped.indexOf("\n\n["));
    expect(body.split("\n")).toHaveLength(1);

    // Which is the whole of it: "0" is a thing only the no-match answer says.
    for (const answer of [wideFirst, smallFirst, capped]) expect(answer).not.toContain("0 matching line(s)");
  });

  /**
   * A search whose operands resolve to exactly one file used to answer in bare
   * `1:wanted` lines: GNU grep omits the file name when it has a single file to search,
   * and the argv had no -H to hold it on (#729). The file on every match is the tool's
   * own promise, so it holds however the search got to one file -- a path naming the
   * file, and a path-glob whose walk resolved the same file alone.
   */
  test("a search that comes down to one file still names the file", async () => {
    const root = fixture({ "one.ts": "wanted\n", "other.md": "wanted\n" });

    const named = (await call(root, "grep", { pattern: "wanted", path: "one.ts" })).result.content[0].text;
    expect(named).toContain("one.ts:1:wanted");

    const globbed = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*.ts" })).result.content[0].text;
    expect(globbed).toContain("one.ts:1:wanted");
    expect(globbed).not.toContain("other.md");
  });

  test("a pattern that matches nothing says so rather than failing", async () => {
    const root = fixture({ "a.ts": "nothing here\n" });
    const r = await call(root, "grep", { pattern: "absent", path: "." });
    expect(r.result.isError).toBe(false);
    expect(r.result.content[0].text).toContain("No match");
  });

  /**
   * #1033: `case_sensitive` is optional with a default of true, so the answer to a caller
   * who asked for case-insensitivity and the answer to one who never mentioned it were
   * the same shape — and "No match" reads as the pattern's verdict either way, when all
   * it may mean is that the line is spelled with other capitals. Both ends of the tool
   * name the rule that actually ran, a count line and a no-match line alike.
   */
  test("grep names the case rule it applied, on a match and on a miss", async () => {
    const root = fixture({ "a.ts": "const Wanted = 1;\n" });

    // Default: case-sensitive, so the lowercase pattern is a miss and says which rule
    // made it one.
    const missed = (await call(root, "grep", { pattern: "wanted", path: "." })).result.content[0].text;
    expect(missed).toContain("No match");
    expect(missed).toContain("(case-sensitive)");

    // The same pattern, still the default: the capital is matched and the count line
    // carries the rule.
    const matched = (await call(root, "grep", { pattern: "Wanted", path: "." })).result.content[0].text;
    expect(matched.startsWith("1 matching line(s) under")).toBe(true);
    expect(matched).toContain("(case-sensitive):");
    expect(matched).toContain("a.ts:1:const Wanted = 1;");

    // Asked for case-insensitivity, and the answer says so rather than leaving the
    // caller to remember the argument.
    const folded = (await call(root, "grep", { pattern: "wanted", path: ".", case_sensitive: false })).result.content[0].text;
    expect(folded).toContain("(case-insensitive):");
    expect(folded).toContain("a.ts:1:const Wanted = 1;");
  });

  /**
   * `context` is the lines around each match, on the search itself. It is the one
   * argument of this tool no test covered when #627 was filed, and the one whose
   * absence the #607 report felt: line numbers alone answer where a thing is, not
   * what it reads like, so the caller re-opened the file for every hit.
   */
  test("grep returns the lines around a match when context says so", async () => {
    const root = fixture({
      "one.ts": "keep1\nkeep2\nhit one\nkeep3\nkeep4\n",
      "two.ts": "keep1\nhit two\nkeep2\n",
    });
    const r = await call(root, "grep", { pattern: "hit", path: ["one.ts", "two.ts"], context: 1 });
    expect(r.result.isError).toBe(false);
    const text = r.result.content[0].text;
    expect(text).toContain("line(s), match and context");
    expect(text).toContain("one.ts:3:hit one");
    expect(text).toContain("one.ts-2-keep2");
    expect(text).toContain("one.ts-4-keep3");
    expect(text).toContain("two.ts:2:hit two");
    expect(text).toContain("two.ts-1-keep1");
  });

  /**
   * The refusal for a search that names no place. `path` became required (#1029) because
   * the model that omitted it did so silently, and every such call searched the whole
   * tree: the observed shape was a `path` the caller meant to pass and never emitted.
   * The schema's own message for a missing key is "Invalid input", which reads as a bad
   * value rather than a missing one, so the refusal says what to write instead.
   */
  test("a grep that names no place is refused, and the refusal says to pass path", async () => {
    const root = fixture({ "wanted.ts": "wanted\n" });
    const r = await call(root, "grep", { pattern: "wanted" });
    expect(r.result.isError).toBe(true);
    const text = r.result.content[0].text;
    expect(text).toContain("path");
    // The whole-tree spelling, so a caller looking for one is not left guessing.
    expect(text).toContain('path: "."');
    // And refused rather than answered: nothing was searched behind the missing argument.
    expect(text).not.toContain("wanted.ts:1");
  });

  /**
   * The half the model sees before it calls: the advertised schema lists `path` in
   * `required`, so the constraint reaches it in the tool list rather than only in a
   * refusal after the call.
   */
  test("grep advertises path as required", async () => {
    const tools = (await advertised("readonly")).result.tools as { name: string; inputSchema: any }[];
    const grep = tools.find((tool) => tool.name === "grep")!;
    expect(grep.inputSchema.required).toContain("path");
  });

  /**
   * `path` is required, so the whole-tree search is spelled `path: "."` -- and that
   * spelling is the one the default skips belong to, because it is the one whose volume
   * the caller did not choose. `node_modules/` rows used to reach a call that named no
   * place at all, which was every call the model omitted its optional second argument
   * from: the shape recorded on these reports, and the reason the argument is required
   * now (#1029). A narrower place is searched exactly as named, with no default skip.
   */
  test("a whole-tree search is `path: \".\"`: node_modules and .git skipped, named, and a way back", async () => {
    const root = fixture({
      "wanted.ts": "wanted\n",
      "node_modules/pkg/index.js": "wanted\n",
      ".git/config": "[core]\nwanted\n",
    });
    const scoped = await call(root, "grep", { pattern: "wanted", path: "." });
    expect(scoped.result.isError).toBe(false);
    const text = scoped.result.content[0].text;
    expect(text).toContain("wanted.ts:1:");
    expect(text).not.toContain("node_modules/pkg");
    expect(text).not.toContain(".git/");
    expect(text).toContain("node_modules and .git skipped");

    // `exclude: []` is the way back, and it reads the same on the whole-tree spelling:
    // both directories the default keeps out hold a hit, and both are reached.
    const everything = await call(root, "grep", { pattern: "wanted", path: ".", exclude: [] });
    expect(everything.result.content[0].text).toContain("node_modules/pkg/index.js:1:");
    expect(everything.result.content[0].text).toContain(".git/config:2:");

    // Naming a place binds the search to it, and turns the note and the defaults off:
    // this fixture's package directory holds a hit, and the search that names it finds
    // it -- one place or an array of one, since neither is the whole tree.
    for (const path of ["node_modules", ["node_modules"]]) {
      const named = await call(root, "grep", { pattern: "wanted", path });
      expect(named.result.isError, JSON.stringify(path)).toBe(false);
      const namedText = named.result.content[0].text;
      expect(namedText, JSON.stringify(path)).toContain("node_modules/pkg/index.js:1:");
      expect(namedText, JSON.stringify(path)).not.toContain("skipped");
    }
  });

  /**
   * `path` accepts one place or several, and the advertised schema is an `anyOf` of a
   * string and an array. A model reaching for "several" can send the array serialised
   * — `'["src/one.ts","src/deep"]'` — which the string arm accepts, so the whole text
   * reached `grep` as one path and the error named a file that does not exist. Both
   * spellings have to search the same places.
   */
  test("grep accepts several places, spelled as an array or as its JSON text", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      "src/deep/two.ts": "wanted\n",
      "other/three.ts": "wanted\n",
    });
    const asArray = (await call(root, "grep", { pattern: "wanted", path: ["src/one.ts", "src/deep"] })).result;
    const asText = (await call(root, "grep", { pattern: "wanted", path: '["src/one.ts","src/deep"]' })).result;
    expect(asArray.isError).toBe(false);
    expect(asText.isError).toBe(false);
    expect(asArray.content[0].text).toBe(asText.content[0].text);
    expect(asText.content[0].text).toContain("src/one.ts:1:");
    expect(asText.content[0].text).toContain("src/deep/two.ts:1:");
    expect(asText.content[0].text).not.toContain("other/three.ts");
    // A string that is not a serialised list stays one path, so an ordinary miss still
    // reports a missing file rather than searching something the caller did not name.
    const literal = (await call(root, "grep", { pattern: "wanted", path: "src/nope" })).result;
    expect(literal.isError).toBe(true);
  });

  /**
   * #919: an operand held by another operand was searched twice over -- once as the
   * file it is, once when the recursion of the one holding it reached it -- so the
   * count quietly said more than the tree agreed to, and one match came back under
   * both spellings (`src/one.ts:1` from its own operand, `./src/one.ts:1` from the
   * recursion). The question the count answers is what the named places resolve to,
   * so each file is searched once and the count agrees with shell grep over the same
   * resolution.
   */
  test("an operand contained in another operand is searched once, not twice over", async () => {
    const root = fixture({
      "src/one.ts": "wanted\nalso wanted\n",
      "src/deep/two.ts": "wanted\n",
      "top.ts": "wanted\n",
    });
    // File beside the directory holding it: every match exactly one line, under the
    // spelling the recursion produces, whichever operand named it.
    const text = (await call(root, "grep", { pattern: "wanted", path: ["src/one.ts", "."] })).result
      .content[0].text;
    expect(text.startsWith("4 matching line(s) under")).toBe(true);
    for (const line of ["src/one.ts:1:", "src/one.ts:2:", "src/deep/two.ts:1:", "top.ts:1:"]) {
      expect(text.split("\n").filter((row: string) => row.includes(line)), line).toHaveLength(1);
    }

    // The count is the count the same resolution reaches when handed to shell grep:
    // the operands name one union of places, and that union holds four lines.
    const shelled = Bun.spawnSync(
      ["grep", "-E", "-n", "-H", "-I", "-r", "-e", "wanted", "--", "."],
      { cwd: root, stdout: "pipe", stderr: "pipe" },
    );
    const shellLines = shelled.stdout.toString().split("\n").filter((row) => row.length > 0);
    expect(shellLines, shellLines.join("\n")).toHaveLength(4);

    // A directory held by another directory is the same double, and here both
    // spellings agree (the recursion from `src` spells the file as the operand
    // did, `src/deep/two.ts:` twice over): the subtree is searched once.
    const held = (await call(root, "grep", { pattern: "wanted", path: ["src/deep", "src"] })).result
      .content[0].text;
    expect(held.startsWith("3 matching line(s) under")).toBe(true);
    expect(held.split("\n").filter((row: string) => row.includes("src/deep/two.ts:1:"))).toHaveLength(1);

    // A miss the drop would have hidden stays an error naming the miss: the drop is
    // for operands the traversal reaches, not for places that are not there, and
    // the single-path error shape below stays for this one (#922 review).
    const absent = await call(root, "grep", { pattern: "wanted", path: ["src/nope", "."] });
    expect(absent.result.isError).toBe(true);
    expect(absent.result.content[0].text).toContain("src/nope");

    // A file named directly from inside a directory the skip flags carve out stays
    // searched: --exclude-dir stops the descent at that name, and --exclude tests
    // the file's own, so the hold did not reach it and the operand is what does.
    const carved = fixture({
      "node_modules/pkg/index.js": "wanted\n",
      "top.ts": "wanted\n",
    });
    const guarded = (await call(carved, "grep", {
      pattern: "wanted",
      path: ["node_modules/pkg/index.js", "."],
      exclude: ["node_modules"],
    })).result.content[0].text;
    expect(guarded.startsWith("2 matching line(s) under")).toBe(true);
    expect(guarded).toContain("node_modules/pkg/index.js:1:");
    expect(guarded).toContain("top.ts:1:");
  });

  test("glob finds files by path and grep finds them by content", async () => {
    const root = fixture({ "src/one.ts": "alpha\n", "src/deep/two.ts": "beta\n", "notes.md": "alpha\n" });
    const text = (await call(root, "glob", { pattern: "src/**/*.ts" })).result.content[0].text;
    expect(text).toContain("src/one.ts");
    expect(text).toContain("src/deep/two.ts");
    expect(text).not.toContain("notes.md");
  });

  // #723, twice in one run: a glob with a path in it (the `src/**/*.ts` spelling)
  // never reached a single file -- `--include` matches file names, not paths, so the
  // glob read as "files named like that", named none, and the search answered No
  // match for a pattern that was in fact there. The path form is resolved before
  // grep runs, the way the `glob` tool reads the same spelling, so a hit found by
  // `glob` is found by `grep` under the same glob. (The spelling is written out
  // here in line comments: inside a block comment it closes with the same
  // `*/` a globstar is made of.)
  test("a glob with a path in it matches whole paths, the way glob does", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      "src/deep/two.ts": "wanted\n",
      "other/three.ts": "wanted\n",
      "tests/four.ts": "wanted\n",
    });
    // The spelling #723 was filed with, and the shorter one a caller reaches for
    // next: both mean every file under src, and neither touches the other trees.
    for (const glob of ["src/**/*.ts", "src/**"]) {
      const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob })).result.content[0].text;
      expect(text, glob).toContain("src/one.ts:1:");
      expect(text, glob).toContain("src/deep/two.ts:1:");
      expect(text, glob).not.toContain("other/three.ts");
      expect(text, glob).not.toContain("tests/four.ts");
    }

    // Naming the directory does not strip the prefix its spelling carries: the
    // pattern is read as a whole path either way. One glob then holds several
    // places without naming them twice.
    const prefixed = (await call(root, "grep", { pattern: "wanted", glob: "**/*.ts", path: ["src", "tests"] })).result
      .content[0].text;
    expect(prefixed).toContain("src/one.ts:1:");
    expect(prefixed).toContain("src/deep/two.ts:1:");
    expect(prefixed).toContain("tests/four.ts:1:");
    expect(prefixed).not.toContain("other/three.ts");
  });

  // #2307: `--include` and `--exclude` do not expand braces, so `*.{ts,md}` named no
  // file and answered No match, or left out nothing.
  test("a name glob with braces searches every alternative and nothing else", async () => {
    const root = fixture({
      "one.ts": "wanted\n",
      "deep/two.md": "wanted\n",
      "three.js": "wanted\n",
    });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "*.{ts,md}" })).result
      .content[0].text;
    expect(text).toContain("one.ts:1:");
    expect(text).toContain("deep/two.md:1:");
    expect(text).not.toContain("three.js");
  });

  test("an exclude with braces leaves out every alternative, files and directories alike", async () => {
    const root = fixture({
      "one.ts": "wanted\n",
      "deep/two.md": "wanted\n",
      "three.js": "wanted\n",
      "dist/four.js": "wanted\n",
      "build/five.js": "wanted\n",
    });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", exclude: ["*.{ts,md}", "{dist,build}"] }))
      .result.content[0].text;
    expect(text.startsWith("1 matching line(s) under")).toBe(true);
    expect(text).toContain("three.js:1:");
  });

  /**
   * #728: `dot: false` made every wildcard stop at hidden trees, and the miss was the
   * quiet kind -- a double-star glob for SKILL.md answered 9 where the tree held 20,
   * and only the count betrayed it. Hidden directories are matched now, and the one
   * that stays out is `.git`: the scan does pass over it, and the results are
   * filtered -- a pattern spelled at `.git` answers the contract instead of walking
   * its history, and naming `.git` as the place finds nothing either (#730 review).
   */
  test("a wildcard reaches hidden directories, and .git is filtered out of every answer", async () => {
    const named = ".github/atomaton/skills/security/atomaton-surface/SKILL.md";
    const root = fixture({
      [named]: "# atomaton-surface\n",
      "src/content/skills/project/conventions/SKILL.md": "# conventions\n",
      "src/content/skills/writing/japanese/SKILL.md": "# japanese\n",
      // Hidden but not .git -- a hidden file a wildcard matches is an answer, not a miss.
      "src/.hidden.txt": "found\n",
      // A directory merely named like .git is content, not history: the test is on
      // whole segments. Its neighbour under a directory actually named .git is not.
      "vendor/.git-somewhere/config": "found\n",
      "vendor/.git/config": "[core]\n",
      ".git/config": "[core]\n",
      ".git/HEAD": "ref: refs/heads/main\n",
      ".git/hooks/pre-commit.sample": "sample\n",
    });
    const wildcard = (await call(root, "glob", { pattern: "**/SKILL.md" })).result.content[0].text;
    const literal = (await call(root, "glob", { pattern: ".github/atomaton/skills/security/*/SKILL.md" })).result
      .content[0].text;
    // The hidden copy found by `**` is the one found by spelling the hidden path --
    // one walk answering both spellings, not two tools disagreeing about the tree.
    expect(wildcard).toContain(named);
    expect(literal).toContain(named);
    expect(wildcard).toContain("src/content/skills/project/conventions/SKILL.md");

    const everything = (await call(root, "glob", { pattern: "**/*" })).result.content[0].text;
    expect(everything).toContain("src/.hidden.txt");
    // Close in name, different verdicts: `.git-somewhere` is a whole segment of its
    // own and stays; the entries under a directory named `.git`, at any depth, go.
    expect(everything).toContain("vendor/.git-somewhere/config");
    expect(everything).not.toContain("vendor/.git/config");
    expect(everything).not.toContain(".git/");
    expect((await call(root, "glob", { pattern: ".git/config" })).result.content[0].text).toBe(
      `No file matches .git/config under ${root}.`,
    );
    // Naming .git as the place reaches nothing either (#730 review): the scan spells
    // hits relative to the root there, so the drop has to test the path each hit
    // resolves to, not the hit -- `config` carries no segment, `.git/config` does.
    expect((await call(root, "glob", { pattern: "**/*", path: ".git" })).result.content[0].text).toBe(
      "No file matches **/* under .git.",
    );
  });

  /**
   * #728 on grep's side: the path-shaped glob walked with `dot: false` too, so the
   * tree the name branch searched could be silently halved by the spelling of a glob.
   * Hidden trees are walked now, and the skips are what hold `.git` out -- including
   * `exclude: []`, which is the way back everywhere and no longer depends on which
   * branch the glob took.
   */
  test("a path-shaped glob reaches hidden trees, under the same skips as the name branch", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      ".github/atomaton/rules/one.json": "wanted\n",
      ".github/atomaton/rules/two.json": "wanted\n",
      ".git/config": "[core]\nwanted-in-git\n",
      ".git/HEAD": "ref\n",
    });
    const hidden = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*.json" })).result.content[0].text;
    expect(hidden).toContain(".github/atomaton/rules/one.json:1:");
    expect(hidden).toContain(".github/atomaton/rules/two.json:1:");

    // Whole tree, no skips asked: .git holds a hit, and it is not in the answer ---
    // the walk applies the same names the flags apply on the name branch.
    const whole = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*" })).result.content[0].text;
    expect(whole).toContain(".github/atomaton/rules/one.json:1:");
    expect(whole).toContain("src/one.ts:1:");
    expect(whole).not.toContain(".git/");

    // `exclude: []` is the documented way back, and it reads the same both ways.
    const back = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*", exclude: [] })).result.content[0].text;
    expect(back).toContain(".git/config:2:");
  });

  /**
   * The two ways a file-filtered search can come back empty, each saying which of
   * the two emptied it: no file the glob names -- that answer names the glob, and
   * never uses the No match wording a caller reads as the pattern's verdict -- or
   * files it names that every skip set removed, named with the way back.
   */
  test("an empty file filter says the glob is the empty part, not the pattern", async () => {
    const root = fixture({ "src/one.ts": "wanted\n", "node_modules/pkg/two.ts": "wanted\n" });

    const nothing = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "nope/**/*.ts" })).result;
    expect(nothing.isError).toBe(false);
    expect(nothing.content[0].text).toContain("No file under");
    expect(nothing.content[0].text).toContain("nope/**/*.ts");
    expect(nothing.content[0].text).not.toContain("No match for");

    // Both defaults name themselves here: the only matches the glob had were the
    // ones the default skips took away. The pattern ran over zero files either way.
    const allSkipped = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "node_modules/**/*.ts" })).result
      .content[0].text;
    expect(allSkipped).toContain("skipped");
    expect(allSkipped).toContain("node_modules and .git skipped");
    expect(allSkipped).not.toContain("No match for");
  });

  /**
   * Ambiguity is refused rather than resolved: a caller that meant the second one has
   * no way to say so, and an edit made to the wrong line is found much later than an
   * error.
   */
  test("edit refuses text that appears more than once", async () => {
    const root = fixture({ "a.ts": "let x = 1;\nlet x = 1;\n" });
    const r = await call(root, "edit", { path: "a.ts", old_string: "let x = 1;", new_string: "let y = 2;" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("appears 2 times");

    const all = await call(root, "edit", {
      path: "a.ts", old_string: "let x = 1;", new_string: "let y = 2;", replace_all: true,
    });
    expect(all.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("let y = 2;\nlet y = 2;\n");
  });

  test("edit refuses text that is not there", async () => {
    const root = fixture({ "a.ts": "let x = 1;\n" });
    const r = await call(root, "edit", { path: "a.ts", old_string: "absent", new_string: "x" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("not in");
  });

  /**
   * A replacement is text, not a template. `String.prototype.replace` reads `$&`,
   * `` $` ``, `$'` and `$$` in a string replacement as patterns -- the whole match,
   * the text before it, the text after it, a dollar -- and a comment explaining
   * replacement patterns is exactly when an editor writes one. Observed on the
   * customer-doc skill: an edit whose `new_string` mentioned those sequences, sent
   * with no error, grew the file from 41 lines to 1436 -- the match, its before and
   * its after, injected at the match. The single-occurrence path goes through a
   * function, whose return value is taken literally.
   */
  test("edit keeps the replacement patterns in new_string literal", async () => {
    const root = fixture({ "a.ts": "alpha beta gamma\n" });
    const r = await call(root, "edit", {
      path: "a.ts",
      old_string: "beta",
      new_string: "beta ($& $` $' $$)",
    });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("alpha beta ($& $` $' $$) gamma\n");
  });

  /** `replace_all` joined literally already; the invariant is pinned so it stays so. */
  test("replace_all keeps the same sequences literal too", async () => {
    const root = fixture({ "a.ts": "beta\nbeta\n" });
    const r = await call(root, "edit", {
      path: "a.ts",
      old_string: "beta",
      new_string: "$& $' $$",
      replace_all: true,
    });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("$& $' $$\n$& $' $$\n");
  });

  test("write creates the directories above the file", async () => {
    const root = fixture({});
    const r = await call(root, "write", { path: "a/b/c.txt", content: "made" });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a/b/c.txt"), "utf8")).toBe("made");
  });

  /**
   * The containment the official server gave by being handed one directory. `../`
   * resolves before the comparison, so walking out is refused rather than followed.
   */
  test("a path outside the roots is refused and says what is allowed", async () => {
    const root = fixture({ "a.ts": "x\n" });
    const r = await call(root, "read", { path: "../../../etc/passwd" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
  });

  /**
   * `../` is the escape the lexical check does catch. A symlink is the one it does not:
   * the argument is spelled inside the tree, and the file it opens is not. Both places
   * here are ordinary directories under tmpdir; only one of them is where the server
   * was started.
   */
  function linkInside(root: string, name: string, target: string): void {
    const at = join(root, name);
    mkdirSync(dirname(at), { recursive: true });
    symlinkSync(target, at);
  }

  test("a symlink inside the tree cannot read a file outside it", async () => {
    const elsewhere = fixture({ "secret.txt": "not for this tree\n" });
    const root = fixture({ "a.ts": "x\n" });
    linkInside(root, "escape", elsewhere);

    const r = await call(root, "read", { path: "escape/secret.txt" });
    expect(r.result.isError).toBe(true);
    const text = r.result.content[0].text;
    expect(text).toContain("outside the directories");
    // The root is named as the reach check resolved it, which is the same string as
    // `root` everywhere the tmpdir is not itself behind a link (macOS: /var).
    expect(text).toContain(realpathSync(root));
  });

  /** The same escape through a link to the file itself, plainly named. */
  test("a symlink inside the tree cannot edit a file outside it", async () => {
    const elsewhere = fixture({ "target.txt": "original\n" });
    const root = fixture({});
    linkInside(root, "escape.txt", join(elsewhere, "target.txt"));

    const r = await call(root, "edit", { path: "escape.txt", old_string: "original", new_string: "changed" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(readFileSync(join(elsewhere, "target.txt"), "utf8")).toBe("original\n");
  });

  /**
   * The case the resolved tail exists for: nothing of the named file is there yet, so
   * the link is above it and only the canonicalized parent can tell where the new file
   * would land. Nothing may be created on the other side of the refusal.
   */
  test("a symlink inside the tree cannot write a new file outside it", async () => {
    const elsewhere = fixture({});
    const root = fixture({});
    linkInside(root, "escape", elsewhere);

    const r = await call(root, "write", { path: "escape/new/deep.txt", content: "made" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(existsSync(join(elsewhere, "new"))).toBe(false);
  });

  /** Resolution must not break the links that stay inside the tree. */
  test("a symlink that points inside the tree still reads", async () => {
    const root = fixture({ "real/notes.txt": "reachable\n" });
    linkInside(root, "alias", join(root, "real"));

    const r = await call(root, "read", { path: "alias/notes.txt" });
    expect(r.result.isError).toBe(false);
    expect(r.result.content[0].text).toContain("reachable");
  });

  /**
   * A link whose target is not there yet: the one shape a write could follow out.
   * `realpathSync` refuses it — there is no file to resolve — and a check that reads
   * that refusal as "not there" hands the link back unchanged as a tail component.
   * `writeFileSync` then follows it and creates the outside file, so the case above,
   * whose link points at a directory that does exist, passes while this one escapes.
   */
  test("a dangling symlink inside the tree cannot write the file outside it names", async () => {
    const elsewhere = fixture({});
    const root = fixture({});
    linkInside(root, "trap", join(elsewhere, "created.txt"));

    const r = await call(root, "write", { path: "trap", content: "made" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(existsSync(join(elsewhere, "created.txt"))).toBe(false);

    // A target spelled from the link's own directory is the same answer: the one
    // relative spelling cannot be allowed to be the way around an absolute one.
    linkInside(root, "trap-rel", relative(root, join(elsewhere, "also.txt")));
    const spelled = await call(root, "write", { path: "trap-rel", content: "made" });
    expect(spelled.result.isError).toBe(true);
    expect(existsSync(join(elsewhere, "also.txt"))).toBe(false);
  });
});

describe("mcp/search.ts", () => {
  /**
   * This server used to be the one with no test at all.
   *
   * It imported `@huggingface/transformers` at module scope, so starting it cost the
   * import before it answered anything: the suite went from 42s to 3m28s and still
   * timed out. The note that stood here said to delete it if the import ever became
   * lazy. It has -- `loadRerankerOnce` imports the package when a search actually
   * reranks -- and starting the server now takes about a second.
   *
   * What this covers is that it starts and advertises what it should. Its own logic,
   * ranking and chunk selection, is pure and tested in `shared/bm25.ts`.
   */
  test("starts without loading the reranker, and advertises both searches", async () => {
    const r = await sendRequest("search.ts", { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} });
    const names = r.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("search_code");
    expect(names).toContain("search_issues");
  });

  /**
   * `initialize` must not wait on the model host. The preload starts after the
   * handshake, so an endpoint that accepts the connection and never answers (a
   * silent local socket here) cannot delay it. Where `@huggingface/transformers` is
   * not installed the import fails fast and this proves the handshake only; the
   * silent-endpoint hang itself was measured separately, in the PR body.
   */
  test("initialize answers within seconds while the model host never responds", async () => {
    const { createServer } = await import("node:net");
    const silent = createServer(() => {});
    await new Promise<void>((r) => silent.listen(0, "127.0.0.1", r));
    try {
      const port = (silent.address() as { port: number }).port;
      const started = Date.now();
      const r = await sendRequest("search.ts", INIT_REQUEST, { HF_ENDPOINT: `http://127.0.0.1:${port}` });
      expect(r.result.serverInfo.name).toBe("atomaton-search-mcp");
      expect(Date.now() - started).toBeLessThan(4000);
    } finally {
      silent.close();
    }
  });

  /**
   * `limit`'s description and its validation said different things.
   *
   * The prose promised "At most 20: … so a larger number returns 20" — a clamped
   * answer — and the schema refuses one instead, so a caller that read the prose and
   * asked for 30 got a tool error where the description had promised 20 results. The
   * numbers were typed into both places separately; they are now published from the
   * constants the handler uses, and this holds the two halves together (#1064).
   */
  test("search_issues advertises the limit it actually enforces", async () => {
    const r = await sendRequest("search.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    const limit = r.result.tools.find((t: { name: string }) => t.name === "search_issues").inputSchema.properties.limit;
    expect(limit.maximum).toBe(20);
    expect(limit.description).toContain("Defaults to 3");
    expect(limit.description).toContain("At most 20");
    expect(limit.description).not.toContain("returns 20");
  });

  /**
   * The index's end to end: a fetched issue, a save to a real git remote, and the
   * report that runs when the save fails.
   *
   * Nothing of `loadIndex` is tested above this, and the failure that reached the
   * issue (#849) lived exactly here: a save that answered a boolean and threw the
   * git output away, so a search could say "could not save" with no cause behind it,
   * repeatedly, and nothing anywhere to read. These tests hold the two halves of
   * that: a failing save's report carries the git reason, and a working save says
   * nothing -- with the index actually on the branch, so a report is not a stand-in
   * for a write.
   */
  const RUNS_AS_ROOT = process.getuid?.() === 0;

  function searchIndexFixture(): { root: string; remote: string; work: string } {
    const root = mkdtempSync(join(tmpdir(), "atomaton-search-index-"));
    const remote = join(root, "remote.git");
    const work = join(root, "work");
    git(root, "init", "--quiet", "--bare", "--initial-branch=main", remote);
    serveAsRepository(root, remote);
    git(root, "clone", "--quiet", `file://${remote}`, work);
    git(work, "config", "user.email", "test@example.com");
    git(work, "config", "user.name", "Test");
    return { root, remote, work };
  }

  /** This server's GitHub only: one issue with no conversation, one empty comment page. */
  function fakeIssueEnv(): { env: Record<string, string>; remove: () => void } {
    const rules = [
      {
        match: ["repos/owner/repo/issues?state"],
        stdout: JSON.stringify([
          {
            number: 1,
            title: "search index fixture",
            body: "a body about saving",
            state: "open",
            updated_at: "2026-12-01T00:00:00Z",
          },
        ]),
      },
      { match: ["repos/owner/repo/issues/comments"], stdout: JSON.stringify([]) },
    ];
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-gh-"));
    return { env: fakeGhEnv(dir, rules, join(dir, "gh.log")), remove: () => rmSync(dir, { recursive: true, force: true }) };
  }

  /**
   * One `search_code` / `search_issues` call against a real search server, with every
   * line both channels produce kept: reports arrive as their own
   * `notifications/message` frames, and the restore side of the save reaches stderr as
   * log lines.
   *
   * `notifications/initialized` is part of the protocol every run speaks and no
   * other test sends so far: without it the server holds every report, so the
   * thing this test asks for never reaches the wire.
   */
  function searchCall(
    cwd: string,
    env: Record<string, string>,
    tool: string,
    args: Record<string, unknown>,
    timeoutMs = 15000,
  ): Promise<{ stdout: string; stderr: string }> {
    // Reranking is off unless a test says otherwise. These tests are about the index and
    // its errors, and a server that loads the 544MB model on start answers when the
    // network and the cache allow it: the same test passed or hit its limit by machine.
    const configDir = makeConfigDir({ tools: { servers: { search: { settings: { reranker_model: "none" } } } } });
    return new Promise<{ stdout: string; stderr: string }>((resolve, reject) => {
      const child = spawn(
        "bun",
        ["run", `${SCRIPTS_DIR}/search.ts`],
        { env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", GITHUB_SERVER_URL: pathToFileURL(dirname(cwd)).href, ATOMATON_MACHINERY_ROOT: configDir, ...env }, cwd },
      );
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => (stdout += d.toString()));
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const resultArrived = () =>
        stdout
          .split("\n")
          .some((line) => {
            try {
              const frame = JSON.parse(line) as { id?: number; result?: unknown };
              return frame.id === 2 && frame.result !== undefined;
            } catch {
              return false;
            }
          });
      const timer = setTimeout(() => {
        child.kill();
        reject(new Error(`search server timed out after ${timeoutMs}ms\nstdout: ${stdout}\nstderr: ${stderr}`));
      }, timeoutMs);
      child.stdout.on("data", () => {
        if (resultArrived()) {
          clearTimeout(timer);
          child.kill();
          resolve({ stdout, stderr });
        }
      });
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS }) + "\n");
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
      child.stdin.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 2,
          method: "tools/call",
          params: { name: tool, arguments: args },
        }) + "\n",
      );
    }).finally(() => removeTemp(configDir));
  }

  /** The `tools/call` answer as the caller receives it: the flag, and the text. */
  function callResult(stdout: string): { isError?: boolean; text: string } {
    for (const line of stdout.split("\n")) {
      if (!line.trim()) continue;
      let frame: { id?: number; result?: { isError?: boolean; content?: { text?: string }[] } };
      try {
        frame = JSON.parse(line);
      } catch {
        continue;
      }
      if (frame.id === 2 && frame.result !== undefined) {
        return { isError: frame.result.isError, text: (frame.result.content ?? []).map((c) => c.text ?? "").join("\n") };
      }
    }
    throw new Error(`no tools/call response arrived:\n${stdout}`);
  }

  function searchIssuesCall(
    cwd: string,
    env: Record<string, string>,
    timeoutMs = 15000,
  ): Promise<{ stdout: string; stderr: string }> {
    return searchCall(cwd, env, "search_issues", { query: "what does the fixture issue say", limit: 3 }, timeoutMs);
  }

  /** The directories a bare remote's push writes into, each a dir-unwritable target. */
  function writeLockedDirectories(remote: string): string[] {
    return [remote, join(remote, "objects"), join(remote, "objects", "pack"), join(remote, "refs"), join(remote, "refs", "heads")];
  }

  test.skipIf(RUNS_AS_ROOT)(
    "saves the index when the remote takes it, and reports nothing",
    async () => {
      const { root, remote, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      try {
        const { stdout, stderr } = await searchIssuesCall(work, gh.env);

        expect(stdout, "a save that worked is not a report the run should read past").not.toContain(
          "could not save the search index",
        );
        expect(stderr, "the first save happens into a branch that is not on origin yet; logged, not reported").toContain(
          "no stored index",
        );
        git(work, "fetch", "--quiet", "origin", "atomaton-index");
        expect(
          git(remote, "ls-tree", "-r", "atomaton-index"),
          "the index is on its own branch, described by one file and held in another",
        ).toContain("issue-index-0.json");
        expect(
          git(work, "log", "--format=%cE:%s", "-1", "origin/atomaton-index"),
          "the index commit is written the way the machinery writes every commit",
        ).toBe("action@github.com:atomaton: issue search index (1 issues)");

        const again = await searchIssuesCall(work, gh.env);
        expect(again.stderr, "what was saved is what the next server starts from").toContain(
          "since 2026-12-01T00:00:00Z",
        );
      } finally {
        gh.remove();
        removeTemp(root);
      }
    },
    60_000,
  );

  test.skipIf(RUNS_AS_ROOT)(
    "names the git call that failed when the index cannot be pushed",
    async () => {
      const { root, remote, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      // A remote that answers reads but refuses writes -- one of the several cases
      // the boolean return could not tell apart from the others.
      const locked = writeLockedDirectories(remote);
      try {
        for (const dir of locked) chmodSync(dir, 0o555);
        const { stdout } = await searchIssuesCall(work, gh.env);

        expect(stdout, "the report carries the git reason, so the cause is readable from the thread").toContain(
          "could not save the search index; every search from here rebuilds it (could not push",
        );
      } finally {
        for (const dir of locked) chmodSync(dir, 0o755);
        gh.remove();
        removeTemp(root);
      }
    },
    60_000,
  );

  /**
   * #1063. Three ways this server can fail to search, and every one of them used to
   * arrive as an ordinary result: `git ls-files` that did not run and a tree the index
   * keeps nothing from both came back as "No tracked source files were found, so there
   * is nothing to search", and a server started without a repository answered
   * "GITHUB_REPOSITORY is unset, so there is no repository to search". Read as results,
   * those are claims about the code and the issues that nothing had established — the
   * shape of answer an agent goes on to repeat as fact.
   *
   * What the last two assertions in each test hold is the distinction the fix was for:
   * the two code paths say different things, because a tree that could not be listed and
   * a tree whose every file the index excludes send the reader to different remedies.
   */
  test("a git ls-files that fails is an error, not a repository with nothing in it", async () => {
    // A directory no git repository encloses, so `git ls-files` exits non-zero.
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-norepo-"));
    try {
      const { stdout } = await searchCall(dir, {}, "search_code", { query: "how does a run decide the base branch" });
      const answer = callResult(stdout);

      expect(answer.isError, "nothing was searched, so this may not read as a search that found nothing").toBe(true);
      expect(answer.text).toContain("could not list the tracked files");
      expect(answer.text, "git's own words, so the cause is readable from the thread").toContain("not a git repository");
      expect(answer.text, "the reader is sent to something that works").toContain("grep");
      expect(answer.text, "the other code failure has its own sentence").not.toContain("found nothing to index");
    } finally {
      removeTemp(dir);
    }
  }, 60_000);

  test("a tracked set the index keeps nothing from is an error, not absent source", async () => {
    // `git ls-files` answers 0 here and lists nothing: the tree is empty, or everything
    // in it is excluded. Nothing was ranked either way.
    const { root, work } = searchIndexFixture();
    try {
      const { stdout, stderr } = await searchCall(work, {}, "search_code", {
        query: "how does a run decide the base branch",
      });
      const answer = callResult(stdout);

      expect(answer.isError).toBe(true);
      expect(answer.text).toContain("found nothing to index");
      expect(answer.text, "the reader is sent to something that works").toContain("grep");
      expect(stderr, "ls-files did answer, which is what separates this from the failure above").toContain(
        "code index: 0 files, 0 passages",
      );
      expect(answer.text).not.toContain("could not list the tracked files");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  test("a server with no repository configured is an error, not an empty result", async () => {
    // No `gh` fixture: the refusal has to come before anything reaches GitHub, which is
    // also what makes this one cheap to assert.
    const { stdout } = await searchCall(process.cwd(), { GITHUB_REPOSITORY: "" }, "search_issues", {
      query: "why does a branch get created at the first commit",
    });
    const answer = callResult(stdout);

    expect(answer.isError).toBe(true);
    expect(answer.text).toContain("GITHUB_REPOSITORY");
    expect(answer.text, "the way in while this server cannot search").toContain("list_issues");
  }, 60_000);

  test("an issue index that holds nothing is an error, not a repository with no issues", async () => {
    const { root, work } = searchIndexFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-empty-"));
    const env = fakeGhEnv(dir, [{ match: ["repos/owner/repo/issues"], stdout: "[]" }], join(dir, "gh.log"));
    try {
      const { stdout } = await searchCall(work, env, "search_issues", {
        query: "why does a branch get created at the first commit",
      });
      const answer = callResult(stdout);

      expect(answer.isError).toBe(true);
      expect(answer.text).toContain("issue index holds no issues");
      expect(answer.text, "the alternative, since an empty index is not an answer").toContain("list_issues");
    } finally {
      removeTemp(dir);
      removeTemp(root);
    }
  }, 60_000);

  /**
   * The other side of the boundary: a search that RAN is an ordinary answer. This is the
   * same fixture `a tracked set the index keeps nothing from` fails on, with one
   * indexable file added — which is the whole difference between "nothing was searched"
   * and a result.
   */
  test("a search that ran is an ordinary answer, not an error", async () => {
    const { root, work } = searchIndexFixture();
    const query = "how does a run decide the base branch for a stacked pull request";
    try {
      // One file, whose words are the question's words: the index is built, the search
      // runs, and what comes back is a result rather than a failure.
      writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
      git(work, "add", "branch.ts");
      git(work, "-c", "user.email=t@example.com", "-c", "user.name=T", "commit", "-q", "-m", "fixture");

      const { stdout } = await searchCall(work, {}, "search_code", { query });
      const answer = callResult(stdout);

      expect(answer.isError, answer.text).toBeFalsy();
      expect(answer.text, "a search that ran says what it found").toContain("branch.ts");
      expect(answer.text).not.toContain("nothing was searched");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * `reranker_model: none` is how a repository says it wants no 544MB download. The
   * server then never starts a load -- the load's first log line is the cache directory
   * -- and a search is a result, not a "reranking failed" warning.
   */
  test("a repository with no reranker configured never loads one", async () => {
    const { root, work } = searchIndexFixture();
    const query = "how does a run decide the base branch for a stacked pull request";
    try {
      writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
      git(work, "add", "branch.ts");
      git(work, "-c", "user.email=t@example.com", "-c", "user.name=T", "commit", "-q", "-m", "fixture");

      const { stdout, stderr } = await searchCall(work, {}, "search_code", { query });

      expect(callResult(stdout).text, "the search still answers").toContain("branch.ts");
      expect(stderr, "a load that started would have logged where it caches").not.toContain("model cache:");
      expect(stdout, "nothing failed to rerank, because nothing tried").not.toContain("reranking failed");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * A model that takes 100s to load, and a server whose timers run 100 times fast.
   * `shared-load.test.ts` holds the waiting itself; this holds that each tool goes
   * through it, which a wait of its own written in `search.ts` would not.
   *
   * No `notifications/initialized` is sent, so nothing is preloaded and the first
   * call is what starts the load.
   */
  const SLOW_MODEL = `
    import { plugin } from "bun";
    const real = globalThis.setTimeout;
    globalThis.setTimeout = (fn, ms = 0, ...args) => real(fn, ms / 100, ...args);
    const later = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 100_000));
    const tokenizer = (queries) => queries;
    const model = async (inputs) => {
      console.error("fake model scored");
      return { logits: { tolist: () => inputs.map(() => [0]) } };
    };
    plugin({
      name: "slow-model",
      setup(build) {
        build.module("@huggingface/transformers", () => ({
          loader: "object",
          exports: {
            env: {},
            AutoTokenizer: { from_pretrained: () => (console.error("fake load started"), later(tokenizer)) },
            AutoModelForSequenceClassification: { from_pretrained: async () => model },
          },
        }));
      },
    });
  `;

  test.each(["search_code", "search_issues"])(
    "%s waits past 45s for the model, and a second call shares that load",
    async (tool) => {
      const { root, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      const query = "how does a run decide the base branch for a stacked pull request";
      const configDir = makeConfigDir({ tools: { servers: { search: { settings: { reranker_model: "fake" } } } } });
      try {
        writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
        git(work, "add", "branch.ts");
        git(work, "commit", "-q", "-m", "fixture");
        const preload = join(root, "slow-model.js");
        writeFileSync(preload, SLOW_MODEL);

        const child = spawn("bun", ["--preload", preload, `${SCRIPTS_DIR}/search.ts`], {
          env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ATOMATON_MACHINERY_ROOT: configDir, ...gh.env },
          cwd: work,
        });
        let stdout = "";
        let stderr = "";
        child.stderr.on("data", (d) => (stderr += d.toString()));
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error(`no two answers: ${stderr}`)), 30_000);
          child.stdout.on("data", (d) => {
            stdout += d.toString();
            if (!['"id":2', '"id":3'].every((id) => stdout.includes(id))) return;
            clearTimeout(timer);
            resolve();
          });
          const call = (id: number) => ({ jsonrpc: "2.0", id, method: "tools/call", params: { name: tool, arguments: { query } } });
          for (const request of [INIT_REQUEST, call(2), call(3)]) child.stdin.write(JSON.stringify(request) + "\n");
        }).finally(() => child.kill());

        expect(stderr.match(/fake load started/g) ?? []).toHaveLength(1);
        expect(stderr.match(/fake model scored/g) ?? [], "both calls were reranked").toHaveLength(2);
      } finally {
        gh.remove();
        removeTemp(configDir);
        removeTemp(root);
      }
    },
    60_000,
  );
});

describe("mcp/attachments.ts", () => {
  /**
   * #878. GitHub refuses a push for what it touches — a credential without `workflows`
   * permission (#799) — on a `! [remote rejected]` line, which is the shape every refusal
   * takes. Reading any "rejected" as a concurrent-write race sent #878's caller through
   * three retries against a branch whose tip had not moved, and threw away the words
   * naming the path and the permission.
   *
   * The remote hook refuses every push here, so the tip cannot have moved: whatever the
   * error says, git's own answer must be what it says, and it must not say "race".
   */
  test("a GitHub refusal is quoted, and is not reported as a race", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-publish-refusal-"));
    try {
      refusePushesAsGitHub(root);
      const draft = join(dir, "release.yml");
      writeFileSync(draft, "name: publish-probe\n");

      const refused = await sendRequest(
        "attachments.ts",
        {
          jsonrpc: "2.0",
          id: 86,
          method: "tools/call",
          params: {
            name: "publish_draft",
            arguments: { files: [{ path: draft, target: ".github/workflows/release.yml" }], message: "probe" },
          },
        },
        {},
        work,
      );

      expect(refused.result.isError).toBe(true);
      const why = refused.result.content[0].text as string;
      // The refusal's own words: which credential lacked which permission over which path.
      expect(why).toContain(GITHUB_WORKFLOWS_REFUSAL);
      // Not the race sentence: nothing else pushed, and "run it again" is how three
      // identical calls burned on #878 before anyone read the refusal.
      expect(why).not.toContain("something else pushed");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The other side of the boundary the fix drew: fast-forward evidence is still classified
   * as a race, with git's words attached now. The hook is a stand-in for the remote — only
   * the classifier's two tokens and the quoting are under test, not git's wording.
   */
  test("a fast-forward refusal is still reported as a race, with git's words quoted", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-publish-race-"));
    try {
      const hooks = join(root, "remote.git", "hooks");
      mkdirSync(hooks, { recursive: true });
      writeFileSync(join(hooks, "pre-receive"), `#!/bin/sh\necho "! [rejected] tip -> business-docs (non-fast-forward)" >&2\nexit 1\n`);
      chmodSync(join(hooks, "pre-receive"), 0o755);
      const draft = join(dir, "draft.md");
      writeFileSync(draft, "a draft\n");

      const raced = await sendRequest(
        "attachments.ts",
        {
          jsonrpc: "2.0",
          id: 87,
          method: "tools/call",
          params: {
            name: "publish_draft",
            arguments: { files: [{ path: draft, target: "notes/race-probe.md" }], message: "probe" },
          },
        },
        {},
        work,
      );

      expect(raced.result.isError).toBe(true);
      const why = raced.result.content[0].text as string;
      expect(why).toContain("something else pushed");
      // git's account rides along, so a caller can tell the real thing from the guess.
      expect(why).toContain("non-fast-forward");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);
});

/**
 * Reading somebody else's repository.
 *
 * Two things are under test and they are different questions. One is the answer: what
 * a caller gets back for a search and for a thread, and that it says which parts of the
 * thread it did not show. The other is the boundary the server exists for — that no
 * call it makes can write — and that is asserted against the argv the fake `gh`
 * actually received rather than against a promise in a comment.
 */
describe("mcp/github-public.ts", () => {
  /** A directory for the fake `gh`: its response script and the argv log it writes. */
  function fakeDir(): { dir: string; log: string } {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-public-gh-"));
    return { dir, log: join(dir, "gh.log") };
  }

  function envFor(dir: string, log: string, rules: unknown[]): Record<string, string> {
    return {
      ...fakeGhSeam(),
      FAKE_GH_LOG: log,
      FAKE_GH_RESPONSES: JSON.stringify(rules),
    };
  }

  function call(name: string, args: Record<string, unknown>, env: Record<string, string>, id = 77): Promise<any> {
    return sendRequest("github-public.ts", { jsonrpc: "2.0", id, method: "tools/call", params: { name, arguments: args } }, env);
  }

  /** Every argv the fake was handed, as word lists. */
  function ghCalls(log: string): string[][] {
    if (!existsSync(log)) return [];
    return readFileSync(log, "utf8")
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => JSON.parse(line) as string[]);
  }

  const SEARCH = {
    total_count: 1806,
    incomplete_results: false,
    items: [
      {
        number: 65366,
        title: "Fix constraint of indexed access on intersections",
        state: "open",
        html_url: "https://github.com/microsoft/TypeScript/pull/65366",
        pull_request: { merged_at: null },
      },
      {
        number: 56912,
        title: "Generic constraint wipes out precise key type",
        state: "closed",
        html_url: "https://github.com/microsoft/TypeScript/issues/56912",
      },
    ],
  };

  test("initialize names the server, and it is not the github one", async () => {
    const r = await sendRequest("github-public.ts", { jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS });
    expect(r.result.serverInfo.name).toBe("atomaton-github-public-mcp");
  });

  test("tools/list offers the two reads and nothing that writes", async () => {
    const r = await sendRequest("github-public.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    expect(r.result.tools.map((t: { name: string }) => t.name).sort()).toEqual(["read_public_thread", "search_public_issues"]);
  });

  test("a keyword search answers with number, title, kind, state and url", async () => {
    const { dir, log } = fakeDir();
    try {
      const response = await call("search_public_issues", { repo: "microsoft/TypeScript", query: "generic constraint" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text)).toEqual({
        repo: "microsoft/TypeScript",
        query: "generic constraint",
        total: 1806,
        returned: 2,
        results: [
          { number: 65366, title: "Fix constraint of indexed access on intersections", kind: "pull_request", state: "open", url: "https://github.com/microsoft/TypeScript/pull/65366" },
          { number: 56912, title: "Generic constraint wipes out precise key type", kind: "issue", state: "closed", url: "https://github.com/microsoft/TypeScript/issues/56912" },
        ],
      });
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The scope is `repo:`, and it is the only thing between a keyword search and a
   * search of all of GitHub. It goes into the `q` the fake sees, encoded.
   */
  test("the search is scoped to the named repository", async () => {
    const { dir, log } = fakeDir();
    try {
      await call("search_public_issues", { repo: "microsoft/TypeScript", query: "windows" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
      const [argv] = ghCalls(log);
      expect(argv!.slice(0, 2)).toEqual(["api", "search/issues?q=repo%3Amicrosoft%2FTypeScript%20windows&per_page=20"]);
    } finally {
      removeTemp(dir);
    }
  });

  const ISSUE = {
    number: 56912,
    title: "Generic constraint wipes out precise key type",
    state: "closed",
    body: "Opening body.",
    html_url: "https://github.com/microsoft/TypeScript/issues/56912",
    created_at: "2023-01-01T00:00:00Z",
    closed_at: "2023-02-01T00:00:00Z",
    comments: 2,
    user: { login: "xixixao" },
  };

  const COMMENTS = [
    { body: "first reply", html_url: "https://x/1", created_at: "2023-01-02T00:00:00Z", user: { login: "a" } },
    { body: "second reply", html_url: "https://x/2", created_at: "2023-01-03T00:00:00Z", user: { login: "b" } },
  ];

  test("a thread read answers the body and the conversation, and says which comments it showed", async () => {
    const { dir, log } = fakeDir();
    try {
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(COMMENTS) },
        { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(ISSUE) },
      ]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.kind).toBe("issue");
      expect(answer.title).toBe(ISSUE.title);
      expect(answer.body).toBe("Opening body.");
      expect(answer.total_comments).toBe(2);
      expect(answer.showing).toBe("all 2 comment(s)");
      expect(answer.comments.map((c: { index: number; author: string; body: string }) => [c.index, c.author, c.body])).toEqual([
        [1, "a", "first reply"],
        [2, "b", "second reply"],
      ]);
      // No review read: the number named an issue, and the pulls endpoint would have 404ed.
      expect(answer.reviews).toBeUndefined();
      expect(ghCalls(log).some((argv) => argv[1]!.includes("/pulls/"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("a pull request's thread carries its reviews and whether it was merged", async () => {
    const { dir, log } = fakeDir();
    try {
      const PR = { ...ISSUE, state: "closed", comments: 0, pull_request: { merged_at: "2024-01-01T00:00:00Z" } };
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 65366 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/pulls/65366/reviews"], stdout: JSON.stringify([{ state: "APPROVED", user: { login: "r" }, submitted_at: "2024-01-02T00:00:00Z", body: "Looks right." }]) },
        { match: ["repos/microsoft/TypeScript/issues/65366"], stdout: JSON.stringify(PR) },
      ]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.kind).toBe("pull_request");
      expect(answer.merged).toBe(true);
      expect(answer.showing).toBe("this issue has no comments");
      expect(answer.reviews).toEqual([{ state: "APPROVED", author: "r", submitted_at: "2024-01-02T00:00:00Z", body: "Looks right." }]);
      expect(answer.reviews_showing).toBe("all 1 review(s)");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The read starts at the beginning, which is the one place this tool's default
   * differs from `get_issue_comments` — and the difference has to be stated, because a
   * caller who has read a stranger's thread believes they have seen all of it.
   */
  test("a long thread is cut at the budget and says so", async () => {
    const { dir, log } = fakeDir();
    try {
      const many = { ...ISSUE, comments: 42 };
      const page = Array.from({ length: 42 }, (_, i) => ({ body: `reply ${i + 1}`, html_url: `https://x/${i + 1}`, created_at: "2023-01-02T00:00:00Z", user: { login: "a" } }));
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(page) },
        { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(many) },
      ]));
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 1-10 of 42; pass from/to to read the rest");
      expect(answer.comments.map((c: { index: number }) => c.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * `to` alone is the window ENDING there, which is `get_issue_comments`' contract and
   * what this tool's description promises. It read `1..to` instead for a while: the
   * default `from` of 1 filled in an argument `selectCommentRange` needs absent to
   * compute the window, so `{to: 40}` answered 40 comments on a long thread where the
   * other tool answers 5. Nothing failed — a caller just got a different answer from the
   * tool whose description says the answers are the same.
   */
  test("`to` alone reads the window ending at that comment, not the thread from 1", async () => {
    const { dir, log } = fakeDir();
    try {
      const page = Array.from({ length: 42 }, (_, i) => ({ body: `reply ${i + 1}`, created_at: "2023-01-02T00:00:00Z", user: { login: "a" } }));
      const response = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, to: 40 },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(page) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 42 }) },
        ]),
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 36-40 of 42; pass from/to to read the rest");
      expect(answer.comments.map((c: { index: number }) => c.index)).toEqual([36, 37, 38, 39, 40]);
    } finally {
      removeTemp(dir);
    }
  });

  test("a long comment carries the offset that reads the rest", async () => {
    const { dir, log } = fakeDir();
    try {
      const long = "x".repeat(5_000);
      const response = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, from: 1 },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify([{ body: long, user: { login: "a" } }, ...COMMENTS]) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 3 }) },
        ]),
      );
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 1-1 of 3; pass from/to to read the rest");
      const body = answer.comments[0].body as string;
      expect(body.length).toBeLessThan(long.length);
      const marker = /body_offset: (\d+)\]/.exec(body);
      expect(marker, body.slice(-200)).not.toBeNull();
      const rest = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, from: 1, body_offset: Number(marker![1]) },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify([{ body: long, user: { login: "a" } }, ...COMMENTS]) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 3 }) },
        ]),
      );
      const continued = JSON.parse(rest.result.content[0].text);
      expect(continued.comments[0].body).toContain("this is the last part");
    } finally {
      removeTemp(dir);
    }
  });

  /** A slug becomes part of a REST path, so what is not an owner/name pair is refused before it can. */
  test.each(["microsoft", "microsoft/TypeScript/../..", "../TypeScript", "microsoft/.", "microsoft/..", "micro soft/TypeScript", "microsoft/TypeScript?x=1"])(
    "`%s` is not a repository to read",
    async (repo) => {
      const { dir, log } = fakeDir();
      try {
        const response = await call("read_public_thread", { repo, number: 1 }, envFor(dir, log, []));
        expect(response.result.isError).toBe(true);
        expect(response.result.content[0].text).toContain("owner/name");
        expect(ghCalls(log)).toEqual([]);
      } finally {
        removeTemp(dir);
      }
    },
  );

  /** Only `.` and `..` are traversals; other names that begin with a dot are real repositories. */
  test.each(["microsoft/...", "microsoft/.github"])("`%s` is a repository to read", async (repo) => {
    const { dir, log } = fakeDir();
    try {
      await call("read_public_thread", { repo, number: 1 }, envFor(dir, log, []));
      expect(ghCalls(log)[0]).toEqual(["api", `repos/${repo}/issues/1`]);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The read-only promise, asserted rather than described.
   *
   * `gh api <path>` with no flag is a GET; `-X`, `-f`/`--field` and `--input` are the
   * four spellings of a shape that is not, and they are refused at the one function
   * that builds an argv. Two of them are driven directly, because a call site that
   * grows one would keep the shape the fake above would happily answer.
   */
  describe("the boundary that makes it read-only", () => {
    test("every call the two tools make is a REST read, with no flag that could carry a write", async () => {
      const { dir, log } = fakeDir();
      try {
        await call("search_public_issues", { repo: "microsoft/TypeScript", query: "windows" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
        await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(COMMENTS) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(ISSUE) },
        ]));
        const calls = ghCalls(log);
        expect(calls.length).toBeGreaterThan(0);
        for (const argv of calls) {
          expect(argv[0]).toBe("api");
          // `--paginate` is the only flag allowed, and it is the adapter's: it reads more
          // pages of the same GET, and it cannot write. Anything else — a method, a
          // field, an input — is a shape this server must not produce.
          const flags = argv.filter((arg) => arg.startsWith("-"));
          expect(flags.every((flag) => flag === "--paginate"), `every call is \`api <path> [--paginate]\`: ${argv.join(" ")}`).toBe(true);
          expect(argv.length - flags.length, `one path: ${argv.join(" ")}`).toBe(2);
          expect(argv[1]!.startsWith("-"), argv[1]).toBe(false);
        }
      } finally {
        removeTemp(dir);
      }
    });

    test("the argv check refuses a method, a field, and an input", async () => {
      const { refuseWrite } = await import("./lib/github-public/read.ts");
      expect(() => refuseWrite(["api", "repos/o/r/issues"])).not.toThrow();
      expect(() => refuseWrite(["api", "repos/o/r/issues", "-X", "POST"])).toThrow(/-X is what makes the request a write/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--field", "body=x"])).toThrow(/--field is what makes the request a write/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--input", "x.json"])).toThrow(/--input is what makes the request a write/);
      // `-f` and `--field` are one flag, and the `=` form has to be caught as well.
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--field=body=x"])).toThrow(/--field/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "-XPOST"])).toThrow(/not one path after/);
      expect(() => refuseWrite(["--hostname", "api", "repos/o/r"])).toThrow(/not one path after/);
    });
  });
});
