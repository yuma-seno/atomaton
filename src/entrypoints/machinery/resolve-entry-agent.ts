#!/usr/bin/env bun
/**
 * resolve-entry-agent.ts — Parse the "/agent-name" slash command from a
 * newly-opened issue's body, and emit agent/number/type/notify as step
 * outputs for atomaton-entry.wac.ts.
 *
 * Env: NUMBER, SENDER (issue number + the user who opened it), GITHUB_REPOSITORY, GH_TOKEN
 * Writes to $GITHUB_OUTPUT: agent, number, type, notify -- only if a valid
 * slash command was found; otherwise writes nothing, so a downstream
 * `if: steps.resolve.outputs.agent != ''` naturally stays false.
 *
 * The command may sit anywhere in the body on a line of its own -- an issue
 * that argues its case and closes with `/atomaton` dispatches (#488, #489
 * each closed with one and started nothing). What keeps the scan from
 * mistaking prose for a dispatch is that the WHOLE line must be the command:
 * an agent mentioned inside a sentence never matches.
 *
 * ## Why the body is read back, and not taken from `issues.opened`
 *
 * `GITHUB_EVENT_PATH`'s `issue.body` is the body as it was when the event fired.
 * An issue edited between opening and this step -- a stray `/reviewer` removed,
 * the command corrected -- would dispatch what the thread no longer says. The
 * payload is trusted for the POINTER only: `NUMBER` says which issue, and the
 * body comes from the issues endpoint, the same one `readTargetState` reads
 * (`adapters/github/node-body.ts`).
 *
 * ## Who may start a run
 *
 * Only an author who can write to the repository (`domain/work/author-membership.ts`).
 * The job's `if:` cannot call an API, and the event's `author_association` is not trusted
 * (a private organisation member arrives as `CONTRIBUTOR` or `NONE`), so the question is
 * asked here, of the issue's author as the thread holds it now. An author who cannot write
 * gets the same nothing as an issue with no command in it. It is asked only once a command
 * was found, so an issue that asks for nothing costs no call.
 *
 * A read that fails stops the step rather than writing nothing: writing nothing
 * is indistinguishable from an issue that asked for no agent, and an issue that
 * asked for one would silently start nothing (`restore-agent-session.ts` refuses
 * the same way over a session it could not read).
 */
import { isAgentName, AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import { proseOnly } from "../../adapters/github/tags.ts";
import { readIssueAuthor, readIssueBody } from "../../adapters/github/node-body.ts";
import { authorCanWrite } from "../../adapters/github/author-can-write.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

/**
 * The prose lines a command may sit on, in order.
 *
 * Blank lines and HTML comments are skipped because neither is visible on the
 * rendered issue: an issue that carries only an `atomaton:notify` tag before
 * its command looks exactly right to a person. Atomaton writes such comments
 * itself — the `atomaton:notify` tag `create_sub_issue` prefixes a body with
 * is one — and an issue that carried one silently started nothing.
 *
 * A command may also sit below the prose, on a line of its own (#488, #489).
 * What keeps reading past the opening paragraph from turning a discussion's
 * mention of `/engineer` into a dispatch is that the WHOLE line has to be the
 * command: an agent named inside a sentence never matches.
 *
 * Fenced code is skipped too (#311), for the opposite reason: it is perfectly visible.
 * A `/engineer` inside a code block is somebody quoting the format, not making a
 * request, and the thread readers do not take it for one. `proseOnly` blanks the
 * fences, so these lines are the body's prose, and the entry and the thread
 * answer "is this a command" the same way about the same body.
 */
function proseLines(body: string): string[] {
  const lines: string[] = [];
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("<!--") && line.endsWith("-->")) continue;
    lines.push(line);
  }
  return lines;
}

/** A line that is exactly one slash command and nothing else: `/engineer`. */
const BARE_COMMAND = new RegExp(`^/(${AGENT_NAME_PATTERN})$`);

function bareCommand(line: string): string | undefined {
  const m = BARE_COMMAND.exec(line);
  return m?.[1];
}

function main(): void {
  const number = (process.env.NUMBER ?? "").trim();
  const sender = process.env.SENDER ?? "";

  if (!number) {
    console.error("resolve-entry-agent: NUMBER is not set; there is no issue to read");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const read = readIssueBody(number, repo);
  if (!read.known) {
    throw new Error(`could not read issue ${number} to find the command in it: ${read.why}`);
  }

  /** The one place agent + number + type + notify are written from. */
  const emit = (agent: string): void => {
    const author = readIssueAuthor(number, repo);
    if (!author.known) {
      throw new Error(`could not read the author of issue ${number}: ${author.why}`);
    }
    if (!authorCanWrite(repo, author.login)) {
      console.error(`resolve-entry-agent: ${author.login} cannot write to ${repo}, so '/${agent}' starts nothing`);
      return;
    }
    writeStepOutput({ agent, number, type: "issue", notify: sender });
  };

  const agent = agentNamedInBody(read.body);
  if (agent !== undefined) emit(agent);
}

/** The agent an issue body calls, or undefined. The patrol reads an untaken issue with it too. */
export function agentNamedInBody(text: string): string | undefined {
  const lines = proseLines(proseOnly(text));

  // The opening line keeps the strict reading it always had: a slash there that
  // is not a bare name is the typo / instructions-on-the-line case, worth a
  // warning rather than a scan. The name is spliced into shell text downstream
  // (`AGENT="${{ inputs.agent }}"` in atomaton-runner) and into an
  // agent-definition path, so anything that is not a bare name stops before
  // anything reaches that text. Emitting no output leaves the caller's
  // `if: steps.resolve.outputs.agent != ''` false, which is the same no-op as an
  // issue that opened with no slash command at all.
  //
  // A warning rather than silence because the two realistic causes are a typo
  // and the documented-elsewhere habit of writing instructions on the command
  // line: `/engineer implement X` reads as valid to a human and is not.
  const first = lines[0] ?? "";
  if (first.startsWith("/")) {
    const agent = first.slice(1).trim();
    if (agent && !isAgentName(agent)) {
      console.error(
        `::warning::Ignoring '/${agent}': an agent command must be a bare name on its own line ` +
          `(for example '/engineer'), with any instructions on the lines after it.`,
      );
    } else if (agent) {
      return agent;
    }
    // A first line that is merely "/" writes nothing and falls through.
  }

  // Everywhere else, an entire line that is exactly one bare command counts --
  // the issue that argues its case first and calls at the end. Sentences that
  // mention an agent, and slash-leading paths like `/tmp/x`, are whole prose
  // lines that are not commands, and never match. The scan runs even after a
  // warned opening line: the warning is about that line, not a veto on the body.
  for (const line of lines.slice(1)) {
    const agent = bareCommand(line);
    if (agent !== undefined) return agent;
  }
  return undefined;
}

if (import.meta.main) main();
