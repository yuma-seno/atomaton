import { configProblems } from "/home/runner/work/atomaton/atomaton/src/domain/delivery/deliverable-integrity.ts";
import { DEFAULT_CD_WORKFLOW, DEFAULT_CI_WORKFLOW } from "/home/runner/work/atomaton/atomaton/src/domain/delivery/shipped-workflows.ts";
const SOUND = {
  base_branch: "",
  environment: { setup_commands: [] },
  checks: { jobs: [] },
  deploy: { on_merge: [], on_tag: [], on_demand: [] },
  merge: { policy: "auto" },
  chain: { labels: { in_progress: "atomaton/in-progress" } },
  agents: { on_config_finding: "engineer", on_agent_issue: "atomaton" },
  tools: { secrets: [] },
};
console.log(JSON.stringify(configProblems({
  config: SOUND,
  agentNames: ["engineer", "atomaton", "reviewer", "stop"],
  workflowFiles: [DEFAULT_CI_WORKFLOW, DEFAULT_CD_WORKFLOW, "atomaton-runner.yml"],
})));
