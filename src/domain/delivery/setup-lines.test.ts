import { describe, expect, test } from "bun:test";
import { setupLinesToMove } from "./setup-lines.ts";

describe("setup_commands lines that need sudo or the runner's files", () => {
  test.each([
    "sudo apt-get install -y ffmpeg",
    "apt-get update && apt-get install -y ffmpeg",
    "npm install -g pnpm",
    "npm i --global typescript",
    "pip install edge-tts",
    "python3 -m pip install edge-tts",
    "cargo install cargo-nextest",
    'echo "FOO=1" >> "$GITHUB_ENV"',
    'echo "/opt/x/bin" >> $GITHUB_PATH',
    "cp .npmrc ~/.npmrc",
    'mkdir -p "${HOME}/.cache/x"',
  ])("lists %s", (command) => {
    expect(setupLinesToMove([command]).map((line) => line.command)).toEqual([command]);
  });

  test.each([
    "bun install --frozen-lockfile",
    "npm ci",
    "pnpm install --frozen-lockfile",
    ".venv/bin/pip install -r requirements.txt",
    "cargo build",
  ])("leaves %s where it is", (command) => {
    expect(setupLinesToMove([command])).toEqual([]);
  });
});
