/**
 * setup-lines.ts — which `environment.setup_commands` lines will not work without sudo.
 *
 * `setup_commands` run as a user with no sudo and no way to write `$GITHUB_ENV`,
 * `$GITHUB_PATH` or `$HOME`, so a line that needs one of those belongs in
 * `environment.system_commands`. This reads the text only: a script the line calls is not
 * opened, and a line that merely reads `$HOME` is listed too, which is why the result is
 * offered to a person rather than acted on.
 */

/** A command that probably has to move, and what in it says so. */
export interface SetupLineToMove {
  readonly command: string;
  readonly reason: string;
}

const SIGNS: readonly (readonly [RegExp, string])[] = [
  [/\bsudo\b/, "sudo を使う"],
  [/\b(apt|apt-get|apk|dnf|yum|snap)\b[^\n;&|]*\s(install|add|update|upgrade)\b/, "システムパッケージを入れる"],
  [
    /\b(npm|pnpm|bun)\b[^\n;&|]*\s(-g|--global)\b|\byarn\s+global\b|(?<![\w/.-])(pip3?|python3?\s+-m\s+pip)\s+install\b|\b(gem|cargo|go)\s+install\b|\bcorepack\s+enable\b/,
    "グローバルに入れる",
  ],
  [/\$\{?GITHUB_(ENV|PATH)\b/, "$GITHUB_ENV か $GITHUB_PATH に書く"],
  [/\$\{?HOME\b|(^|[\s=:'"])~\//, "$HOME を使う"],
];

export function setupLinesToMove(commands: readonly unknown[]): SetupLineToMove[] {
  return commands.flatMap((command) => {
    if (typeof command !== "string") return [];
    const reasons = SIGNS.filter(([sign]) => sign.test(command)).map(([, reason]) => reason);
    return reasons.length > 0 ? [{ command, reason: reasons.join("、") }] : [];
  });
}
