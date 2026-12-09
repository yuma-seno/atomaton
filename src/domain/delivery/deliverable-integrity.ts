/**
 * deliverable-integrity.ts — whether the `.github/atomaton/` a pull request would
 * merge is internally consistent, decided from its content and nothing else.
 *
 * ## What this is for
 *
 * A name in configuration that resolves to nothing is the one class of defect
 * this project keeps producing and cannot see. `mcp_servers: [acme]` with
 * no `acme` in tools.yaml aborts the whole run before a single server
 * starts; `chain.labels.in_progres` guards work with a label nobody applies; a
 * `merge.gates` entry that fails validation resolves the WHOLE list to empty,
 * so every trigger stops firing. Each of those is silent at merge time and
 * surfaces on whoever triggers the next run.
 *
 * ## What it deliberately does not do
 *
 * No new validator is written here. Every rule below is either a reference that
 * either resolves or does not, or a call to a resolver that already exists and
 * already runs — `resolveMergeGates`,
 * `resolveDeployTargets`, `resolveDeclaredSecrets`. All four are pure functions of
 * a config value, and all four currently run too late to matter: at merge time, at
 * deploy time, when a credential is handed out. Running them at pull-request time
 * adds no opinion, it moves an existing one earlier.
 *
 * Anything that needs a run to find out is out of scope and stays out. Whether a
 * `checks` entry passes, whether a deploy target's shell works, whether a model
 * answers — none of that is knowable from the files, and pretending otherwise
 * would make this a second, worse CI.
 *
 * ## Where the agent definitions and tools.yaml are checked
 *
 * Not here. `atoma validate --agent-def X.md --tools-file tools.yaml` already
 * checks the parse, `mcp_servers` against the tools file, `knows_about` targets,
 * `extra_body` reserved keys and the hook paths the tools
 * file names — using the same code the run itself uses. `validate-deliverable.ts`
 * calls it once per agent definition rather than reimplementing any of that in
 * TypeScript, which would be the same facts in two languages.
 *
 * So this module owns exactly one format: config.yaml, which is delivery's own and
 * which the core has never heard of.
 */
import { resolveChecks } from "./check-jobs.ts";
import { AGENT_ISSUE_OFF } from "../../domain/work/filed-issue.ts";
import { resolveDeclaredSecrets, TOOL_SECRETS } from "./declared-secrets.ts";
import { DEPLOY_ARMS, resolveDeployJobs } from "./deploy-jobs.ts";
import { resolveMergeGates } from "./merge-gates.ts";
import type { AtomatonConfig } from "./declared-config.ts";
import {
  CHAIN_LABELS,
  MERGE_POLICIES,
  NEW_RELEASE_MODES,
  NEW_RELEASE_SCOPES,
  PATROL_MODES,
  isMergePolicy,
  isNewReleaseMode,
  isNewReleaseScope,
  isPatrolMode,
} from "./declared-config.ts";
import { DEFAULT_CD_WORKFLOW, DEFAULT_CI_WORKFLOW } from "./shipped-workflows.ts";

/**
 * One section of config.yaml, or `null` for a value whose interior config.yaml
 * does not describe.
 *
 * `null` is not "anything goes" — it is "the key is recognised and something else
 * decides what may be in it". `merge.gates` and `deploy.on_merge` are both `null`
 * here and both validated below by their own resolver.
 */
interface Section {
  /** Keys recognised by name. */
  readonly children?: Readonly<Record<string, Section | null>>;
  /**
   * Present when any name is legal at this level, and the shape each one takes.
   *
   * `chain.labels` is the case that needs it: four names with meanings, and an
   * index signature for a project's own.
   */
  readonly anyName?: Section | null;
}

/**
 * A level whose names the compiler cannot enumerate.
 *
 * Two things make one: `Record<string, …>`, whose keys are `string` rather than a
 * list a mapped type can walk, and `chain.labels`, whose index signature puts a
 * project's own names beside the four that mean something. What may be inside them
 * is written by hand rather than derived, so each carries a comment saying what it
 * holds.
 */
interface ArbitraryNames extends Section {
  readonly anyName: Section | null;
}

/**
 * One value of [`AtomatonConfig`], as the runtime schema describes it.
 *
 * A scalar, a list, and a value this file only passes through (`checks.jobs` is
 * `unknown`) are all `null`: the key is recognised, and something else decides what
 * may be in it. An object becomes a level of named children, each child derived the
 * same way from its own type. An index signature becomes [`ArbitraryNames`].
 *
 * `unknown` is asked about first, because `NonNullable<unknown>` is `{}` and the
 * object test below would otherwise read it as a level with no keys.
 */
type SectionFor<T> = unknown extends T
  ? null
  : NonNullable<T> extends readonly unknown[]
    ? null
    : NonNullable<T> extends object
      ? string extends keyof NonNullable<T>
        ? ArbitraryNames
        : { readonly children: { readonly [K in keyof NonNullable<T>]-?: SectionFor<NonNullable<T>[K]> } }
      : null;

/**
 * config.yaml's recognised keys, derived from [`AtomatonConfig`]'s.
 *
 * This is what makes `CONFIG_SCHEMA` a mirror the compiler holds rather than one
 * somebody has to keep in step: the schema is annotated with this, so a key renamed
 * in the interface and not in the schema fails `bun run typecheck` instead of
 * becoming a typo reported to an adopter for a setting the code reads.
 */
type ConfigSchema = {
  readonly children: { readonly [K in keyof AtomatonConfig]-?: SectionFor<AtomatonConfig[K]> };
};

/**
 * The `agents` keys every config.yaml must set, and the one value each may take
 * instead of a name.
 *
 * One list, read by the check below, so a key added here is reported with the same
 * sentence as the others. Each is a workflow that reacts to a condition rather than to
 * a request, which is why it has no thread to read a name from -- see
 * `AtomatonConfig.agents`.
 *
 * `also` is the escape a key may offer instead of a name. Only `on_agent_issue` has
 * one: an issue the machinery filed is a report nobody asked to be acted on, and
 * starting nobody is a setting a project can mean. The rest name a run that always
 * happens, so a value that is not a name is a name with no definition behind it.
 */
const REQUIRED_AGENT_KEYS: readonly { readonly key: string; readonly also?: string }[] = [
  { key: "on_config_finding" },
  { key: "on_agent_issue", also: AGENT_ISSUE_OFF },
];

/**
 * config.yaml's recognised keys.
 *
 * `AtomatonConfig` in `domain/delivery/declared-config.ts` is the definition; this is
 * the runtime mirror, because an interface is erased before anything can consult it.
 * [`ConfigSchema`] is the annotation that keeps the two honest: a key added or renamed
 * in the interface and not here does not compile. Without it the two drift in the
 * worst direction -- a key the code reads, reported here as a typo.
 */
const CONFIG_SCHEMA: ConfigSchema = {
  children: {
    base_branch: null,
    environment: { children: { setup_commands: null, max_reloads: null } },
    checks: {
      children: {
        // `null` here says only that this file does not describe the list's interior.
        // `resolveChecks` does, below: what a malformed entry means, and what a
        // duplicate name does.
        jobs: null,
        your_workflow: null,
      },
    },
    deploy: {
      children: {
        // Three lists, one per event, and `null` for the same reason as `checks`:
        // `resolveDeployJobs` describes their interior, including which of
        // `branches:` and `tags:` each one has. A key in the wrong list is a typo
        // here, which is the whole point of splitting them.
        on_merge: null,
        on_tag: null,
        on_demand: null,
        your_workflow: null,
      },
    },
    // `policy`'s two values are enumerated by `configProblems` below, for the reason
    // given under `update`: a rule about the value, not about the key's name.
    merge: { children: { policy: null, governed_paths: null, gates: null } },
    // One value, enumerated by `configProblems` below rather than by this tree:
    // `null` says only that a level this file does not describe decides what may be
    // in it, and the rule that a mode is one of three words is a rule about the
    // value, not about the key's name.
    update: { children: { on_new_release: null, detection_scope: null } },
    chain: {
      children: {
        after_handoffs: null,
        after_runs_without_change: null,
        // The four names come from `CHAIN_LABELS`, which is also what
        // `AtomatonConfig.chain.labels` names: `labels`'s index signature lets a
        // project add its own, which is why this level is one the compiler cannot
        // see inside and why the four have to come from one list.
        labels: { children: Object.fromEntries(CHAIN_LABELS.map((name) => [name, null])), anyName: null },
      },
    },
    // One value, enumerated by `configProblems` below for the reason given under
    // `update`: whether `on`/`off` is one of the modes is a rule about the value.
    patrol: { children: { mode: null } },
    // The agents a workflow starts when no thread can name one. Enumerated rather
    // than `anyName`, because each key is a specific workflow's decision and a
    // misspelled one would silently start nobody -- the failure this whole module
    // is about. `REQUIRED_AGENT_KEYS` below is what makes an absent one a problem.
    agents: { children: { on_config_finding: null, on_update_conflict: null, on_agent_issue: null } },
    // `watch` and `servers` are the two levels the compiler cannot see inside:
    // `Record<string, …>` names no keys to check, so what may be in them is written
    // here by hand -- and for `servers` the reason is the core's: every key inside a
    // server entry is passed through verbatim, so listing them would refuse a setting
    // the core accepts -- `url` and `headers` for a remote server, and whatever a
    // later release adds.
    tools: {
      children: {
        secrets: null,
        watch: { anyName: null },
        servers: { anyName: { anyName: null } },
        packages: { children: { npm: null, bun: null, pip: null } },
      },
    },
  },
};

/**
 * Every key the schema recognises, as dotted paths, with `*` for a level where
 * any name is legal.
 *
 * Exported for the documentation: `config-contract.test.ts` requires every settable
 * key to have a reference entry and a row in the index, and `config-paths.test.ts`
 * requires every key the machinery names in a message to be one this accepts.
 */
export function knownConfigKeys(): string[] {
  const paths: string[] = [];
  const walk = (section: Section, prefix: string): void => {
    for (const [name, child] of Object.entries(section.children ?? {})) {
      const path = `${prefix}${name}`;
      paths.push(path);
      if (child) walk(child, `${path}.`);
    }
    if (section.anyName !== undefined) {
      const path = `${prefix}*`;
      paths.push(path);
      if (section.anyName) walk(section.anyName, `${path}.`);
    }
  };
  walk(CONFIG_SCHEMA, "");
  return paths.sort();
}

/**
 * Whether a parsed document is a mapping.
 *
 * Exported for the config boundary, which asks this of the same document twice — once to
 * decide what the readers are handed, once here to report it — and two copies of the test
 * would be two chances for those two answers to disagree.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Keys present in `value` that the schema does not recognise, as dotted paths. */
function unknownKeys(value: unknown, section: Section, prefix: string): string[] {
  if (!isRecord(value)) return [];
  const unknown: string[] = [];
  for (const [name, child] of Object.entries(value)) {
    const path = `${prefix}${name}`;
    const declared = section.children?.[name];
    if (declared !== undefined) {
      if (declared) unknown.push(...unknownKeys(child, declared, `${path}.`));
      continue;
    }
    if (section.anyName !== undefined) {
      if (section.anyName) unknown.push(...unknownKeys(child, section.anyName, `${path}.`));
      continue;
    }
    unknown.push(path);
  }
  return unknown;
}

/**
 * What the deliverable's own files say about itself, gathered by the caller.
 *
 * Passed in rather than read here so this module stays a pure function of its
 * input and the whole rule set is testable without a directory on disk.
 */
export interface DeliverableFacts {
  /** Parsed config.yaml. */
  readonly config: unknown;
  /** Agent names available, one per `agent-definitions/<name>.md`. */
  readonly agentNames: readonly string[];
  /** File names present in `.github/workflows/`, e.g. `atomaton-check.yml`. */
  readonly workflowFiles: readonly string[];
}

/** Kept for the agent-name check below; see its call site. */
function triggerAgent(agent: string): string {
  // `$dispatch-agent` and anything else `$`-prefixed is filled in from the event
  // — see `match_trigger.ts`. There is no name here to check against a file.
  return agent.startsWith("$") ? "" : agent;
}

/**
 * Every way this config.yaml is inconsistent with the deliverable around it.
 *
 * Returns all of them rather than the first, so one pull request reports
 * everything an agent has to fix instead of one thing per round trip.
 */
export function configProblems(facts: DeliverableFacts): string[] {
  const problems: string[] = [];
  const { config, agentNames, workflowFiles } = facts;

  if (!isRecord(config)) {
    return ["`config.yaml` must be a YAML mapping."];
  }

  // ── keys nothing reads ────────────────────────────────────────────────────
  //
  // The failure this catches is total silence. A misspelled `merge.governed_path`
  // is not an error anywhere: the reader asks for `merge.governed_paths`, gets
  // undefined, takes the default, and the setting the author wrote has no effect
  // at all.
  for (const key of unknownKeys(config, CONFIG_SCHEMA, "").sort()) {
    problems.push(`\`${key}\` in config.yaml is not a setting Atomaton reads. Check the spelling.`);
  }

  // ── the lists, and exactly one of them ─────────────────────────────────
  //
  // The Atomaton lists and `your_workflow` are alternatives, and the structure says so
  // by putting them side by side. Saying it again here is what turns "both are set"
  // from a precedence puzzle -- which one wins, and does the reader remember? --
  // into a sentence naming the one to delete.
  //
  // A section's Atomaton side is one list for `checks` and three for `deploy`,
  // since a deployment is selected by the event that starts it. Any of them beside
  // `your_workflow` is the same mistake.
  for (const [section, atomatonLists] of [
    ["checks", ["jobs"]],
    ["deploy", Object.values(DEPLOY_ARMS).map((arm) => arm.key)],
  ] as const) {
    const value = config[section];
    if (!isRecord(value) || value.your_workflow === undefined) continue;
    const declared = atomatonLists.filter((list) => value[list] !== undefined);
    if (declared.length === 0) continue;
    const named = declared.map((list) => `\`${list}\``).join(" and ");
    problems.push(
      `\`${section}\` sets ${named} and \`your_workflow\`. They are alternatives: \`your_workflow\` ` +
        `dispatches a workflow of your own and nothing reads ${named}. Remove whichever you did not mean.`,
    );
  }

  // ── the resolvers, run early ──────────────────────────────────────────────
  const merge = isRecord(config.merge) ? config.merge : {};
  problems.push(...resolveMergeGates(merge.gates).problems);

  // `deploy` and `checks` are read for their SHAPE only, which is not the same as
  // taking direction from them. Letting an adopter's pipeline configure this
  // validation — running their commands, deciding what to check from their config
  // — is ruled out. Asking whether `deploy.on_tag` is a well-formed list of
  // deployments is this deliverable validating itself, and the alternative is what
  // happened before: the resolver reported it after the merge, from the deploy run,
  // where nobody is watching.
  //
  // Every list's credentials come with it, entry by entry, so this covers them too:
  // the declaration that says what Atomaton runs is the declaration that says what
  // that run may reach. A project naming its own workflow hands that workflow its own
  // secrets. `tools` is the one list belonging to a whole workflow, because the
  // servers are always Atomaton's.
  problems.push(...resolveDeployJobs(config.deploy).problems);

  // Every check, read here so a malformed one fails the pull request that wrote it
  // rather than the planning job that later cannot use it. The import for this
  // existed and nothing called it, so a `secrets:` typo or an empty `commands:`
  // reached the default branch and failed there, where the message belongs to a job
  // nobody was reading.
  problems.push(...resolveChecks(config.checks).problems);

  const tools = isRecord(config.tools) ? config.tools : {};
  problems.push(...resolveDeclaredSecrets(tools.secrets, TOOL_SECRETS).problems);

  // ── names that have to resolve to a file ──────────────────────────────────
  //
  // Only checked when the definitions were found at all. An empty set means the
  // directory was not there, and reporting every agent as missing would bury the
  // one problem that matters under noise.
  if (agentNames.length === 0) {
    problems.push("No agent definitions were found. `.github/atomaton/agent-definitions/*.md` is empty or missing.");
  }

  // ── the agents a workflow starts with no thread to read ───────────────────
  //
  // Required rather than defaulted, and the reason is the whole point of the
  // section: a default here would be this file naming an agent, which is the
  // hardcoding `agents` exists to remove. A project that renamed its engineer
  // would get a run for an agent that does not exist -- and it would get it from
  // a workflow reacting to a condition, which is the one place nobody is watching.
  //
  // Checked against `agentNames` as well as for presence, because a name that
  // resolves to no definition is the same failure one step later.
  const agents = isRecord(config.agents) ? config.agents : {};
  for (const { key, also } of REQUIRED_AGENT_KEYS) {
    const value = agents[key];
    if (typeof value !== "string" || value.trim() === "") {
      problems.push(
        `\`agents.${key}\` is required in config.yaml. It names the agent a workflow starts when no ` +
          `issue or pull request can name one, so there is nothing to fall back to.` +
          (also === undefined ? "" : ` Set it to \`${also}\` to start nobody.`),
      );
      continue;
    }
    const name = value.trim();
    if (also !== undefined && name === also) continue;
    // Only when the definitions were found; otherwise the message above already
    // says the directory is missing and every name would be reported as unknown.
    if (agentNames.length > 0 && !agentNames.includes(name)) {
      problems.push(
        `\`agents.${key}\` names '${name}', which has no agent-definitions/${name}.md.` +
          (also === undefined ? "" : ` Write \`${also}\` to start nobody.`),
      );
    }
  }

  // ── what the machinery does with a newer release ──────────────────────────
  //
  // `update.on_new_release` decides whether a notice is all that happens. The reader
  // treats a value it does not recognise as the default, which by itself is silent:
  // a project that wrote `on_new_release: pr_agent` would get the notice-only
  // behaviour it did not ask for and no sentence anywhere saying why.
  const update = isRecord(config.update) ? config.update : {};
  const mode = update.on_new_release;
  if (mode !== undefined && !isNewReleaseMode(mode)) {
    problems.push(
      `\`update.on_new_release\` is '${String(mode)}', which is not a mode. ` +
        `Set ${NEW_RELEASE_MODES.map((name) => `\`${name}\``).join(", ")} (the first is the default).`,
    );
  }
  // The scope is the same silence in its own place: the reader takes a value it does
  // not recognise as `all`, so a project that meant `marked` would be told about every
  // release and never learn that its own setting was not read.
  const scope = update.detection_scope;
  if (scope !== undefined && !isNewReleaseScope(scope)) {
    problems.push(
      `\`update.detection_scope\` is '${String(scope)}', which is not a scope. ` +
        `Set ${NEW_RELEASE_SCOPES.map((name) => `\`${name}\``).join(" or ")} (the first is the default).`,
    );
  }
  // And here the same silence lands on the side that asks a person: the reader answers
  // a value it does not recognise with `manual`, so a project that meant `auto` and
  // wrote something else would have every delivery merge stop for a person and no
  // sentence anywhere saying why.
  const policy = merge.policy;
  if (policy !== undefined && !isMergePolicy(policy)) {
    problems.push(
      `\`merge.policy\` is '${String(policy)}', which is not a policy. ` +
        `Set ${MERGE_POLICIES.map((name) => `\`${name}\``).join(" or ")} (the first is the default).`,
    );
  }
  // And the same silence, on the switch that decides whether anything starts runs on its
  // own: the reader answers a value it does not recognise with `on`, so a project that
  // wrote `patrol.mode: disabled` meaning to stop the patrol would keep it running and
  // never learn that its own setting was not read.
  const patrol = isRecord(config.patrol) ? config.patrol : {};
  const patrolMode = patrol.mode;
  if (patrolMode !== undefined && !isPatrolMode(patrolMode)) {
    problems.push(
      `\`patrol.mode\` is '${String(patrolMode)}', which is not a mode. ` +
        `Set ${PATROL_MODES.map((name) => `\`${name}\``).join(" or ")} (the first is the default).`,
    );
  }
  // The one conditional requirement in this file, and the reason both names are in
  // the sentence: either key is the edit that fixes it. `pr-agent` is the repository
  // asking for an agent to take a collision, and there is nothing to fall back to --
  // the run that would start it is the one place nobody is watching.
  const conflictAgent = typeof agents.on_update_conflict === "string" ? agents.on_update_conflict.trim() : "";
  if (mode === "pr-agent" && conflictAgent === "") {
    problems.push(
      "`update.on_new_release` is `pr-agent`, so `agents.on_update_conflict` must name the agent " +
        "to start on an update pull request that stops on a conflict.",
    );
  }
  // Checked whether or not the mode is on, because the name is read the moment
  // somebody turns the mode on -- and a name that resolves to no definition is the
  // same failure however long it sat unused.
  if (conflictAgent !== "" && agentNames.length > 0 && !agentNames.includes(conflictAgent)) {
    problems.push(
      `\`agents.on_update_conflict\` names '${conflictAgent}', which has no agent-definitions/${conflictAgent}.md.`,
    );
  }

  // ── the two workflows a dispatch names ────────────────────────────────────
  //
  // A name that is not a file fails at `gh workflow run`, which is the moment
  // there is no longer anywhere to report it: the CI dispatch fails inside
  // `validate-pull-request.ts` and the pull request loses its required check with
  // no agent scheduled after it.
  if (workflowFiles.length > 0) {
    const present = new Set(workflowFiles);
    // The other arm of `checks` and `deploy`, not a section of its own: a project
    // either hands Atomaton its commands or hands it a workflow.
    for (const [section, fallback] of [
      ["checks", DEFAULT_CI_WORKFLOW],
      ["deploy", DEFAULT_CD_WORKFLOW],
    ] as const) {
      const named = isRecord(config[section]) ? (config[section] as Record<string, unknown>).your_workflow : undefined;
      const configured = typeof named === "string" ? named.trim() : "";
      const effective = configured || fallback;
      if (!present.has(effective)) {
        problems.push(
          `\`${section}.your_workflow\` resolves to '${effective}', which is not a file in .github/workflows/. ` +
            (configured ? "Check the name." : "The shipped default is missing from this repository."),
        );
      }
    }
  }

  // ── labels ───────────────────────────────────────────────────────────────
  //
  // A label configured as "" is applied as "" and matched as "", so a filter on it
  // finds nothing and the count that gates a parent's dispatch never reaches zero.
  // They live under `chain`, with the rest of the vocabulary one run leaves for
  // the next to read.
  const chain = isRecord(config.chain) ? config.chain : {};
  if (isRecord(chain.labels)) {
    for (const [key, value] of Object.entries(chain.labels)) {
      if (typeof value !== "string" || value.trim() === "") {
        problems.push(`\`chain.labels.${key}\` must be a non-empty label name.`);
      }
    }
  }

  return problems;
}
