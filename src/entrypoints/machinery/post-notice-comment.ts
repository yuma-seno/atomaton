#!/usr/bin/env bun
/**
 * post-notice-comment.ts — post a workflow step's one-line notice on an issue or a pull
 * request, tagged so that the next run does not read it.
 *
 * Env: NUMBER, NOTICE, GITHUB_REPOSITORY
 */
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);

if (import.meta.main) {
  const { GITHUB_REPOSITORY: repo, NUMBER: number, NOTICE: notice } = process.env;
  if (!repo || !number || !notice) throw new Error("GITHUB_REPOSITORY, NUMBER and NOTICE are required");
  if (!commentOn(repo, number, `${LLM_CONTEXT_TAG.write("exclude")}\n${notice}`)) process.exit(1);
}
