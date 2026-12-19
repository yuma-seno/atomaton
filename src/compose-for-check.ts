#!/usr/bin/env bun
/**
 * compose-for-check.ts — write a tree's agent definitions the way atoma is given them, for
 * `.github/atomaton/scripts/check-live-tools.sh`.
 *
 * The definitions on disk name no provider and no model: `models.yaml` chooses those, and a
 * run composes the two before atoma sees either (`compose-agent-def.ts`). atoma refuses to
 * parse a definition without a model, so a check that hands it the file on disk fails every
 * definition with "Failed to parse YAML frontmatter" before it has asked a server anything.
 * That is what stopped v0.45.7 from publishing: the shipped check composed, and this
 * repository's own release-time copy still read the raw file.
 *
 * The composition itself is `writeDefinitionsForChecking`, the same function the shipped
 * `check-live-tools.ts` calls, so the two checks cannot drift apart on it again. This file
 * is only the shell's way in, and it lives beside `verify-release-archive.ts` because it is
 * this repository's release tooling and ships nowhere.
 *
 * Usage:
 *   bun src/compose-for-check.ts --atomaton-dir <tree>/.github/atomaton --out <dir>
 *
 * Exit 1, with the problems named, when `models.yaml` and the definitions disagree or a
 * file the composition reads is missing.
 */
import { parseArgs } from "node:util";
import { writeDefinitionsForChecking } from "./adapters/runner/models.ts";
import { ModelsConfigError } from "./domain/machinery/models-config.ts";

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { "atomaton-dir": { type: "string" }, "runtime-dir": { type: "string" }, out: { type: "string" } },
  });
  const atomatonDir = values["atomaton-dir"];
  const runtimeDir = values["runtime-dir"];
  const out = values.out;
  if (atomatonDir === undefined || runtimeDir === undefined || out === undefined) {
    console.error("usage: compose-for-check.ts --atomaton-dir <dir> --runtime-dir <dir> --out <dir>");
    process.exit(1);
  }
  try {
    const names = writeDefinitionsForChecking(atomatonDir, runtimeDir, out);
    if (names.length === 0) {
      console.error(`::error::${atomatonDir} holds no agent definitions, so nothing would be checked.`);
      process.exit(1);
    }
    console.log(`compose-for-check: ${names.length} definition(s) composed with their first row -> ${out}`);
  } catch (error) {
    if (error instanceof ModelsConfigError || (error as NodeJS.ErrnoException).code === "ENOENT") {
      console.error(`::error::the definitions could not be composed from models.yaml: ${(error as Error).message}`);
      process.exit(1);
    }
    throw error;
  }
}

if (import.meta.main) main();
