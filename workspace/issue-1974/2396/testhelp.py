p='src/entrypoints/machinery/patrol-turns.test.ts'
t=open(p).read()
t=t.replace('  makeConfigDir,\n  removeTemp,\n','  makeConfigDir,\n  nodeThreadRule,\n  removeTemp,\n',1)
helper='''/**
 * `ghRules` with the one-query read of each node (`NodeThread`) answering what its REST
 * comments list answers, so a fixture states a thread once. A refused list refuses it too.
 */
function withNodeThreads(ghRules: FakeGhRule[]): FakeGhRule[] {
  const threads: FakeGhRule[] = [];
  const listing = ghRules.find((rule) => rule.match[1] === "issues?state=open")?.stdout;
  const listed = JSON.parse(listing ?? "[]") as { number: number; pull_request?: unknown }[];
  const head = /"headRefOid":"([^"]+)"/.exec(ghRules.map((rule) => rule.stdout ?? "").join(""))?.[1] ?? "abc1234";
  for (const rule of ghRules) {
    const number = /^issues\\/(\\d+)\\/comments$/.exec(rule.match[1] ?? "")?.[1];
    if (number === undefined || rule.match.includes("POST")) continue;
    const n = Number(number);
    if (rule.code !== undefined && rule.code !== 0) {
      threads.push({ match: ["graphql", "NodeThread", `number=${n}`], code: rule.code, stderr: rule.stderr });
      continue;
    }
    const state = ghRules.find((candidate) => candidate.match[1] === `issues/${n}`)?.stdout;
    threads.push(
      nodeThreadRule(n, JSON.parse(rule.stdout || "[]") as Parameters<typeof nodeThreadRule>[1], {
        closed: (JSON.parse(state ?? "{}") as { state?: string }).state === "closed",
        ...(listed.some((node) => node.number === n && node.pull_request !== undefined)
          ? { pullRequest: { head, base: "main" } }
          : {}),
      }),
    );
  }
  return [...threads, ...ghRules];
}

function run('''
t=t.replace('function run(',helper,1)
t=t.replace('{ cwd: configDir, rules: ghRules });','{ cwd: configDir, rules: withNodeThreads(ghRules) });',1)
t=t.replace('PASS, { cwd: configDir, rules, env });','PASS, { cwd: configDir, rules: withNodeThreads(rules), env });')
open(p,'w').write(t)
