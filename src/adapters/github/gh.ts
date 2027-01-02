/**
 * gh.ts — thin wrappers around the `gh` CLI and `git`. The one canonical
 * copy shared by every script and MCP server in this repo (workflow-invoked
 * `src/entrypoints/machinery/**` and Atomaton-tool-invoked `src/entrypoints/tools/**`
 * alike) -- see build-dist.ts for how this stays true in the deployed
 * output despite living in one shared place at dev time.
 *
 * ## The one argv this module refuses to run
 *
 * Starting a workflow run is `dispatchWorkflow`'s, and nothing else in the
 * repository may build that command: GitHub starts no run for an event its own
 * token triggered, so every dispatch has to stand in for an event, refuse a closed
 * target and write an ops-log entry, and a dispatch written elsewhere does none of
 * the three. A test cannot hold that — it reads what was typed, and `gh api
 * .../actions/workflows/<file>/dispatches` starts the same run without the words the
 * test matches on — so the refusal is here, on the argv, where every shape arrives.
 */
import { workTreeGit } from "./work-tree-git.ts";
import { BUN_ISOLATION_FLAGS } from "../../domain/machinery/bun-isolation.ts";
import type { DispatchableWorkflow } from "../../domain/delivery/shipped-workflows.ts";
import { classifyDispatchRejection, type DispatchRejection } from "../../domain/work/closed-target.ts";
import {
  CallCounter,
  endpointKey,
  isSearchCall,
  looksRateLimited,
  parseRateBuckets,
  type RateBucket,
  refusalLine,
  splitDebugStderr,
} from "../../domain/delivery/api-usage.ts";
import { GH_CALLS_FILE_ENV, ghCallLine, limitReadings } from "../../domain/record/gh-calls.ts";
import { appendGhCallLine, currentTool } from "./gh-call-file.ts";
import { openStore, planRead, settleRead, type ReadStore } from "./gh-conditional.ts";
import type { UpdateToken } from "./update-token.ts";
import { pause } from "../runner/pause.ts";

export interface RunResult {
  code: number;
  stdout: string;
  stderr: string;
}

/**
 * Every `gh` argv this process has run, counted by endpoint and printed as one line at
 * exit. A workflow token's quota is spent per call, and without this nothing says which
 * endpoint spent it. The hook is registered by the first call, so a process that never
 * calls `gh` prints nothing.
 *
 * The job-wide file gets each call as it is made, not the tally at exit: atoma stops an
 * agent's MCP servers with SIGKILL, which runs no exit hook, and every call those servers
 * made used to be missing from the job's record. The exit line is the log's summary only.
 */
const calls = new CallCounter();
let exitHookRegistered = false;

function countCall(args: readonly string[], requests = 1): void {
  if (!exitHookRegistered) {
    exitHookRegistered = true;
    process.on("exit", () => {
      const line = calls.summary();
      // stderr: machinery scripts print values on stdout that workflows and tests parse.
      if (line !== "") console.error(line);
    });
  }
  calls.record(args, requests);
  // The job-wide file is how an MCP process's calls reach its parent job's record.
  appendGhCallLine(ghCallLine({ counts: { [endpointKey(args)]: requests }, tool: currentTool() }));
}

/**
 * Read `rate_limit`, which GitHub does not charge, and keep what it said in the job's file.
 * `env` is the identity, as for the call: given, it is the update token's.
 */
function readRateLimit(env?: Record<string, string | undefined>): RateBucket[] {
  const argv = ["api", "rate_limit"];
  countCall(argv);
  const read = run([...ghCommand(), ...argv], env);
  if (read.code !== 0) return [];
  let response: unknown;
  try {
    response = JSON.parse(read.stdout);
  } catch {
    // An unreadable answer names no bucket.
    return [];
  }
  const token = env === undefined ? "github.token" : "ATOMATON_UPDATE_TOKEN";
  const buckets = parseRateBuckets(response);
  const limits = limitReadings(buckets, token, new Date().toISOString());
  if (limits.length > 0) appendGhCallLine(ghCallLine({ limits }));
  return buckets;
}

/** Read the quotas only for the record: a process nobody is recording asks for nothing. */
function sampleRateLimit(env?: Record<string, string | undefined>): void {
  if (process.env[GH_CALLS_FILE_ENV]) readRateLimit(env);
}

/**
 * Say which bucket refused a call, once per process.
 *
 * Without it a refusal reads "rate limit exceeded" and nothing says whether it was
 * `core`, `graphql` or a secondary limit, which are fixed by different changes. The answer
 * is one `gh api rate_limit`, which GitHub does not charge; once, because a process that
 * was refused once is usually refused again for the same reason.
 */
let refusalExplained = false;

function explainRefusal(result: { code: number; text: string }, env?: Record<string, string | undefined>): void {
  if (result.code === 0 || refusalExplained || !looksRateLimited(result.text)) return;
  refusalExplained = true;
  // As the same identity: another token's buckets would not be the ones that refused.
  const buckets = readRateLimit(env);
  console.error(refusalLine(result.text, buckets, (seconds) => new Date(seconds * 1000).toISOString()));
}

/**
 * How long one `run` child may take. `spawnSync` blocks the process, so no deadline a
 * caller holds is looked at until the child is gone. This stops a hang, and is not a budget:
 * it has to leave room for a release download or a long paginated read.
 */
const RUN_TIMEOUT_MS = 10 * 60_000;

function run(
  cmd: string[],
  env?: Record<string, string | undefined>,
  stdin?: string,
): RunResult {
  const proc = Bun.spawnSync({
    cmd,
    stdout: "pipe",
    stderr: "pipe",
    timeout: RUN_TIMEOUT_MS,
    ...(stdin === undefined ? {} : { stdin: Buffer.from(stdin) }),
    ...(env === undefined ? {} : { env }),
  });
  const stdout = proc.stdout ? proc.stdout.toString("utf8").trim() : "";
  const stderr = proc.stderr ? proc.stderr.toString("utf8").trim() : "";
  if (!proc.exitedDueToTimeout) return { code: proc.exitCode ?? 1, stdout, stderr };
  // A failure even if the child trapped the signal and exited 0: its output may be cut short.
  // "timed out" is wording `looksTransient` and `classifyDispatchRejection` match, so a hung
  // call is retried wherever a dropped connection would be.
  const reason = `${cmd[0]} timed out after ${RUN_TIMEOUT_MS / 1000}s and was stopped`;
  return { code: 1, stdout, stderr: stderr ? `${stderr}\n${reason}` : reason };
}

/**
 * What to invoke for `gh`, as an argv prefix.
 *
 * `gh` everywhere except a test, which points this at its fake. It is an env var
 * rather than a directory on PATH because PATH does not work for this on Windows: a
 * bare command resolves through PATHEXT, so the fake has to carry an extension, and
 * the only extensions Windows will run are a compiled `.exe` or a `.cmd` — which
 * Bun and Node refuse to pass arguments containing `"` or `|` to, on purpose, since
 * cmd.exe would re-parse them. Half this repository's `gh` calls carry a jq
 * expression, so a `.cmd` shim rejects them.
 *
 * The fake was on PATH, and on Windows it was silently never used: what ran was the
 * real `gh`, with the developer's own credentials, against this repository. This
 * removes the resolution step that made that possible rather than fixing it, because
 * the failure mode of getting it wrong is writing to a live repository.
 *
 * Named for what it is. This is a test seam and nothing else: it takes a script, run by
 * the runtime already running, so it cannot be mistaken for configuration naming where
 * a real installation keeps its CLI.
 */
function ghCommand(): string[] {
  const fake = (process.env.ATOMATON_FAKE_GH ?? "").trim();
  // `process.execPath`, not `"bun"`. Resolving the name has the same problem one layer
  // down: a Bun installed through npm is reached by `bun.cmd`, so spawning `bun` hits
  // the same refusal for the same arguments. The absolute path of the runtime already
  // running this cannot be a shim.
  return fake ? [process.execPath, ...BUN_ISOLATION_FLAGS, fake] : ["gh"];
}

const METHOD_FLAGS = ["-X", "--method"];
const BODY_FLAGS = ["-f", "--raw-field", "-F", "--field", "--input", "--field-file"];

/** The `gh api` flags that can turn a read into a write. */
export const API_WRITE_FLAGS: readonly string[] = [...METHOD_FLAGS, ...BODY_FLAGS];

/**
 * The subcommands besides `api` that only read. A list of reads rather than of writes, so
 * that a command nobody has classified is refused instead of let through.
 */
const READ_COMMANDS = new Set([
  "auth token",
  "issue list", "issue view",
  "label list",
  "pr checks", "pr diff", "pr list", "pr view",
  "release download", "release list", "release view",
  "repo view",
  "run download", "run list", "run view",
  "workflow list", "workflow view",
]);

/** Why `args` would write to GitHub, or null when it is a read. */
export function writeRefusal(args: readonly string[]): string | null {
  const [command, subcommand] = args;
  if (command === "api") return apiWriteRefusal(args);
  if (command === "search" || READ_COMMANDS.has(`${command} ${subcommand}`)) return null;
  return `\`gh ${command} ${subcommand}\` is not one of the subcommands known to read`;
}

function apiWriteRefusal(args: readonly string[]): string | null {
  let method: string | undefined;
  let body: string | undefined;
  for (const [index, arg] of args.entries()) {
    // `-i` takes no value, so another short flag may be written onto it: `-iXPOST`.
    const short = /^-i*X=?(.*)$/.exec(arg);
    if (arg === "--method" || short?.[1] === "") method = args[index + 1];
    else if (short) method = short[1];
    else if (arg.startsWith("--method=")) method = arg.slice("--method=".length);
    else if (BODY_FLAGS.includes(arg.split("=", 1)[0]!) || /^-i*[fF]/.test(arg)) body = arg;
  }
  // A GraphQL request is a POST with fields either way: only its document says which it is.
  if (endpointKey(args) === "api graphql") {
    const unreadable = args.some((arg) => arg.startsWith("--input") || /(^|=)query=@/.test(arg));
    if (unreadable) return "its GraphQL document is in a file, where it cannot be checked";
    return args.some(isMutation) ? "its GraphQL document is a mutation" : null;
  }
  if (method !== undefined) return /^(GET|HEAD)$/i.test(method) ? null : `its method is ${method}`;
  return body === undefined ? null : `${body} makes \`gh api\` send a POST`;
}

/** Whether `arg` is a `query=` field holding an operation other than a query. */
function isMutation(arg: string): boolean {
  const document = /^(?:-i*[fF]=?|--(?:raw-)?field=)?query=([\s\S]*)$/.exec(arg)?.[1];
  if (document === undefined) return false;
  const code = document.replace(/"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|#[^\n]*/g, " ");
  let depth = 0;
  // Only the word that opens a definition names an operation; `mutation` may be a field's name.
  let opening = true;
  for (const [token] of code.matchAll(/[{}()]|\w+/g)) {
    if (token === "{" || token === "(") depth++;
    else if (token === "}" || token === ")") {
      depth--;
      opening = token === "}" && depth === 0;
    } else if (depth === 0) {
      if (opening && (token === "mutation" || token === "subscription")) return true;
      opening = false;
    }
  }
  return false;
}

/** Throw when a reading call is handed a write: anyone may import one, unlike `gh`. */
function refuseWriteInRead(args: readonly string[]): void {
  const why = writeRefusal(args);
  if (why === null) return;
  throw new Error(
    `Refusing \`gh ${args.join(" ")}\` in a reading call: ${why}. ` +
      "Writes go through a component in adapters/github/ops/.",
  );
}

/** Run the `gh` CLI. Refuses an argv that starts a workflow run — see `refuseDispatch`. */
export function gh(...args: string[]): RunResult {
  return runGh(args);
}

/** Run the `gh` CLI with `stdin`, so large bodies stay off argv. Refuses a workflow dispatch. */
export function ghWithStdin(stdin: string, ...args: string[]): RunResult {
  return runGh(args, undefined, stdin);
}

/**
 * The REST path that starts a `workflow_dispatch` without saying `workflow run`.
 *
 * `gh api repos/{owner}/{repo}/actions/workflows/<file>/dispatches` is the documented
 * way to do what `gh workflow run` does, and it is the shape a scan for the two words
 * misses. Matched with its trailing boundary so a READ of the same workflows — `...
 * /actions/workflows/<file>/runs`, which `merge-signals.ts` and
 * `validate-pull-request.ts` both make — is not caught by it.
 */
const REST_DISPATCH = /(?:^|\/)actions\/workflows\/[^/]+\/dispatches(?:[?#]|$)/;

/**
 * Throw when an argv handed to a generic `gh` wrapper would start a workflow run.
 *
 * The interface this backs: `dispatchWorkflow` is the one way to dispatch, its
 * workflow argument is a `DispatchableWorkflow` (so a name cannot be typed into the
 * call), and this is what catches the argv that reaches `gh` another way — a REST
 * path, or a subcommand assembled from parts. Without it the rule would be a test
 * over source text, which is a rule the next caller satisfies by writing the same
 * thing in a form the test does not match.
 *
 * Only the shapes that DISPATCH are refused. `gh workflow view`, `gh workflow list`,
 * `gh run list` and `gh api .../workflows/<file>/runs` all run: reading what a
 * workflow is and what it did is not starting one.
 */
function refuseDispatch(args: readonly string[]): void {
  // Anywhere in the argv rather than at positions 0 and 1: `gh --repo o/r workflow
  // run …` is the same command with a flag in front of the subcommand.
  const runs = args.some((arg, index) => arg === "workflow" && args[index + 1] === "run");
  const rest = args.find((arg) => REST_DISPATCH.test(arg));
  if (!runs && rest === undefined) return;
  const shape = runs ? "`gh workflow run`" : `\`gh api ${rest}\``;
  throw new Error(
    `${shape} would start a workflow run behind dispatchWorkflow's back. Dispatch through ` +
      "`dispatchWorkflow` (adapters/github/gh.ts). Its callers are the stand-ins in " +
      "`adapters/actions/dispatch-targets.ts`, `dispatch.ts` for an agent hand-off and " +
      "`entrypoints/machinery/validate-pull-request.ts` for CI, and they are what refuse a " +
      "closed target, write the ops-log entry and stand in for the event GitHub did not deliver. " +
      "An argv built here does none of that.",
  );
}

/**
 * Run one `gh` argv that may not be a dispatch, decoding what it said.
 *
 * Every exported wrapper but `ghBytes` comes through here — `ghRead`, `ghJson`,
 * `ghPaginated` and both GraphQL entry points all call `gh` — so the refusal above
 * reaches every path that starts a process.
 */
function runGh(
  args: string[],
  env?: Record<string, string | undefined>,
  stdin?: string,
): RunResult {
  refuseDispatch(args);
  const result = runCounted(args, env, stdin);
  explainRefusal({ code: result.code, text: result.stderr || result.stdout }, env);
  // Right away: the search quotas refill within minutes, so a later reading shows them full.
  if (isSearchCall(args)) sampleRateLimit(env);
  return result;
}

/**
 * Run one call, kept-read when it can be. A read the job has made before goes with the
 * ETag it was answered with, and a 304 hands back the kept answer; it is counted like any
 * call, and as not modified, since GitHub does not charge it to `core`.
 */
function runCounted(
  args: string[],
  env?: Record<string, string | undefined>,
  stdin?: string,
): RunResult {
  // A call given its own environment or stdin is never a reusable ambient GET read.
  const plan =
    env === undefined && stdin === undefined
      ? planRead(args, readStore(), ambientIdentity())
      : ({ kind: "plain" } as const);
  if (plan.kind === "plain") return runPlain(args, env, stdin);
  countCall(args);
  const settled = settleRead(plan, run([...ghCommand(), ...plan.argv]), readStore()!);
  if (settled.kind === "done") {
    if (settled.notModified) countNotModified();
    return settled.result;
  }
  return runPlain(args);
}

function runPlain(
  args: string[],
  env?: Record<string, string | undefined>,
  stdin?: string,
): RunResult {
  if (args.includes("--paginate")) return runPaginated(args, env);
  countCall(args);
  return run([...ghCommand(), ...args], env, stdin);
}

function countNotModified(): void {
  calls.recordNotModified();
  appendGhCallLine(ghCallLine({ notModified: 1 }));
}

/** The job's store of kept reads, opened once per process; null outside a job that made one. */
let store: ReadStore | null | undefined;
function readStore(): ReadStore | null {
  if (store === undefined) store = openStore();
  return store;
}

/**
 * What else picks the answer besides argv: the checkout `{owner}/{repo}` resolves in, and
 * the token. It only keeps apart reads that would otherwise overwrite one another's kept
 * answer. A key shared by two requests cannot hand back a wrong body: GitHub answers 304
 * only when the body it would send carries the ETag that was kept with it.
 */
function ambientIdentity(): { repo: string; token: string } {
  return { repo: `cwd:${process.cwd()}`, token: process.env.GH_TOKEN ?? "" };
}

/**
 * Run a `--paginate` argv and count it by the pages it read.
 *
 * One argv, but GitHub charges every page, and counting it once put a 30-page list on
 * the record as 1. `GH_DEBUG=1` is the only place `gh` says how many requests it made;
 * the lines it adds are taken back out of stderr, so the caller reads what it read
 * before. Counted after the run, since the pages are not known until then -- and at
 * least once, for a `gh` that printed nothing (a test's fake).
 */
function runPaginated(args: string[], env?: Record<string, string | undefined>): RunResult {
  const result = run([...ghCommand(), ...args], { ...(env ?? process.env), GH_DEBUG: "1" });
  const { requests, stderr } = splitDebugStderr(result.stderr);
  countCall(args, Math.max(1, requests));
  return { ...result, stderr };
}

/**
 * Run the one argv `dispatchWorkflow` builds.
 *
 * Deliberately not `runGh`: `refuseDispatch` refuses exactly this argv, and that is
 * the design — the check exists to catch a dispatch written anywhere else, and the
 * dispatch itself arrives here.
 */
function runDispatch(argv: string[]): RunResult {
  countCall(argv);
  const result = run([...ghCommand(), ...argv]);
  explainRefusal({ code: result.code, text: result.stderr || result.stdout });
  return result;
}

/**
 * Run one `gh` command as `token`, rather than as the ambient `GH_TOKEN`.
 *
 * For the caller that must act as an identity the workflow does not hold: the
 * update opens its pull request and merges it under the update token, because
 * GitHub starts no `pull_request` run for a pull request the workflow's own
 * token opened and no `push` for a merge it made -- and the check the ruleset
 * requires and the deploy the merge chains to are exactly those events. The
 * token is an identity that starts runs; the workflow's token is not.
 *
 * The parameter is `UpdateToken` and not `string`, so the two can no longer be
 * swapped by a caller who reached for the variable that happened to be in scope: see
 * `update-token.ts`. What this function does with it is the first of the two places the
 * credential exists as text -- the child's `GH_TOKEN`.
 *
 * ONE attempt, deliberately, like `ghGraphql` and for the same reason: a write that
 * came back 502 may well have been applied, and a second attempt would apply it twice.
 * A token-bearing READ is `ghReadAs`, which retries.
 *
 * The environment is built for one process and dies with it: assigning `GH_TOKEN`
 * into `process.env` would leave every
 * later `gh` in this script acting as the token, which is a decision the caller
 * makes per call or not at all.
 */
export function ghAs(token: UpdateToken, ...args: string[]): RunResult {
  const env = { ...process.env, GH_TOKEN: token };
  if (!updateQuotaHooked) {
    updateQuotaHooked = true;
    // Once, at exit, so that it follows everything this process spent as the token.
    process.on("exit", () => sampleRateLimit(env));
  }
  return runGh(args, env);
}
let updateQuotaHooked = false;

/**
 * Run a READ through `gh`, treating an upstream failure as no answer rather than as
 * an answer of "no".
 *
 * GitHub returned `HTTP 504` for one `gh api repos/.../pulls/427` call and the run
 * died on it: the reviewer never started, and the pull request carried a red check
 * for a defect in neither the code nor the machinery. There is nothing to learn from
 * a 504 and nothing for an agent to do about it.
 *
 * Reads only, which is the whole reason this is a separate function rather than a
 * change to `gh` itself. A mutation that returns 502 may well have been applied, and
 * the invariants here are the kind a second attempt breaks -- one comment per run,
 * one dispatch per handoff. So the retry has to be asked for, by a caller that knows
 * its call changes nothing.
 */
export function ghRead(...args: string[]): RunResult {
  refuseWriteInRead(args);
  return retryRead(`gh ${args.slice(0, 2).join(" ")}`, () => gh(...args), looksTransient);
}

/**
 * Three attempts, widening, because the point is to outlast a blip rather than to
 * sit out an outage: a run holds a runner while it sleeps.
 */
const READ_RETRY_DELAY_MS: readonly number[] = [2_000, 6_000];

/**
 * The retry every read shares, whoever it is read as.
 *
 * One body rather than a second loop beside this one, because the two reads differ
 * only in the environment of the child: the delays, `looksTransient` and the warning
 * line are the same statement about the same failure, and a copy would let the
 * token-bearing read drift into being a slightly different read.
 *
 * `what` names the call in the warning, and `attempt` is a thunk so a retry re-runs
 * exactly the call that failed. `git`'s remote reads share it, with their own `transient`.
 */
function retryRead<T extends RunResult>(what: string, attempt: () => T, transient: (result: RunResult) => boolean): T {
  let result = attempt();
  for (const delay of READ_RETRY_DELAY_MS) {
    if (result.code === 0 || !transient(result)) return result;
    console.error(`::warning::${what} failed transiently, retrying: ${result.stderr || result.stdout}`);
    pause(delay);
    result = attempt();
  }
  return result;
}

/**
 * Run a READ as `token`, retrying the way `ghRead` does.
 *
 * The update lane's reads are reads. `ghAs` is one attempt because it is used for
 * writes, so a 504 while listing the pull requests open on the update branch used to
 * come back as a failure -- and a failed read there is answered with `0`, which means
 * "no pull request is open". Both halves of that are the point: the retry is what
 * `ghRead` already had, and the caller is not allowed to fall back to the ambient
 * identity when it has no token.
 */
export function ghReadAs(token: UpdateToken, ...args: string[]): RunResult {
  refuseWriteInRead(args);
  return retryRead(`gh ${args.slice(0, 2).join(" ")}`, () => ghAs(token, ...args), looksTransient);
}

/**
 * Whether a failure came from the far end rather than from the request.
 *
 * A 404 is an answer; a 504 is the absence of one. 429 belongs here as well: it is a
 * request to wait, and waiting is what a retry does.
 */
export function looksTransient(result: RunResult): boolean {
  const text = `${result.stderr} ${result.stdout}`;
  // Character classes rather than shorthand: this line has lost a backslash to
  // tooling twice, and `5dd` compiles just as happily as the version that works.
  if (/HTTP (429|5[0-9][0-9])(?![0-9])/.test(text)) return true;
  return /(timeout|timed out|connection reset|unexpected EOF|TLS handshake|temporary failure)/i.test(text);
}

/**
 * Run `gh` and keep its stdout as bytes.
 *
 * `gh` above decodes stdout as UTF-8 and trims it, which is right for JSON and
 * ruinous for anything else: a PNG through that comes out as replacement
 * characters with its ends shaved off. Anything binary — an attached image, a
 * downloaded asset — has to come through here instead.
 */
export function ghBytes(...args: string[]): { code: number; bytes: Uint8Array } {
  refuseWriteInRead(args);
  refuseDispatch(args);
  countCall(args);
  const proc = Bun.spawnSync({ cmd: [...ghCommand(), ...args], stdout: "pipe", stderr: "pipe" });
  const code = proc.exitCode ?? 1;
  explainRefusal({ code, text: proc.stderr ? proc.stderr.toString("utf8") : "" });
  return { code, bytes: proc.stdout ?? new Uint8Array() };
}

/**
 * Run `gh` and parse its stdout as JSON. Throws on non-zero exit.
 *
 * `T | null`, because empty stdout produces `null` and the signature used to say
 * `T`. `null as T` is a cast that makes the type system agree with a claim that
 * is not true: the one production caller defends with `?? []`, and the next one
 * would have had no reason to.
 */
export function ghJson<T = unknown>(...args: string[]): T | null {
  refuseWriteInRead(args);
  const { code, stdout, stderr } = gh(...args);
  if (code !== 0) {
    throw new Error(`gh ${args.join(" ")}: ${stderr || stdout}`);
  }
  return stdout ? (JSON.parse(stdout) as T) : null;
}

/** The argv both GraphQL entry points build, so the two cannot drift. */
export function graphqlArgs(query: string, variables: Record<string, string | number>): string[] {
  const args = ["api", "graphql", "-f", `query=${query}`];
  for (const [key, value] of Object.entries(variables)) {
    args.push("-F", `${key}=${value}`);
  }
  return args;
}

/** What `gh api graphql` returned, or the reason it is not an answer. */
function graphqlResult<T>({ code, stdout, stderr }: RunResult): T {
  if (code !== 0) {
    throw new Error(`GraphQL query failed: ${stderr || stdout.slice(0, 200)}`);
  }
  const result = JSON.parse(stdout) as { data?: T; errors?: unknown };
  if (result.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
  }
  return result.data as T;
}

/**
 * Run a GraphQL MUTATION via `gh api graphql`. One attempt.
 *
 * Deliberately not retried, which is the whole reason there are two of these rather
 * than one with a flag. A retried mutation can apply twice, and a caller reaching for
 * the only function there is would get that for free.
 */
export function ghGraphql<T = unknown>(
  query: string,
  variables: Record<string, string | number> = {},
): T {
  return graphqlResult<T>(gh(...graphqlArgs(query, variables)));
}

/**
 * Run a GraphQL QUERY via `gh api graphql`, retrying a transient failure.
 *
 * The same argument `target-state.ts` makes for reading an issue's state through
 * `ghRead`: a failure here refuses to answer, which is right for "there is no parent"
 * and wrong for "GitHub returned 504", and the two are indistinguishable at this
 * level. Without the retry a blip stalls a chain that had nothing wrong with it.
 *
 * It matters more since GitHub's own sub-issue link became the only record of which
 * issue a sub-issue is under: the tag that used to be the fallback is gone, so this
 * query IS the answer.
 */
export function ghGraphqlRead<T = unknown>(
  query: string,
  variables: Record<string, string | number> = {},
): T {
  return graphqlResult<T>(ghRead(...graphqlArgs(query, variables)));
}

/**
 * `ghGraphqlRead` for a query that looks things up by number, where a number that
 * resolves to nothing -- deleted, transferred, a discussion -- is an answer, not a failure.
 *
 * GitHub answers such a lookup with the field null AND a `NOT_FOUND` error, and `gh`
 * exits non-zero, so `ghGraphqlRead` throws and the other lookups in the same query are
 * lost with it. Here the field stays null and the rest is the answer. Any other error
 * still throws.
 */
export function ghGraphqlReadLookups<T = unknown>(
  query: string,
  variables: Record<string, string | number> = {},
): T {
  return lookupsResult<T>(ghRead(...graphqlArgs(query, variables)));
}

/** What a query of lookups returned: `NOT_FOUND` errors alone leave their fields null. */
export function lookupsResult<T = unknown>(result: RunResult): T {
  let parsed: { data?: unknown; errors?: unknown } | undefined;
  try {
    parsed = JSON.parse(result.stdout) as { data?: unknown; errors?: unknown };
  } catch {
    parsed = undefined;
  }
  const errors = parsed?.errors;
  const onlyNotFound =
    Array.isArray(errors) &&
    errors.length > 0 &&
    errors.every((error) => typeof error === "object" && error !== null && (error as { type?: unknown }).type === "NOT_FOUND");
  if (onlyNotFound && parsed?.data !== undefined && parsed.data !== null) return parsed.data as T;
  return graphqlResult<T>(result);
}

/**
 * Whether a failed `git commit` failed because there was nothing to commit.
 *
 * Separated from the caller so it can be tested without a repository, and named
 * after what it means rather than what it matches: this is not an error to report,
 * it is the answer "no changes", and a caller that treats it as a failure abandons
 * the steps that came after the commit.
 */
export function nothingToCommit(result: RunResult): boolean {
  return /nothing to commit|no changes added to commit/i.test(`${result.stdout} ${result.stderr}`);
}

/** Run a `git` command on the work tree, as `work-tree-git.ts` says it is run. */
export function gitRun(...args: string[]): RunResult {
  const { cmd, env } = workTreeGit(args);
  return run(cmd, env);
}

/**
 * Run one read of the remote, retrying the way `ghRead` does. `command` names it in the log;
 * `run` is the git that talks to the remote (`git-network.ts`).
 *
 * `git` words a dropped connection differently from `gh`, hence the second pattern. A
 * branch or a remote that is not there matches neither, and is answered at once.
 */
export function retryGitRemoteRead<T extends RunResult>(command: "ls-remote" | "fetch", run: () => T): T {
  return retryRead(
    `git ${command}`,
    run,
    (result) =>
      looksTransient(result) ||
      /(could not resolve host|failed to connect|couldn't connect|connection (refused|timed out)|returned error: (429|5[0-9][0-9])|early EOF|RPC failed|hung up unexpectedly|GnuTLS|SSL_ERROR|HTTP\/2 stream)/i.test(
        result.stderr,
      ),
  );
}

/** What a caller of `gitRunWith` may add to one invocation. */
export interface GitRunOptions {
  /** Variables added to the inherited environment, for this one process. */
  env: Record<string, string>;
  /** Text for the command's stdin, for the commands that take one (`hash-object --stdin`). */
  stdin?: string;
}

/**
 * Run one `git` command with variables added to its environment.
 *
 * Two callers, and both build a tree out of plumbing rather than checking anything out:
 * `mcp/attachments.ts`, publishing drafts onto an orphan branch, and
 * `adapters/github/base-edit.ts`, committing an amendment onto the base branch's own
 * tree without a switch. That means `GIT_INDEX_FILE` has to point at a temporary index
 * — and it must NOT mean assigning to `process.env`, because that variable would stay
 * set for every later `git` in the same server process: the next tool call's `git` would
 * read and write an index holding only those files, and the run's own checkout would be
 * the thing that broke. The environment is built for one process and dies with it.
 *
 * It lives here rather than as a local `Bun.spawnSync` in that server because it is
 * `gitRun` with one more thing added, and a second copy of the spawn-and-trim would
 * be a second place for the two to disagree about what a `RunResult` is.
 *
 * The environment is ADDED to rather than replacing it. A command that had to restate
 * PATH, HOME and whatever `actions/checkout` left in `.git/config` is a command that
 * will eventually restate one of them wrongly.
 */
export function gitRunWith(options: GitRunOptions, ...args: string[]): RunResult {
  const proc = Bun.spawnSync({
    cmd: ["git", ...args],
    stdout: "pipe",
    stderr: "pipe",
    ...(options.stdin !== undefined ? { stdin: Buffer.from(options.stdin) } : {}),
    env: { ...process.env, ...options.env },
  });
  return {
    code: proc.exitCode ?? 1,
    stdout: proc.stdout ? proc.stdout.toString("utf8").trim() : "",
    stderr: proc.stderr ? proc.stderr.toString("utf8").trim() : "",
  };
}

/**
 * Throw unless a command exited 0, naming what it was trying to do.
 *
 * `what` completes the sentence — "could not <what>" — and the command's own last
 * words follow it, stderr first: stdout is where a command that worked puts its
 * answer, so when both speak the failure is the half worth reading.
 *
 * One definition because every `gh` and `git` caller in this repository makes this
 * check, and a copy per call site is what lets two of them disagree about which
 * stream is the reason. A caller whose failure is a sentence other than "could not
 * <what>" keeps its own `if` and its own words: the check is not worth a message
 * bent out of shape.
 */
export function mustSucceed(result: RunResult, what: string): void {
  if (result.code !== 0) throw new Error(`could not ${what}: ${result.stderr || result.stdout}`);
}

/**
 * Splits a string of one or more back-to-back, complete top-level JSON
 * values (objects or arrays, no separator between them) into an array of
 * parsed values -- what `gh api ... --paginate` (without `--jq`) actually
 * emits on stdout: each page's whole response body written in sequence, not
 * a single valid JSON document.
 *
 * Exported for the callers that must keep a RETRYING read (`ghRead`) and so
 * cannot go through `ghPaginated` (which runs `gh` once and throws): they read
 * with `--jq "[.[].body]"`, whose per-page result is one JSON array per page
 * written in sequence, and split the pages themselves. Every other caller
 * should prefer `ghPaginated`, which wraps this.
 */
export function splitConcatenatedJson(text: string): unknown[] {
  const results: unknown[] = [];
  let depth = 0;
  let start = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') {
      inString = true;
      continue;
    }
    if (c === "{" || c === "[") {
      if (depth === 0) start = i;
      depth++;
    } else if (c === "}" || c === "]") {
      depth--;
      if (depth === 0 && start !== -1) {
        results.push(JSON.parse(text.slice(start, i + 1)));
        start = -1;
      }
    }
  }
  return results;
}

/**
 * Run `gh api <path> --paginate` and flatten the concatenated per-page JSON
 * arrays into a single array -- the TS equivalent of the common
 * `gh api ... --paginate | jq -s 'add // []'` bash idiom. Throws on
 * non-zero exit.
 */
export function ghPaginated<T = unknown>(...args: string[]): T[] {
  refuseWriteInRead(args);
  const { code, stdout, stderr } = gh(...args, "--paginate");
  if (code !== 0) {
    throw new Error(`gh ${args.join(" ")} --paginate: ${stderr || stdout}`);
  }
  if (!stdout.trim()) return [];
  const flat: T[] = [];
  for (const page of splitConcatenatedJson(stdout)) {
    if (Array.isArray(page)) flat.push(...(page as T[]));
  }
  return flat;
}

/**
 * Fire a `workflow_dispatch`, with the one error shape every caller wants.
 *
 * Four call sites had grown their own copy of this: run `gh workflow run`, log a
 * WARN with the combined stderr/stdout on failure, log the success otherwise,
 * return whether it took. The duplication mattered because a dispatch failing
 * quietly is how an agent chain stops without anyone noticing, so the reporting
 * is the substance here, not boilerplate.
 *
 * `context` prefixes both messages so a log line still says who was dispatching.
 *
 * ## The identity is the calling workflow's own token
 *
 * No caller passes one, and none should: every workflow that dispatches declares
 * `actions: write`, so the ambient `GH_TOKEN` it already holds can start a run —
 * `workflow_dispatch` is the documented exception that runs when `GITHUB_TOKEN` is
 * what asked for it, which is why it is how this system replaces the events GitHub
 * suppressed (see `dispatch-targets.ts`). A workflow whose own token could not start
 * one would be declaring the wrong permission, and the fix belongs in its
 * `permissions` block rather than in a PAT threaded through here — a PAT reaches a
 * call site and the permission reaches the job, and only the second is visible to
 * whoever reads the workflow.
 *
 * ## The name is a type, not a string
 *
 * `workflow` is a `DispatchableWorkflow`, obtainable only from
 * `dispatchableWorkflow` at one of the three places a name is chosen, so
 * `dispatchWorkflow(ctx, "something.yml")` does not compile. That is the interface;
 * `refuseDispatch` above is the backstop for the argv that reaches `gh` some other
 * way, and `tests/contract/dispatch-sites.test.ts` is the review-time half.
 */
export function dispatchWorkflow(
  context: string,
  workflow: DispatchableWorkflow,
  args: string[] = [],
  log: (message: string) => void = (m) => console.error(m),
): boolean {
  return dispatchWorkflowAttempt(context, workflow, args, log).ok;
}

/** What one `workflow_dispatch` call came back with — see `dispatchWorkflowAttempt`. */
export interface DispatchAttempt {
  /** GitHub accepted the dispatch: a run was started. */
  readonly ok: boolean;
  /**
   * What `gh` printed when it refused, verbatim, and `""` when it did not. `stderr ||
   * stdout` because a fake or a future `gh` may use either.
   *
   * Kept rather than reduced to an exit code, because the reason is what a person is
   * told and what decides whether a second attempt can help: a rate limit clears, a
   * missing permission does not. `dispatchRunner` is the one caller that needs it.
   */
  readonly error: string;
}

/**
 * The same call as `dispatchWorkflow`, answering with what `gh` said instead of a boolean.
 *
 * `dispatchWorkflow` is "did it take", and every stand-in but one only needs that.
 * `dispatchRunner` needs the reason: it classifies a refusal as transient or permanent
 * to decide whether to try again, and quotes the text to a person when it gives up. A
 * boolean cannot carry either, and returning an object from `dispatchWorkflow` itself
 * would have made `if (!dispatchWorkflow(…))` — the shape all six of its callers write
 * — compile and always take the truthy branch.
 */
export function dispatchWorkflowAttempt(
  context: string,
  workflow: DispatchableWorkflow,
  args: string[] = [],
  log: (message: string) => void = (m) => console.error(m),
): DispatchAttempt {
  const argv = ["workflow", "run", workflow, ...args];
  const { code, stdout, stderr } = runDispatch(argv);
  if (code) {
    const error = stderr || stdout;
    log(`${context}: WARN failed to dispatch ${workflow}: ${error}`);
    return { ok: false, error };
  }
  log(`${context}: dispatched ${workflow}`);
  return { ok: true, error: "" };
}

/**
 * How long a retried dispatch waits before each further attempt, and so how many there are.
 *
 * Two waits, three attempts. Widening, because the point is to outlast a blip rather than to
 * sit out an outage: a run holds a runner while this sleeps. A rate limit that lasts until
 * the installation's hourly reset outlasts it, and that is not this function's to cover —
 * the caller that must not lose the dispatch has a recovery of its own (the patrol, for a
 * validation).
 */
export const DISPATCH_RETRY_DELAY_MS: readonly number[] = [1_000, 2_000];

/** What `dispatchWorkflowRetrying` has to say: whether a run was started, and when not, why and how often. */
export type DispatchRetry =
  | { readonly started: true }
  | {
      readonly started: false;
      /** What `gh` printed on the last refusal, exactly as GitHub returned it. */
      readonly cause: string;
      readonly attempts: number;
      readonly rejection: DispatchRejection;
    };

/**
 * Start a workflow, retrying the refusals a second call can clear.
 *
 * The refusal is classified from the text `gh` printed (`classifyDispatchRejection`): a rate
 * limit, a 5xx or a transport failure is tried again within `DISPATCH_RETRY_DELAY_MS`, and a
 * `403`, a `404`, a `422`, a bad token or anything unrecognised is not, because those are the
 * same on the next call. Every refusal is logged with GitHub's own words by the attempt
 * itself, so the text a person reads in the log is the text GitHub sent.
 *
 * A rejected call started nothing, and the one shape that could — GitHub refusing the
 * RESPONSE after accepting the dispatch — is the caller's to catch downstream.
 *
 * `onRefused` is called once per refused attempt, so a caller that keeps a record of
 * attempts (`dispatchRunner`'s ops log) writes it without owning the loop.
 */
export function dispatchWorkflowRetrying(
  context: string,
  workflow: DispatchableWorkflow,
  args: string[],
  options: {
    log?: (message: string) => void;
    onRefused?: (refusal: { attempt: number; rejection: DispatchRejection; error: string }) => void;
  } = {},
): DispatchRetry {
  const log = options.log ?? ((message: string) => console.error(message));
  const attempts = DISPATCH_RETRY_DELAY_MS.length + 1;
  for (let attempt = 1; ; attempt++) {
    const call = dispatchWorkflowAttempt(context, workflow, args, options.log);
    if (call.ok) return { started: true };
    const rejection = classifyDispatchRejection(call.error);
    options.onRefused?.({ attempt, rejection, error: call.error });
    const delay = DISPATCH_RETRY_DELAY_MS[attempt - 1];
    if (rejection === "permanent" || delay === undefined) {
      return { started: false, cause: call.error, attempts: attempt, rejection };
    }
    log(`${context}: the dispatch was refused transiently (attempt ${attempt} of ${attempts}), waiting ${delay}ms and trying again`);
    pause(delay);
  }
}
