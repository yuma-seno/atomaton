/** The fonts an agent run installs, and the writing systems it has to be able to draw. */

export interface FontFile {
  readonly name: string;
  readonly url: string;
  readonly sha256: string;
}

export interface WritingSystem {
  /** How the agent is told about it. */
  readonly name: string;
  /** The language `fc-list :lang=` is asked about. */
  readonly lang: string;
}

export const AGENT_FONTS: readonly FontFile[] = [];

export const WRITING_SYSTEMS: readonly WritingSystem[] = [];

/** The Actions cache key of the downloaded files. */
export function agentFontsKey(_fonts: readonly FontFile[]): string {
  return "";
}
