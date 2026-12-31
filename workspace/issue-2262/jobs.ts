for (const f of ["atomaton-check","atomaton-runner","atomaton-validate-pr","atomaton-deploy"]) {
  const y = Bun.YAML.parse(await Bun.file(`dist/.github/workflows/${f}.yml`).text()) as any;
  for (const [id, j] of Object.entries<any>(y.jobs)) {
    const bad = (j.steps ?? []).filter((s: any) => s.uses?.startsWith("actions/checkout") && s.with?.["persist-credentials"] !== false).map((s: any) => s.name);
    console.log(f, id, j["cache-mode"] ?? "-", bad.join(" | "));
  }
}
