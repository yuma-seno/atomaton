/**
 * node-body.ts — the prose a comment or an issue holds NOW, read by the pointer a payload gives.
 *
 * The entry (`parse-comment-command.ts`, `resolve-entry-agent.ts`) used to take the body out
 * of the webhook payload: `event.comment.body` for a slash command, `event.issue.body` for
 * the dispatch an opened issue carries. A payload is a snapshot of the moment the event
 * fired, so the entry and the thread could answer two different questions about one body —
 * an edit landing between the event and the step read as the text nobody sees any more, and
 * the run started on something the thread no longer says. What the payload is still trusted
 * for is the pointer: which comment, on which node. These two reads turn that pointer into
 * the text, from the source everything else reads.
 *
 * `--jq .body` is the same read `commentOnVerified` makes of a write it has to see landed,
 * so a fixture that answers one answers this. A comment's words and its author are one
 * object at one address, so the entry reads them together (`readComment`): one call on
 * every comment the repository gets, rather than two for the same object.
 *
 * A body that could not be read is not a body with no command in it. `{known: false}` carries
 * why, and the entry stops its step: "no command" starts nothing and reports nothing, which
 * is how a failed read would hide (#1148).
 */
import { ghRead } from "./gh.ts";

/** The answer, or the reason there is none — the shape `readTargetState` answers in. */
export type NodeBody = { known: true; body: string } | { known: false; why: string };

/**
 * Where one node's body lives, with the placeholders `gh` fills from the checkout when the
 * caller runs inside the repository it means — the same two spellings `readTargetState` has.
 */
function bodyPath(kind: "issues" | "issues/comments", id: number | string, repo?: string): string {
  return `repos/${repo || "{owner}/{repo}"}/${kind}/${id}`;
}

function readBody(path: string): NodeBody {
  const { code, stdout, stderr } = ghRead("api", path, "--jq", ".body");
  if (code !== 0) {
    return { known: false, why: (stderr || stdout || `gh exited ${code}`).trim().split("\n")[0] ?? "" };
  }
  // `null` is how `--jq .body` prints a body GitHub holds as empty — an issue opened with
  // nothing in it. It is not the four-letter body "null", and no command can sit in it.
  return { known: true, body: stdout === "null" ? "" : stdout };
}

/** Who wrote a node, as the thread holds it now — the author the entry asks about, not the event's `sender`. */
export type NodeAuthor = { known: true; login: string; type: string } | { known: false; why: string };

function readAuthor(path: string): NodeAuthor {
  const { code, stdout, stderr } = ghRead("api", path, "--jq", '[.user.type, .user.login] | join(" ")');
  if (code !== 0) {
    return { known: false, why: (stderr || stdout || `gh exited ${code}`).trim().split("\n")[0] ?? "" };
  }
  const [type = "", login = ""] = stdout.trim().split(" ");
  return login === "" ? { known: false, why: "the node has no author" } : { known: true, login, type };
}

/** One comment as the thread holds it now: its words and who wrote them, in one read. */
export type NodeComment =
  | { known: true; body: string; login: string; type: string }
  | { known: false; why: string };

/**
 * One comment's body and author, by the id an `issue_comment` payload names — two answers
 * the entry used to fetch with two calls to the same address.
 */
export function readComment(commentId: number | string, repo?: string): NodeComment {
  const { code, stdout, stderr } = ghRead(
    "api",
    bodyPath("issues/comments", commentId, repo),
    "--jq",
    "{body: .body, type: .user.type, login: .user.login}",
  );
  if (code !== 0) {
    return { known: false, why: (stderr || stdout || `gh exited ${code}`).trim().split("\n")[0] ?? "" };
  }
  let read: { body?: unknown; type?: unknown; login?: unknown };
  try {
    read = JSON.parse(stdout) as typeof read;
  } catch {
    return { known: false, why: `the comment did not read as an object: ${stdout.trim().slice(0, 80)}` };
  }
  const login = typeof read.login === "string" ? read.login : "";
  if (login === "") return { known: false, why: "the node has no author" };
  // A body GitHub holds as empty reads as `null`, and no command can sit in it.
  const body = typeof read.body === "string" ? read.body : "";
  return { known: true, body, login, type: typeof read.type === "string" ? read.type : "" };
}

/** The author of one issue, by the number the payload names. */
export function readIssueAuthor(number: number | string, repo?: string): NodeAuthor {
  return readAuthor(bodyPath("issues", number, repo));
}

/** One issue's or pull request's body, by the number the payload names. */
export function readIssueBody(number: number | string, repo?: string): NodeBody {
  return readBody(bodyPath("issues", number, repo));
}
