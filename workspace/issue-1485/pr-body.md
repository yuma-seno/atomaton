## What

Adds `docs/how-to/` with the 16 pages in the #1486 sitemap. Old pages are untouched and not linked. Each page opens with the shortest procedure, then only the reasons and traps. Config keys and defaults are taken from `docs/reference/config.md`; credentials link to `setup/providers.md`.

## Sitemap check (16, not 17)

The #1486 sitemap table has **16** `how-to/` rows (the issue says 17). All 16 exist; none is missing and none was added. The "17" in the issue title is a miscount.

## Evidence per fact

| Fact (page) | Basis |
| --- | --- |
| Provider values, credentials, ACP providers refuse `extra_body`/`extra_headers` (change-model-or-provider) | `docs/reference/agent-definition.md`, `docs/setup/providers.md` (checked in #1488/#1487); definition-first order in `src/workflows/actions/provider-credential-check.ts:1-10` |
| No shipped definition sets `extra_body` (change-model-or-provider) | `grep extra_body src/content/agent-definitions` returns nothing |
| `ATOMA_PROVIDER` vs definition `provider:` precedence | **Conflict, not resolved.** `provider-credential-check.ts:7-9` and `agent-definition.md` say definition first; `setup/providers.md` says the variable wins. The core (`atoma`) owns it and is not in this repo. The page avoids the question: remove `provider:` from definitions when using the variable. |
| OpenRouter `order`, no `allow_fallbacks:false` / `require_parameters:true` (change-model-or-provider) | Old page `docs/agents/tasks/prefer-particular-upstream-providers.md` only. **未確認** against code (router behaviour) |
| Definition fields, `knows_about` not a permission, `mcp_servers` = whole reach (add-an-agent) | `docs/reference/agent-definition.md`; `src/content/agent-definitions/*.md` |
| Skill name/description rules (write-a-skill) | `tests/contract/skill-catalog.test.ts` (name = directory, 1–64 chars, description ≤ 1024, unique); loader itself is in `atoma` (`src/workflows/actions/atoma-cli.ts:190-196`). Bare tool names: same test file |
| Update leaves `skills/` alone (write-a-skill) | `docs/setup/update.md:15` |
| Shipped `vision` values (let-agents-see-images) | `grep ^vision src/content/agent-definitions/*.md`: engineer, reviewer, designer true; atomaton, architect, auditor false |
| `read` returns an image for a vision agent (let-agents-see-images) | `src/entrypoints/tools/mcp/files.ts:353-357` |
| Model must accept images; `/responses` failure mode | Old page only. **未確認** |
| Audit procedure, `security-finding:` titles, one sub-issue per area, auditor servers (run-a-security-audit) | `src/content/agent-definitions/atomaton.md:109-135`, `auditor.md`; skill `src/content/skills/security/on-demand-audit/SKILL.md` |
| `!stop` / `!resume` / `recover` syntax, who may issue, deletion of command comment (stop-resume-restart) | `docs/reference/commands-and-labels.md`; `.github/atomaton-runtime/scripts/parse-comment-command.ts:345-349` |
| ~30 s stop polling | `docs/reference/commands-and-labels.md` only. **未確認** in code |
| Closing an issue posts a stop request that reaches descendants | `docs/reference/commands-and-labels.md`; `src/adapters/github/work-tree.ts`. Whether closing also *closes* descendants: **未確認**, not stated |
| Scheduled issue example, five edits, dispatch of `atomaton-runner.yml` with `agent`/`type`/`number` (schedule-recurring-work) | `examples/workflows/scheduled-issue.yml`; inputs in `.github/workflows/atomaton-runner.yml:60-85` |
| `merge.*` keys, `!` exclusions, gate conditions (control-who-merges) | `docs/reference/config.md#merge` |
| `checks`/`deploy` example, three lists, `ATOMATON_DEPLOY_TARGET`, `ATOMATON_PR_TREE`, `on_demand` dispatch (set-up-ci-and-deploy, check-against-a-real-service) | `docs/reference/pipeline-entries.md`, `src/content/config.yaml`, `.github/workflows/atomaton-deploy.yml:166,217` and `atomaton-check.yml:217` |
| `your_workflow` names, `pr_head` input and fallback (keep-your-own-workflows) | `.github/atomaton-runtime/scripts/dispatch-ci.ts:1357-1380`, `.github/workflows/atomaton-check.yml:16-20`, `aggregate-sub-issues.ts:915-972` |
| Migration order, ruleset `bypass_actors: []`, `allowed_merge_methods: ["merge"]`, `atomaton-check` context (migrate-existing-ci) | `.github/atomaton/rulesets/main.json:11,18,30`. Two-rulesets-combine and the deletion-trap reasoning are from the old page, **未確認** in code |
| Tag deployments dispatched for tags a run created (release-on-tag) | `.github/workflows/atomaton-deploy.yml:493-524`, `scripts/dispatch-new-tags.ts` |
| Deployment checks out the tag; version read from the tree (release-on-tag) | `atomaton-deploy.yml:142` (`ref: matrix.ref`). That `GITHUB_REF_NAME` is the default branch: **未確認** (old page) |
| `setup_commands` / `max_reloads` semantics (install-dependencies) | `docs/reference/config.md#environment`; `.github/atomaton/agent-definitions/engineer.md:32` |
| Tool-server entry, `tools.secrets`/`env` routing, 60 s default timeout, timeout in tool schema does not raise it (add-a-tool-server) | `docs/reference/config.md#tools`; 60 s default and `ATOMA_MCP_TIMEOUT` come from the core, **未確認** here |
| 8,000-character result budget (add-a-tool-server) | `src/shared/tool-output.ts:57` |
| Delegate folders, `tools.yaml`/`agent.md` must agree, subset rule, `request_timeout_secs: 660` (change-delegates) | `.github/atomaton/delegates/`, `delegates.yaml`, `src/entrypoints/tools/mcp/delegate.ts:225-247`, `defaults.yaml:294,335`; delegates left alone by update: `docs/setup/update.md:15` |

## Not included

`agents.on_update_conflict` and `update.on_new_release: pr-agent` appear nowhere.

## Verification

- Every relative link in `docs/how-to/` resolves. I dropped the planned link to `concepts/pull-requests.md` because `tests/contract/doc-links.test.ts` fails on a link to a page that does not exist yet.
- `bun test` before `bun run synth`: 143 failures, all from the missing `dist/` directory (`ENOENT ... dist/.github/workflows`) plus three my pages caused (a dead link, the words "this repository", a `tests/contract/` mention) and four orphaned pages. I fixed those; `bun test tests/contract/doc-links.test.ts tests/contract/adopter-terms.test.ts` then gave 200 pass, 0 fail.
- Full `bun test` after `bun run synth`: 3901 pass and 1 fail when I stopped reading the log (the run had not printed its summary yet; it was still going). The one failure is `the preflight checklist > the checklist copies nothing from the tree`: `docs/setup.md` repeats a code block that `docs/setup/install.md` now owns. That is the setup child's change (#1487), not a file in this PR. I did not get a final summary line, so CI on this PR is the authoritative result.
