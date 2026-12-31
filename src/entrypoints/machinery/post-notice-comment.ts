#!/usr/bin/env bun
/**
 * post-notice-comment.ts — post a workflow step's one-line notice on an issue or a pull
 * request, tagged so that the next run does not read it.
 *
 * Env: NUMBER, NOTICE, GITHUB_REPOSITORY
 */
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);
