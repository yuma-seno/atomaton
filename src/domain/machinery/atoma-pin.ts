/**
 * atoma-pin.ts — the Atoma release this repository is built against.
 *
 * Lives in `domain` because both the workflow generator (`workflows/`) and the
 * runtime validator (`entrypoints/`) read it, and `entrypoints` may not import `workflows`.
 */
/**
 * The Atoma release a run installs unless the dispatch says otherwise.
 *
 * ## Raising this pin is never a version bump on its own
 *
 * Almost every capability this repository depends on arrives as a NEW release
 * rather than as a change here, so a raise is usually one half of a change whose
 * other half is in this tree -- and the two have to move together, because the
 * halves fail differently: a binary that is too old refuses the invocation, while a
 * tree that expects a binary which is too old fails later and more quietly.
 *
 * So the list below is the checklist, keyed by what the pin is coupled TO. A raise
 * crosses the entries it crosses, and the rest are what to check when something
 * starts behaving unlike itself. Which release carried which entry is deliberately
 * not recorded: it is in that repository's history, the tags were renumbered when
 * it was recreated, and a number here would be one no reader can look up.
 *
 * ## What a raise is coupled to
 *
 * **The flags the runner passes.** The runner passes `--max-runtime-secs`,
 * `--stop-file`, `--loop-retries`, `--tools-file`, `--skills-dir`, `--template`,
 * `--agent-def`, `--in-session` and `--out-session`; a binary that does not know one
 * refuses the invocation before the agent starts. This is the entry that makes a
 * raise mandatory rather than optional, and it is why the runner's arguments are
 * worth reading before raising: adding a flag here without raising the pin is a
 * workflow that fails every run.
 *
 * **`tools.servers` in `config.yaml`, which the tools file is generated from.** Three
 * separate couplings: the pin strips the credentials it knows about from a tool
 * server's environment unless that server names them, and expands `${NAME}` in an
 * `env:` value and in an `args:` entry against the run's credentials and environment.
 * An older binary takes those as literal text -- so a `${GH_TOKEN}` reaches a server
 * as those nine characters, overriding what it was inheriting. Raising without the
 * declarations strips a token nothing asks for; shipping the declarations without
 * raising passes a literal.
 *
 * **The `request_timeout_secs` in those declarations.** This one is different: the
 * older binary does not reject the key, it ignores it and caps every call at 60
 * seconds instead. `shell` offers the agent `timeout_seconds` up to 3600 — every
 * value above 60 is a promise the client will not keep — and `search`'s first call
 * loads a reranker measured at 63.9s, so under a binary without this the first search
 * of every run fails. Nothing says so; the declaration is simply not in effect.
 *
 * **The names `tool_allowlist` and `tool_denylist` are written in.** A list lives
 * inside one server's entry, so it is written in the names that server itself uses —
 * `read`, `grep` — and the prefix `atoma` assembles afterwards is not part of what a
 * reader there could know. An older binary compares the list against the prefixed
 * name instead, so `read` matches `files_readonly__read` and every pattern matches
 * nothing. This is the raise that cannot be deferred by a run being quiet: a
 * non-empty `tool_allowlist` that matches nothing refuses EVERY tool on that server,
 * so `files_readonly`, whose whole purpose is reading, refuses all 64 of its calls.
 * The pin and `defaults.yaml` therefore move together, and the older of the two is
 * the one that breaks a run.
 *
 * **`server_calls` on `atoma_runs`.** Which tools each server was asked for, per run.
 * A session cannot answer it: `unprefixed` is what makes a tool arrive under its own
 * bare name, and it is also what strips the server off the call. So the metrics report
 * read the server out of the name — `read_text_file` split on `__` — which stopped
 * working the moment the servers were unprefixed. Under an older binary the field is
 * absent, and the report says it could not check rather than naming every server as
 * unused.
 *
 * **`agent-definitions/*.md`.** The provider names in them are this repository's, and
 * a dialect's name is a row in the core's provider table. A name the installed binary
 * does not have resolves to nothing.
 *
 * **The repository's SECRETS, by name.** Each provider reads its own credential with
 * no fallback: two credentials present for one provider is an error naming both rather
 * than a guess. A repository holding a key under a name the new binary no longer
 * reads gets a failed run, so the secret has to be renamed before or with the raise.
 *
 * **The spelling of `load_skill`'s argument.** It is `skill_name` and there is no
 * other. An older binary accepts the aliases too, so a model calling it `name`
 * succeeds there and the session records `name` -- which is not the spelling
 * `write-metrics-report.ts` reads. Until the pin moves, the skill tally counts calls
 * it cannot attribute.
 *
 * **`max_output_chars`, the per-server cap on a tool result.** It is what covers
 * third-party servers, and it is why `files-guard`'s denylist can be as short as it
 * is: an unbounded server was the reason an entry was there.
 *
 * **A report a tool makes about itself.** A server's problem -- over
 * `notifications/message`, or on stderr -- is attached to its next tool result so the
 * agent sees it. An older binary discards it. `prompt-template.md` and the skills tell
 * an agent to act on that report, so pinning back leaves them describing something the
 * agent will never be shown.
 *
 * **The `cached=` counts.** An older binary prints none, and every reader downstream --
 * the step summary, the result comment, the metrics report -- then reports it as
 * unknown, forever. A run here is almost all prompt, so this is most of what separates
 * the token counts from the bill.
 *
 * **A session with an unanswered tool call is repaired before it is written.** Saving
 * a session on failure is only safe because of that repair: a session carrying an
 * unanswered call is refused by every provider, so an older binary turns lost work
 * into an issue nothing can run on.
 *
 * **`extra_body.tools` is merged with the runtime tool definitions rather than
 * replacing them.** Every definition here carries extra server tools and uses the
 * adapter that had its own merge, so under an older binary each request sent those and
 * no MCP schema at all -- the model then infers argument shapes from the names in the
 * system prompt.
 *
 * **A retry now waits as long as the provider asks.** Up to a two-minute cap, taken
 * from the provider's own `Retry-After` rather than from this repository's fixed
 * 1s-then-4s backoff, which is what the older binary always waited. The wait is
 * spent out of `--max-runtime-secs` -- the runner floors that at 300 seconds -- so
 * a rate-limited run now pauses and carries on instead of failing five seconds in
 * with "The upstream provider is temporarily unavailable".
 *
 * **`ATOMA_LLM_ERROR`, the machine-readable reason an inference failed.** It carries
 * `label=`, `code=` and `type=` beside the prose, in the same `key=value` shape as
 * `ATOMA_TOKEN_USAGE` and `ATOMA_CONFIG_FINDING`. Nothing here reads it yet, and an
 * older binary writes no such line -- so a reader added before the raise would find
 * nothing to read. It is in the log for whoever is looking at a failed run.
 *
 * **MCP's Streamable HTTP transport.** Nothing here uses it yet, but `probe-http-transport.ts`
 * measures the binary, and a repository whose probes and whose runs are on different
 * builds is one where a green probe means less than it looks.
 *
 * **`finish_reason` on a session's assistant messages, and a contentless completion
 * counted as an empty response.** Written by the core from v0.4.1 (yuma-seno/atoma#7):
 * every assistant message a run adds now carries the provider's reason for it, and an
 * empty-text `length` completion re-asks the turn instead of ending it `completed`
 * in silence. Nothing in this tree reads the field yet -- #205's defence covers the
 * silent shape on older runners, and the metrics report's `CompletionTally` reads the
 * silence off the text either way -- so the older binary degrades nothing here. A
 * reader added before the raise would find no field to read.
 *
 * **Session compaction, and the smaller tool-output cap.** Written by the core from
 * v0.4.3 (yuma-seno/atoma#12): an agent definition may declare `context_limit`, and a
 * run whose prompt crosses it compacts in place -- the tools file's `before_compaction`
 * hooks (the embedder's one chance to archive the session), one summarizing inference,
 * and the session replaced by summary-plus-recent-turns at the same path. The
 * tool-output cap came down with it, 50,000 -> 8,000 characters, which is the ONE cap:
 * nothing in this tree caps a tool result anymore. An older binary ignores
 * `context_limit` and runs with the larger cap -- the shape this tree's own session
 * shrink used to cover, and why this raise rides with the removal of that shrink.
 *
 * **A turn that stops on its own introduction is asked to make the call.** Written by
 * the core from v0.4.7 (yuma-seno/atoma#21): a final message that ends on a colon is
 * re-asked, bounded, to make the tool call it announced or write the report instead --
 * the shape that had engineer runs ending on "Now the tests:" and completing with the
 * work uncommitted. An older binary takes such a message as the run's final answer;
 * the prompt teaches the same shape, so the degrade is the prompt's weight alone.
 *
 * **The hooks actually reach the loop.** Written by the core from v0.4.4
 * (yuma-seno/atoma#14): v0.4.3's compaction gathered the `before_compaction` scripts
 * inside the block that builds the MCP registry and an empty vec shadowed them below,
 * so the hooks -- this tree's archive among them -- silently never ran. The compaction
 * itself was unaffected. The first real compaction, observed on #149's chain, is what
 * showed it: 190 messages replaced, no hook line in the log, no archive on the data
 * branch. Every compaction this tree has recorded was against a hookless binary; the
 * archive guarantee the raise above describes holds only from v0.4.4.
 *
 * **Compaction keeps the recent turns, and the context stop has a name.** Written by
 * the core from v0.4.5 (yuma-seno/atoma#17): the recent-turns budget divided by
 * `CHARS_PER_TOKEN` instead of multiplying it, so it kept a forty-eighth of the
 * window; a session that crossed its `context_limit` then fit only its newest batch,
 * and the compaction was thrown away after the summary had been paid for. v0.4.5
 * keeps a third of the window and accepts a one-batch keep. A session it cannot
 * compact ends as `context_limit` rather than `failed` -- a soft stop the runner reads
 * back, so the thread says the window filled instead of filing it with providers that
 * hung up.
 *
 * **A compaction keeps the system prompt, and its summary is counted.** Written by
 * the core from v0.4.8 (yuma-seno/atoma#23): a compaction replaced every message,
 * system prompt included, so the rest of the run continued without its report
 * contract and dispatch rules, and the summarizing inference's usage was dropped from
 * every report. The replacement now keeps the system prompt, the summary request
 * carries only the part being replaced -- a prefix of the conversation, so the
 * provider's cache can match it -- and the summary is counted in `usage`. It writes
 * `ATOMA_INFERENCE_USAGE` with an extra `kind=compaction` field and does not move
 * `last_prompt_tokens`, which stays the budget's measurement of the conversation.
 *
 * **A skill is a directory holding `SKILL.md`.** Written by the core from v0.5.0
 * (yuma-seno/atoma#16): the loader takes a directory holding `SKILL.md` as the skill,
 * requires its `name` to equal that directory's own name, stops descending there, and
 * ignores a loose `.md` that is not a `SKILL.md`. The shipped skills, and this
 * repository's own two, are in that layout; an older binary reads a loose file and a
 * directory both, so the move was safe to land before this raise, and this is the pin
 * that makes the loader which requires the layout the one every run runs.
 *
 * **`loop_abort`, the verdict a stopped run carries.** Written by the core from
 * v0.6.0 (yuma-seno/atoma#41): the rule the guard applied, the tool, its arguments, how
 * many times it repeated and whether the answer was cut by the output cap, on the last
 * `atoma_runs` entry.
 *
 * The verdict is what is read, and the ending word beside it is not. The core records a
 * tool-loop abort as `ended_because: "failed"` -- its `soft_stop_ending` maps only
 * `Repetition`, a different guard that watches the model's own output -- so anything
 * keyed to the word `loop` finds nothing on a run that actually looped (#610). Three
 * readers are built on the verdict: `decide-reask.ts` gives that run the same one
 * second turn the other premature endings get, `inject-loop-continuation.ts` writes the
 * note that names what repeated, and `post-result-comment.ts` puts the same facts in the
 * comment so nobody has to open the log. Without the field all three fall back to what
 * they did before -- no second turn, and a comment quoting only the log -- so a run
 * under an older binary loses the recovery rather than failing, which is why this raise
 * can land on its own.
 *
 * **`loop_recoveries`, the note a looping run got in-run.** Written by the core from
 * v0.7.0 (yuma-seno/atoma#45): under `--loop-retries`, the guard hands the run one
 * recovery note on the verdict's own terms instead of stopping, and never resets the
 * tracker, so the same call once more stops the run for real and the machinery's
 * second turn (above) takes it from there. Recorded in the envelope and the
 * `atoma_runs` record next to `loop_abort`; a run under v0.6.0 simply never recovers
 * in-run and surfaces at the second turn as before, so nothing here breaks by it --
 * this is the raise that turns the two-layer recovery on.
 *
 * **`claude-code`, the provider that runs Claude Code over ACP.** Written by
 * the core from v0.9.0 and unified onto ACP in v0.11.0: `atoma` spawns
 * `claude-agent-acp` (overridable via `ATOMA_CLAUDE_ACP_BIN`, with
 * `ATOMA_CLAUDE_BIN` setting `CLAUDE_CODE_EXECUTABLE`) and routes all tool
 * servers, hooks, `load_skill`, and limits through Atoma's HTTP MCP bridge.
 * `CLAUDE_CODE_OAUTH_TOKEN`, which `RUN_CREDENTIALS` routes to the run and to
 * its delegates, is the subscription credential it reads; an
 * `ANTHROPIC_API_KEY` authenticates the `anthropic` provider instead.
 *
 * **`antigravity`, the provider that runs Google Antigravity (`agy acp --stdio`)
 * over ACP.** Written by the core from v0.10.0 and unified onto ACP in v0.11.0:
 * `atoma` runs `agy acp --stdio` (`ATOMA_ANTIGRAVITY_BIN`, `ATOMA_ANTIGRAVITY_EFFORT`),
 * with full tool/hook/`load_skill` parity via Atoma's HTTP MCP bridge.
 * `ANTIGRAVITY_OAUTH_TOKEN_FILE` -- the *contents* of the OAuth token file an
 * interactive `agy login` writes, not its path -- and optional
 * `ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE` travel via `RUN_CREDENTIALS`.
 * `GEMINI_API_KEY` and ADC are stripped from the CLI's environment.
 *
 * **`codex`, the provider that runs OpenAI Codex (`codex-acp`) over ACP.**
 * Unified onto ACP in v0.11.0: `atoma` spawns `codex-acp` (`ATOMA_CODEX_ACP_BIN`,
 * alongside `ATOMA_CODEX_BIN` setting `CODEX_PATH`) with built-in tools disabled
 * and full hook/`load_skill` parity via Atoma's HTTP MCP bridge. Its credential
 * is `CODEX_API_KEY` (`OPENAI_API_KEY` is stripped).
 *
 * **A compaction that worked can be followed by another, and a changed tool starts a
 * new claude-code session.** Written by the core from v0.12.8 (yuma-seno/atoma#327,
 * #328): an older binary ends a run as `context_limit` when the first turn after a
 * compaction crosses the budget again, even though the prompt had come down in
 * between, and it resumes a claude-code session that still shows the model the tool
 * definitions it was created with.
 *
 * **`antigravity` and `codex` see atoma's tools instead of their own.** Written by
 * the core from v0.12.9 for antigravity (yuma-seno/atoma#343) and v0.12.10 for
 * codex (#345): an older binary leaves the CLI's own file, shell and sub-agent
 * tools in front of the model, outside atoma's tool management.
 *
 * **A failed `antigravity` turn is a failure, and a Codex session ignores the
 * repository's `.codex/config.toml`.** Written by the core from v0.12.11
 * (yuma-seno/atoma#351, #350): an older binary ends a run as completed, with the
 * "⚠ agent executor error:" text as its answer, and lets the MCP servers in that
 * file start outside atoma's bridge.
 *
 * **A tool `pattern` that Go's regexp (RE2) cannot read is dropped from the
 * definition.** Written by the core from v0.12.12 (yuma-seno/atoma#353, #349):
 * under an older binary one such pattern, a lookahead for instance, stops an
 * `antigravity` run at zero tokens. Only what the model is told changes; the
 * server still checks the argument on each call.
 *
 * **An `antigravity` turn that reports its quota used up, or ends on a failure line
 * of a shape atoma does not know, is a failure.** Written by the core from v0.12.13
 * (yuma-seno/atoma#364, #362) and v0.12.14 (#369, #368): an older binary ends such
 * a run as completed, with the CLI's message as its answer.
 *
 * **A compaction carries the skills the run loaded, and gives the summary the
 * executor's thinking.** Written by the core from v0.12.15 (yuma-seno/atoma#371):
 * an older binary drops a loaded skill with the older turns, so the run loads it
 * again, and summarises an ACP executor's turns without the thinking behind them.
 * In the compacted session the summary is now followed by synthetic
 * `load_skill` exchanges, and an ACP executor's assistant messages may carry a
 * `thought` field, which atoma never sends to a provider.
 *
 * **An `antigravity` compaction summary is a summary of the work.** Written by the
 * core from v0.12.16 (yuma-seno/atoma#373): an older binary sends the summary request
 * last, after the system prompt, and `agy` cuts a prompt after its first 191,584 bytes,
 * so on a long session the request never arrives and the summary is the model carrying
 * on with the work instead. The request now comes first, without the system prompt,
 * and is held to 160,000 bytes by shortening the older tool results first.
 *
 * **A failed inference records what kind it was.** Written by the core from v0.12.17
 * (yuma-seno/atoma#377): the last `atoma_runs` entry of a run that failed in inference
 * carries `inference_failure`, whose `kind` is `transient`, `quota`, `auth`, `request` or
 * `provider`. `read-run-ending.ts` publishes it, and only `transient` is left for the
 * patrol to resume. An older binary writes no such field, so under one no failed run is
 * resumed and every failure goes to a person.
 *
 * **An ACP compaction asks the running session for its summary and counts the
 * provider's share outside the messages.** Written by the core from v0.12.18
 * (yuma-seno/atoma#398): an older binary sends the summary to a separate session
 * with no prefix cache hit and omits the CLI's own instructions and tools from the
 * kept-turns share, so compactions pay cold-cache input and re-trigger after a few
 * turns. Each ACP turn also logs `ATOMA_INFERENCE_USAGE` with `kind=acp_turn` and
 * `session_turn`.
 *
 * **`codex` accepts `CODEX_AUTH_JSON` for ChatGPT subscription login.** Written by the
 * core from v0.12.19 (yuma-seno/atoma#396): `codex` authenticates with either
 * `CODEX_API_KEY` or `CODEX_AUTH_JSON` (the contents of `~/.codex/auth.json`), rejects
 * setting both as ambiguous, and strips both from every tool server's environment. An
 * older binary does not recognise `CODEX_AUTH_JSON`, so a run holding only that secret
 * fails credential detection.
 */
export const ATOMA_DEFAULT_VERSION = "v0.12.19";
