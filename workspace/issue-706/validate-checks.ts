import { resolveChecks } from "/home/runner/work/atomaton/atomaton/src/domain/delivery/check-jobs.ts";

const raw = await Bun.file(".github/atomaton/config.yaml").text();
const cfg = Bun.YAML.parse(raw);
console.log("== resolveChecks ==");
console.log(JSON.stringify(resolveChecks(cfg.checks), null, 2));
console.log("== whole-file YAML parse keys ==");
console.log(Object.keys(cfg).join(", "));
