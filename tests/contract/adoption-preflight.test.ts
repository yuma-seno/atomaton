/**
 * adoption-preflight.test.ts — the adoption path, held to the configuration it is a
 * guide for.
 *
 * This is where being wrong costs the most. The README's four steps and `docs/setup/`
 * are what someone reads before a first run, and they once named a credential the
 * shipped configuration does not use (`OPENAI_API_KEY`, while every agent definition
 * read another provider). Since atoma v0.1.13 one provider reads one credential with
 * **no fallback**, so every adopter following that checklist got a failed first run,
 * on the run that is supposed to prove the adoption worked.
 *
 * ## Where the truth lives
 *
 * The provider table in `docs/setup/providers.md` is the mapping, and this test reads
 * it rather than restating it, so there is no further copy to drift. The chain is:
 * an agent definition names a provider, the table says which credential that provider
 * reads, the README must name that credential.
 *
 * The core is authoritative above all of this: the table mirrors `PROVIDERS` in
 * atoma's `infra/llm/mod.rs`, and a provider name atoma does not know is what
 * `atoma validate` rejects. This test covers the half that lives here.
 *
 * The README carries the whole adoption path as a short checklist and `docs/setup/`
 * carries the reasons and checks for each step, so the steps exist twice on purpose.
 * The second block keeps them from drifting. Whether the links resolve is
 * `doc-links.test.ts`'s question, not this one's.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const AGENT_DIR = "src/content/agent-definitions";
const PROVIDERS_PAGE = "docs/setup/providers.md";

/** `provider:` from an agent definition's frontmatter. */
function providerOf(file: string): string | undefined {
  const lines = readFileSync(join(AGENT_DIR, file), "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = /^provider:\s*(\S+)\s*$/.exec(line);
    if (match?.[1]) return match[1];
    if (line === "---" && lines.indexOf(line) > 0) break; // end of frontmatter
  }
  return undefined;
}

/**
 * The provider -> credential mapping, read out of the providers page's table.
 *
 * Rows look like: `| \`openrouter-responses\` | Responses | \`OPENROUTER_API_KEY\` | ... |`
 */
function credentialByProvider(): Map<string, string> {
  const docs = readFileSync(PROVIDERS_PAGE, "utf8");
  const map = new Map<string, string>();
  for (const line of docs.split(/\r?\n/)) {
    const match = /^\|\s*`([a-z][a-z0-9-]*)`\s*\|[^|]*\|\s*`([A-Z][A-Z0-9_]*)`[^|]*\|/.exec(line);
    if (match?.[1] && match[2]) map.set(match[1], match[2]);
  }
  return map;
}

/** The README, which is what a first run depends on being right. */
function preflightSection(): string {
  const readme = readFileSync("README.md", "utf8").replace(/\r\n/g, "\n");
  expect(readme.length, "README.md is empty or missing").toBeGreaterThan(500);
  return readme;
}

const agentFiles = readdirSync(AGENT_DIR).filter((file) => file.endsWith(".md"));

describe("the preflight checklist", () => {
  test("the provider table was found and is not empty", () => {
    // Both readers below are regexes over prose. If either quietly matches
    // nothing, every assertion after it passes without checking anything.
    expect(credentialByProvider().size).toBeGreaterThan(4);
    expect(agentFiles.length).toBeGreaterThan(0);
  });

  test("every shipped agent's provider appears in the providers page's table", () => {
    const table = credentialByProvider();
    for (const file of agentFiles) {
      const provider = providerOf(file);
      expect(provider, `${file} declares no provider`).toBeDefined();
      expect(
        table.has(provider!),
        `${file} uses provider '${provider}', which docs/setup/providers.md does not list. ` +
          `Listed: ${[...table.keys()].sort().join(", ")}`,
      ).toBe(true);
    }
  });

  test("the README names the credential the shipped configuration needs", () => {
    const table = credentialByProvider();
    const preflight = preflightSection();
    for (const file of agentFiles) {
      const credential = table.get(providerOf(file)!);
      expect(
        preflight.includes(credential!),
        `${file} runs on ${providerOf(file)}, which authenticates with ${credential} — ` +
          `and the README does not name it. A first run cannot start.`,
      ).toBe(true);
    }
  });
});

describe("the README's adoption path agrees with docs/setup/", () => {
  const readme = readFileSync("README.md", "utf8").replace(/\r\n/g, "\n");
  const page = (name: string) => readFileSync(`docs/setup/${name}.md`, "utf8").replace(/\r\n/g, "\n");
  const fencedBlocks = (text: string) => [...text.matchAll(/^```[^\n]*\n([\s\S]*?)^```/gm)].map((m) => (m[1] ?? "").trim());
  const workflowsIn = (text: string) => [...new Set(text.match(/atomaton-pr-[a-z]+\.yml/g) ?? [])].sort();

  test("each row of the README's provider table matches the provider reference", () => {
    const table = credentialByProvider();
    const rows = [...readme.matchAll(/^\|\s*`([a-z][a-z0-9-]*)`[^|]*\|\s*`([A-Z][A-Z0-9_]*)`\s*\|/gm)];
    expect(rows.length, "README.md has no provider table").toBeGreaterThanOrEqual(4);
    const providers = page("providers");
    for (const [, provider, secret] of rows) {
      expect(table.get(provider!), `README.md says ${provider} reads ${secret}`).toBe(secret);
      expect(providers.includes(secret!), `docs/setup/providers.md does not name ${secret}`).toBe(true);
    }
    // Codex is where the subscription login looks usable and is not.
    const codex = readme.split("\n").find((line) => line.startsWith("| `codex`")) ?? "";
    expect(codex).toContain("CODEX_API_KEY");
    expect(codex).toContain("codex login");
  });

  test("the README and the setup pages name the same pull_request_target workflows", () => {
    const named = workflowsIn(readme);
    expect(named).toEqual(workflowsIn(page("github-settings")));
    expect(named.length).toBe(2);
    for (const file of named) {
      expect(existsSync(`src/workflows/${file.replace(/\.yml$/, ".wac.ts")}`), `${file} is not a shipped workflow`).toBe(true);
    }
  });

  test("the README lists the same GitHub settings as the setup page", () => {
    const headings = [...page("github-settings").matchAll(/^## \d+\. /gm)].length;
    const steps = [...(readme.split("### 2. Change the GitHub settings")[1] ?? "").split("### 3.")[0]!.matchAll(/^\d+\. /gm)].length;
    expect(steps).toBe(headings);
  });

  test("the README's install commands are the install page's", () => {
    const install = fencedBlocks(page("install"))[0];
    expect(install).toContain("atomaton-delivery.zip");
    expect(fencedBlocks(readme)).toContain(install!);
  });

  test("every step links to the setup page that explains it", () => {
    for (const name of ["install", "github-settings", "providers", "first-run"]) {
      expect(readme.includes(`docs/setup/${name}.md`), `README.md does not link to docs/setup/${name}.md`).toBe(true);
    }
  });
});
