#!/usr/bin/env bun
/**
 * github-public.ts — reading OTHER repositories' issues and pull requests.
 *
 * ## Why this is a server of its own rather than three tools on `github`
 *
 * The `github` server's subject is the repository this run is working on, and that is
 * built into it: `REPO` is resolved once at startup and every tool reaches it
 * implicitly, several of them mutate it, and its schemas take a number without a
 * repository because there is only ever one. A tool there that took a slug would sit
 * beside twenty that do not, and the one thing an agent must never be wrong about —
 * which repository a call writes to — would become a property of the argument rather
 * than of the server.
 *
 * So this is a separate program with two tools, no repository of its own, and no
 * write path: `restGet` in `lib/github-public/read.ts` is the only thing here that
 * starts a process, and it runs `gh api <path>` with no flags at all.
 *
 * ## The credential
 *
 * `GH_TOKEN`, which the runner already holds for the github server — an Actions
 * installation token. It is passed in by this server's `env:` block in
 * `tools/defaults.yaml`, which is how a tool server receives a credential, and it
 * reaches nothing else: `hardenCredentialHolder` below is what makes this process
 * unreadable to its peers before a tool is registered.
 *
 * ## Where the two tools live
 *
 * This file is the server and nothing else: the hardening, the two tool definitions,
 * and the entry. What each tool does is under `lib/github-public/` — one module per
 * tool, `search-issues.ts` and `read-thread.ts`, with what they share in `read.ts`.
 * `lib/` is excluded from the bundle walk (`src/build-dist.ts`), so a module there is
 * inlined into this server rather than shipped as a second script nobody runs.
 */
import { buildMcpTools, defineMcpTool, serveMcpServer } from "../../../adapters/mcp/mcp-tool.ts";
import { hardenCredentialHolder } from "../lib/harden.ts";
import {
  SEARCH_PUBLIC_ISSUES_DESCRIPTION,
  SEARCH_PUBLIC_ISSUES_SCHEMA,
  searchPublicIssues,
} from "./lib/github-public/search-issues.ts";
import {
  READ_PUBLIC_THREAD_DESCRIPTION,
  READ_PUBLIC_THREAD_SCHEMA,
  readPublicThread,
} from "./lib/github-public/read-thread.ts";
import { log } from "./lib/github-public/read.ts";

// On the trusted OS user: this process holds a credential, and the shell and every
// third-party server run as a different one, so neither can read its environment.
// Within this class it still makes itself unreadable to its peers and drops
// writable directories from its PATH. See `../lib/harden.ts`.
hardenCredentialHolder(log);

const { tools, dispatch } = buildMcpTools([
  defineMcpTool({
    name: "search_public_issues",
    description: SEARCH_PUBLIC_ISSUES_DESCRIPTION,
    schema: SEARCH_PUBLIC_ISSUES_SCHEMA,
    handler: searchPublicIssues,
  }),
  defineMcpTool({
    name: "read_public_thread",
    description: READ_PUBLIC_THREAD_DESCRIPTION,
    schema: READ_PUBLIC_THREAD_SCHEMA,
    handler: readPublicThread,
  }),
]);

async function main(): Promise<void> {
  await serveMcpServer({ name: "atomaton-github-public-mcp", version: "1.0.0", tools, dispatch, log });
}
if (import.meta.main) void main();
