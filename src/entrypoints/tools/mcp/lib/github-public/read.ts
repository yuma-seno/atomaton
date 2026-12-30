/**
 * read.ts — what this server reaches GitHub with, and the one argument every call is
 * composed from.
 *
 * ## Why not `lib/github/plumbing.ts`
 *
 * That module's first act resolves THIS repository into `REPO` and hardens the
 * process for a credential already in its environment. Both are right for a server
 * whose subject is one repository and wrong for one whose subject is somebody else's:
 * `REPO` sitting beside an argument that names another repository is a second answer
 * to "which repository", and the hardening is a once-per-process record, so a copy of
 * it here would be a record of a call this process cannot make twice. So `gh` comes
 * from the adapter directly and the three helpers this server needs are below.
 *
 * ## Where the read-only promise is kept
 *
 * Two things in this server reach GitHub, and both are read-shaped. `restGet` below
 * builds exactly one argv: `gh api <path>`, with no flag at all. The conversation comes
 * from `listComments`, the repository's single reader of a node's comments
 * (`adapters/github/thread.ts`), which runs `gh api <path> --paginate` — `--paginate` is
 * the only flag the server runs anywhere, and it cannot write.
 *
 * What can write through `gh api` is `--method`/`-X`, `-f`/`-F`/`--field` (a field makes
 * the request a POST without saying so) and `--input`, which carries a whole request
 * body. `refuseWrite` refuses all four by name, at the one function here that composes
 * an argv — because a structure is what the next edit keeps while changing the call. The
 * test over what the fake `gh` actually received is the other half: it asserts the
 * shape of every call this server made, the adapter's included.
 */
import { ghRead } from "../../../../../adapters/github/gh.ts";
import { z } from "../../../../../adapters/mcp/mcp-tool.ts";

export function log(msg: string): void {
  console.error(`[atomaton-github-public] ${msg}`);
}

export function fail(message: string): never {
  throw new Error(message);
}

const NOT_A_REPO = "must be an owner/name pair, such as microsoft/TypeScript";

/**
 * `owner/name` of somebody else's repository.
 *
 * Checked here rather than in each tool, because this is the one string from a caller
 * that becomes part of a REST path — `repos/<repo>/issues/<number>`. A slug carrying
 * `..` would address a different endpoint, and one carrying `?` would arrive with
 * query parameters of its own. The pattern is GitHub's own shape: an owner is letters,
 * digits and hyphens; a name adds dots and underscores. `.` and `..`, the two names a
 * traversal is spelled with, are refused by the `refine` and not by the pattern: a
 * lookahead there is advertised to the model's runner, and one that reads patterns as
 * RE2 fails the whole run over it.
 */
export const EXTERNAL_REPO_ARG = z
  .string()
  .regex(/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/, NOT_A_REPO)
  .refine((repo) => !/\/\.\.?$/.test(repo), NOT_A_REPO)
  .describe(
    "The repository to read, as `owner/name` — for example `microsoft/TypeScript`. " +
      "Another repository, not the one this run is working on.",
  );

/** The flags that would turn `gh api <path>` from a read into something else. */
const WRITE_FLAGS = ["-X", "--method", "-f", "--raw-field", "--field", "-F", "--input", "--field-file"];

/**
 * Refuse an argv that is not one bare REST path.
 *
 * Exported because it is the whole of the read-only promise and a test has to be able
 * to hand it the argv the promise is about — `["api", "x", "-X", "POST"]` — rather than
 * trusting that no caller builds one.
 */
export function refuseWrite(argv: readonly string[]): void {
  const [command, path, ...rest] = argv;
  const flag = argv.find((arg) => WRITE_FLAGS.includes(arg.split("=", 1)[0]!));
  if (command === "api" && rest.length === 0 && path !== undefined && !path.startsWith("-") && flag === undefined) return;
  fail(
    `Refusing \`gh ${argv.join(" ")}\`: this server reads other repositories and holds no write path. ` +
      "It runs `gh api <path>` and nothing else, because a GET cannot write — " +
      (flag === undefined
        ? "and that argv is not one path after `api`."
        : `${flag} is what makes the request a write rather than a read.`),
  );
}

/**
 * One REST read, or a tool error.
 *
 * A failed read is an error rather than an empty answer: "that repository has no
 * issues" and "that repository could not be read" are the two answers a caller must
 * never have to tell apart from the same shape, and an empty list is how the second
 * one gets read as the first.
 */
export function restGet<T>(path: string): T {
  const argv = ["api", path];
  refuseWrite(argv);
  const { code, stdout, stderr } = ghRead(...argv);
  // The path is in the message because the question "which repository" is exactly what
  // an external read gets wrong: `gh: Not Found (HTTP 404)` on its own says nothing
  // about whether the repository is missing, the number is, or neither is.
  if (code) fail(`\`gh api ${path}\` failed: ${stderr || stdout}`);
  return (stdout ? JSON.parse(stdout) : null) as T;
}
