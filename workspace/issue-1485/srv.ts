const parse = (s:string)=>Bun.YAML.parse(s);
import { readFileSync } from "fs";
const d: any = parse(readFileSync(".github/atomaton-runtime/defaults.yaml","utf8"));
for (const [n,s] of Object.entries<any>(d.tools.servers)) {
  console.log(`## ${n} | unprefixed=${s.unprefixed} timeout=${s.request_timeout_secs} cmd=${s.command} ${(s.args??[]).join(" ").slice(0,140)}`);
  console.log("  desc:", s.description);
  console.log("  env:", Object.keys(s.env??{}).join(","));
}
console.log(JSON.stringify(d.tools.watch));
console.log(Object.keys(d));
