/**
 * agent-definitions.ts — which agent names the machinery can actually start.
 *
 * A name is dispatchable when `.github/atomaton/agent-definitions/<name>.md` exists, and
 * that fact was checked in exactly one place: `extract-directive.ts`, on its way to
 * reading a handoff line out of an agent's text. Everywhere a name arrives as an
 * ARGUMENT — `create_pr`'s `reviewer`, `open_base_edit_pr`'s `reviewer`,
 * `launch_sub_agent`'s `agent` — it was written down unexamined. A name with no
 * definition is then accepted, written into a pull request body or a dispatch comment,
 * and read back by a validation that silently skips it: checks green, nobody started, no
 * error anywhere (#820).
 *
 * So the check lives here rather than beside the reader that used it first, because the
 * writers need it too and a second copy would be the one that drifts. The directory is
 * resolved through `machineryPath`, the same way validation resolves the one it reads.
 *
 * ## An empty roster is not a refusal
 *
 * `definedAgents` answers `[]` when the directory cannot be read — this process is not
 * in the machinery tree, or `ATOMATON_MACHINERY_ROOT` did not reach it. A boundary that
 * cannot see the roster must not turn every handoff away, so `unknownAgentRefusal`
 * accepts the name and says so in the log: the same policy as
 * `domain/delivery/deliverable-integrity.ts`, which reports an empty definitions
 * directory as one problem instead of failing everything measured against it.
 */
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { AGENT_DEFINITIONS_DIR } from "../../domain/machinery/machinery-layout.ts";
import { machineryPath } from "./machinery.ts";

/** The directory holding one `<name>.md` per agent the machinery can start. */
export function agentDefinitionsDir(): string {
  return machineryPath(AGENT_DEFINITIONS_DIR);
}

/**
 * Whether a definition exists for `name`, which is what makes a name dispatchable.
 *
 * The same check `extractDirective` makes before accepting a line, exposed because
 * a name can arrive as a bare value rather than as text to be read -- a person's
 * command carries the name it typed, and it has to clear the same bar a line does.
 * A name with no definition would fail at `gh workflow run`, which is the moment
 * there is nowhere left to report it.
 */
export function hasAgentDefinition(name: string, defDir: string): boolean {
  return name !== "" && existsSync(join(defDir, `${name}.md`));
}

/**
 * Every agent the machinery can start, sorted.
 *
 * Empty when the directory cannot be read: a missing directory, a file where one was
 * expected, and a permission denial all answer the same way, because the caller's
 * question is "which names may I use" and none of them is a list.
 */
export function definedAgents(defDir: string = agentDefinitionsDir()): string[] {
  try {
    return readdirSync(defDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name.slice(0, -".md".length))
      .sort();
  } catch {
    return [];
  }
}

/**
 * Why `name` names no agent the machinery can start, or undefined when it does.
 *
 * Returned rather than thrown so each boundary refuses in its own idiom — `mcpFail` for
 * a tool argument, a thrown task error for `launch_sub_agent` — and appends the remedy
 * only it knows. An empty name is "nobody was named", which is a valid answer for a
 * `reviewer`, so it is never a refusal.
 */
export function unknownAgentRefusal(name: string): string | undefined {
  if (name === "") return undefined;
  const known = definedAgents();
  if (known.includes(name)) return undefined;
  if (known.length === 0) {
    // Nothing to hold the name against. Accepting it is the behaviour this check was
    // added to replace, so say so rather than doing it quietly.
    console.error(
      `[atomaton-agent-definitions] no agent definitions under ${agentDefinitionsDir()}, ` +
        `so '${name}' cannot be checked against them; accepting it unchecked`,
    );
    return undefined;
  }
  return (
    `\`${name}\` has no agent definition under ${AGENT_DEFINITIONS_DIR}, so no run would ever start for it: ` +
    `the name would be written where a dispatch is read from, and the reader would skip it because it can ` +
    `start nothing. Agents that do have a definition: ${known.join(", ")}.`
  );
}
