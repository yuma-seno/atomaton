#!/usr/bin/env bun
/**
 * install-fonts.ts — place the verified fonts and tell the run what it cannot draw.
 *
 * Usage: install-fonts.ts --from DIR --session PATH
 *
 * What the run is told comes from `fc-list`, not from what this script installed: a
 * font the runner already had draws the text just as well, and an install that failed
 * halfway is caught the same way as a download that did.
 */
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { AGENT_FONTS, WRITING_SYSTEMS, type FontFile, type WritingSystem } from "../../domain/machinery/agent-fonts.ts";
import { verifiedFonts } from "./lib/font-files.ts";
import { defineScript } from "./lib/script-ref.ts";
import { appendSessionMessage } from "./lib/session-append.ts";

export interface InstallFontsArgs {
  from: string;
  session: string;
}

export const ref = defineScript<InstallFontsArgs>(import.meta.url);

const FONT_DIR = "/usr/local/share/fonts/atomaton";

/** `-n`: a runner whose sudo asks for a password fails here rather than waiting for one. */
function asRoot(...command: string[]): void {
  const result = spawnSync("sudo", ["-n", ...command], { stdio: "inherit" });
  if (result.status !== 0) console.log(`::warning::install-fonts: \`${command.join(" ")}\` failed`);
}

function place(fonts: readonly FontFile[], from: string): void {
  const files = verifiedFonts(fonts, from).map((font) => join(from, font.name));
  console.log(`install-fonts: ${files.length} of ${fonts.length} files verified`);
  if (files.length === 0) return;
  asRoot("install", "-d", "-m", "0755", FONT_DIR);
  asRoot("install", "-m", "0644", ...files, FONT_DIR);
  asRoot("fc-cache", "-f", FONT_DIR);
}

/** A runner without `fc-list` cannot confirm any of them, so all are reported. */
function undrawable(): WritingSystem[] {
  return WRITING_SYSTEMS.filter(({ lang }) => {
    const found = spawnSync("fc-list", [`:lang=${lang}`, "family"], { encoding: "utf8" });
    return found.status !== 0 || found.stdout.trim() === "";
  });
}

/**
 * The session outlives the run, so the notice stays in front of later runs that have
 * the fonts and are told nothing. It says itself how long it holds.
 */
function missingFontsNotice(systems: readonly WritingSystem[]): string {
  return (
    `This runner has no usable font for: ${systems.map((system) => system.name).join(", ")}. ` +
    "Text in these writing systems can render as empty boxes. Do not deliver an image that " +
    "contains any of them; say in your report that the font was missing. This notice covers " +
    "only the run that begins with it: a later run that still lacks a font is told again."
  );
}

export function installFonts(fonts: readonly FontFile[], from: string, session: string): void {
  place(fonts, from);
  const missing = undrawable();
  if (missing.length === 0) return;
  appendSessionMessage("install-fonts", session, () => ({
    content: missingFontsNotice(missing),
    done: `told the run it cannot draw ${missing.map((system) => system.lang).join(", ")}`,
  }));
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { from: { type: "string" }, session: { type: "string" } },
  });
  if (!values.from || !values.session) {
    console.error("usage: install-fonts.ts --from DIR --session PATH");
    process.exit(2);
  }
  installFonts(AGENT_FONTS, values.from, values.session);
}

if (import.meta.main) main();
