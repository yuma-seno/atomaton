/**
 * directive.ts — the agent a run's closing message handed the turn to.
 *
 * One definition, because the text is read in one place: `post-result-comment.ts` reads
 * the message it is about to post, so the hand-off it writes onto the thread and the one
 * it decided are the same reading of the same words.
 *
 * It used to be `extract-directive.ts`, a script `summarize-run.ts` spawned against the
 * run's local output file — a value made before the comment existed, so a run whose
 * comment was never posted could still have its hand-off executed (#1122). The function
 * is what survived: the file it read is now the text the comment carries.
 *
 * Accepts a standalone `/engineer` line and the common markdown-mangled form where
 * the name is wrapped in backticks.
 * A candidate is only accepted if it RESOLVES against the roster — this guards against
 * false positives like a model writing "/agent reviewer" (matching "agent", not a real
 * agent name) instead of the expected "/reviewer", which would otherwise dispatch a
 * doomed-to-run agent definition that does not exist.
 *
 * That tolerance stays even though the prompt now states the line must be bare. It was
 * considered for removal on the theory that a strict reader would force the prompt to be
 * obeyed, but the two failures fix nothing in common: a backtick makes a real handoff
 * disappear, while the failure worth preventing was a directive written alongside a
 * conclusion that needed none. Only the exclusivity of the outcome prevents that one, and
 * it is stated where the agent decides.
 */
import { agentResolver } from "../../../adapters/runner/agent-definitions.ts";
import { addresseeOf, type Addressee } from "../../../domain/work/addressee.ts";
import { AGENT_NAME_PATTERN } from "../../../domain/work/agent-name.ts";
import { lineForms } from "../../../domain/work/comment-command.ts";

const COMMAND_RE = new RegExp(`^\\/(${AGENT_NAME_PATTERN})$`);

/**
 * The destination this text names, or `undefined` when it names nobody.
 *
 * The `Addressee` is what comes back, not a name: this is where text becomes a value
 * (`domain/work/addressee.ts`), and a caller that had to resolve a raw name first would
 * be re-deciding whether the roster was asked at all.
 */
export function directiveOf(output: string): Addressee | undefined {
  const resolve = agentResolver();
  for (const rawLine of output.split("\n")) {
    for (const candidate of lineForms(rawLine)) {
      const match = COMMAND_RE.exec(candidate);
      if (!match) continue;
      const agent = addresseeOf(resolve(match[1]!));
      if (agent) return agent;
    }
  }
  return undefined;
}
