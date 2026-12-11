/**
 * The parts of the attachments server more than one of its two tools uses.
 *
 * The server is `tools/mcp/attachments.ts`, and why it exists at all — a shell can reach
 * neither an attachment nor an orphan branch — is explained there. What is here is only
 * what two tools would otherwise each have their own copy of: the log, the limits they
 * answer with, the one writable directory, and the markdown label handling.
 */
import { resolveRepoSlug } from "../../../../../adapters/github/repo-slug.ts";

export function log(message: string): void {
  console.error(`[atomaton-attachments] ${message}`);
}

/**
 * GitHub's documented ceiling for one attachment, which is also what a fetched file is
 * saved up to: bytes past this are not an attachment any more, and the answer says so
 * rather than writing them.
 */
export const UPLOAD_LIMIT_BYTES = 25 * 1024 * 1024;

/**
 * How long this server waits on the network before giving up.
 *
 * Exported because it is only useful in relation to something outside this server:
 * `defaults.yaml` must allow a longer `tools/call` than this, or atoma discards the
 * call first and the server's own answer arrives after nobody is waiting for it.
 * `attachments-fetch.test.ts` reads both and holds them in that order.
 */
export const REQUEST_ABORT_MS = 120_000;

/**
 * The one directory outside the checkout a run may write to.
 *
 * `/tmp/atomaton-workspace` is the part of it that survives into the next run on an
 * issue, and nothing else here survives at all — which is why a fetched attachment is
 * written under this and not beside the code.
 */
export const TMP_ROOT = "/tmp";

/**
 * The characters that would end an alt text or a link label early.
 *
 * Without this, alt text containing `](url)` closes the image and points it somewhere the
 * caller did not choose — the picture renders, and it is a link. gh escapes exactly these.
 */
export function escapeLabel(text: string): string {
  return text.replace(/[\\[\]\n\r]/g, (character) =>
    character === "\n" || character === "\r" ? " " : `\\${character}`,
  );
}

/**
 * Whether `markdown` is one image, pointing at `url`, and nothing else.
 *
 * Parsed back rather than trusted, because escaping and parsing have to agree: an alt
 * text containing a character `escapeLabel` does not neutralise ends the image early,
 * and the picture a comment was meant to show becomes a link to somewhere else. The
 * `publish_draft` contract tests hold a published image's markdown to this.
 */
export function isSingleImage(markdown: string, url: string): boolean {
  if (!markdown.startsWith("![")) return false;
  let index = 2;
  while (index < markdown.length) {
    const character = markdown[index]!;
    if (character === "\\") {
      index += 2;
      continue;
    }
    if (character === "]") break;
    index += 1;
  }
  if (markdown[index] !== "]") return false;
  return markdown.slice(index + 1) === `(${url})`;
}

/** The repository whose blob URLs a published draft is reported against, as `owner/name`. */
export function resolveRepo(): string {
  const slug = resolveRepoSlug();
  if (slug) return slug;
  throw new Error(
    "GITHUB_REPOSITORY is unset and no GitHub remote could be read, so there is no repository to report a published draft against.",
  );
}
