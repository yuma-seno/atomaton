# #835 design survey (2026-12-02 run)

## The current shape
- One fact: GitHub delivers no event for a GITHUB_TOKEN-triggered action, so every
  chain start is a `workflow_dispatch` stand-in (src/adapters/actions/dispatch-targets.ts:1-48).
- The single argv builder is `dispatchWorkflow` in src/adapters/github/gh.ts:384-398
  (argv ["workflow","run",wf,...]); gh family: gh:58, ghAs:77, ghRead:109, ghJson:158,
  ghBytes:144, ghPaginated:348, ghGraphql:197, ghGraphqlRead:216 — all funnel through
  one run()/spawn inside gh.ts.
- Actual stand-in modules that call dispatchWorkflow: adapters/actions/dispatch.ts:806
  (dispatchRunner), adapters/actions/dispatch-targets.ts x6, entrypoints/machinery/
  validate-pull-request.ts:716 (CI dispatch inside validation; says "sixth stand-in" at :703 —
  header table at dispatch-targets.ts:11-26 does NOT name it: stale).
- runnerWorkflow() = env ATOMATON_DISPATCH_WORKFLOW || "atomaton-runner.yml" (dispatch.ts:42-43),
  set nowhere in the repo.
- Scan test: tests/contract/dispatch-sites.test.ts — lexical: /"workflow"\s*,\s*"run"/ over src,
  regex over parsed YAML step bodies in dist/.github/workflows, and header-table crosscheck.
- Escapes the lexical scan admits: REST spell gh("api","-X","POST","repos/.../actions/
  workflows/<wf>/dispatches"), dynamic argv (verb from a variable / assembled array),
  untraceable argv into the gate. All funnel through gh.ts's single spawn at runtime.

## Design derived (for the engineer leaf)
1. domain/delivery/shipped-workflows.ts = vocabulary home: opaque DispatchableWorkflow
   brand + one constructor + typed shipped constants (runner/validate-pr/update moved in);
   PR_ENTRY stays string (never dispatched). getWorkflowName returns the type (config.ts:345).
   Env seam (dispatch.ts:42) and validate-pull-request --workflow CLI argv typed at the seam.
   Constructor-import pin set (scan-enforced): shipped-workflows.ts, config.ts,
   dispatch.ts, validate-pull-request.ts.
2. Runtime refusal at gh.ts's single spawn helper: refuse ["workflow","run"] adjacent argv
   and api argv carrying actions/workflows/<x>/dispatches, except the internal gate path.
   Thrown, loud, names the stand-in plane. Covers dynamic assembly + REST at runtime.
3. Scan (tests/contract/dispatch-sites.test.ts) rebuilt on the TS Compiler API (devDep 5.9.3):
   rule A gate callers pinned to the three stand-in modules; rule B verb-is-a-literal argv
   trace (forms: literals, templates' static parts, const arrays, push()-grown arrays
   (ending-comment.ts:125-128), one-hop in-file helpers (graphqlArgs), conditional spreads),
   refuse dispatch pair + /dispatches static paths + untraceable verb positions;
   rule C bash via YAML-parse level words incl. simple VAR resolution, dist + .github/workflows;
   rule D header crosscheck extended to module set; negative fixtures prove the scanner.

## Rejected alternatives (reasons outlive the decision)
- Scan-only, no interface change: the issue's complaint is precisely test-enforced association.
- Enum union instead of brand: user-configured ci/cd names are legitimate; inline object
  literals are not closed. Brand pinned at declaration boundaries is the #834/#837 language.
- Deleting the env / --workflow seams: scope creep toward #832's shape; typed instead.
