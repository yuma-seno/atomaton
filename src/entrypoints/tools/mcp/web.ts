#!/usr/bin/env bun
/**
 * web.ts — fetches a URL for the agent.
 *
 * Three things it does that a bare `curl` through the shell does not:
 *
 * Converts to Markdown by default. Raw HTML is mostly markup, and every byte of
 * a tool result is resent on each later inference of the run, so a page fetched
 * as HTML is paid for many times over. `raw: true` is there for the cases where
 * the markup is the point.
 *
 * Returns a picture as a picture. The core carries image blocks from a tool
 * result now, so a URL that resolves to an image reaches a vision-capable model
 * as something it can look at rather than as base64 in the prose. An SVG is the
 * exception: its body is text, so it comes back as the document it is.
 *
 * Bounds the response. A page with no limit can spend an entire context window
 * in one call. What does not fit is not dropped: it is saved in the workspace and
 * the result names the file, so a listing's tail is one `read` away rather than
 * gone — up to the size one workspace file may hold, past which only the front is
 * kept and the result says how much was dropped — see `lib/fetch-body.ts`.
 */
import { buildMcpTools, defineMcpTool, serveMcpServer, z, type McpToolResult } from "../../../adapters/mcp/mcp-tool.ts";
import { htmlToMarkdown } from "../../../shared/html-to-markdown.ts";
import { MAX_IMAGE_BYTES, sniffMimeType } from "../../../adapters/github/issue-images.ts";
import { TOOL_OUTPUT_BUDGET } from "../../../shared/tool-output.ts";
import { hardenCredentialHolder } from "../lib/harden.ts";
import { fetchBodyNote, saveFetchBody } from "./lib/fetch-body.ts";

/** Longest text returned from one fetch. */
// One budget for every tool, from `shared/tool-output.ts`. This was 60,000 here, 50,000
// in two github tools and 1,000,000 bytes in the shell -- four numbers in three
// units, none of them related to the context window they all spend from.
const MAX_TEXT_CHARS = TOOL_OUTPUT_BUDGET;

/** Largest image inlined, as base64 characters. */

const REQUEST_TIMEOUT_MS = 30_000;

/**
 * Schemes this server will fetch.
 *
 * `z.string().url()` accepts anything `new URL()` accepts, which is every scheme
 * — `file:`, `data:`, `blob:`. The description said "http(s)" and nothing
 * enforced it, so `fetch` was a general local-file read: Bun's `fetch`
 * handles `file:` URLs, and this server declares `env: {}` precisely so that it
 * holds no credentials.
 *
 * That made it the cheapest way to reach a credential — the process environment of a
 * server that does hold one, or any file holding one — without going anywhere near the `shell` server or the routing rules that watch it.
 *
 * Checked here rather than in the handler so the constraint is in the JSON Schema
 * the model reads, and so a rejected call names the reason.
 */
const FETCHABLE_SCHEMES = new Set(["http:", "https:"]);

const FETCH_SCHEMA = z.object({
  url: z
    .string()
    .url()
    .refine(
      (value) => {
        try {
          return FETCHABLE_SCHEMES.has(new URL(value).protocol);
        } catch {
          return false;
        }
      },
      { message: "must be an http:// or https:// URL; this tool fetches the web, not the local filesystem" },
    )
    .describe("Absolute http:// or https:// URL (file:// etc. refused)."),
  raw: z
    .boolean()
    .optional()
    .default(false)
    .describe("Skip HTML-to-Markdown conversion."),
  method: z.enum(["GET", "POST"]).optional().default("GET").describe("HTTP method (use POST only when required)."),
  body: z.string().optional().describe("Form-encoded POST body."),
});

function log(message: string): void {
  console.error(`[atomaton-web] ${message}`);
}

// On the trusted OS user: this process holds a credential, and the shell and every
// third-party server run as a different one, so neither can read its environment.
// Within this class it still makes itself unreadable to its peers and drops
// writable directories from its PATH. See `../lib/harden.ts` for what that closes,
// what it costs, and what it deliberately leaves open.
hardenCredentialHolder(log);

/**
 * A browser-shaped User-Agent.
 *
 * Not deception: many sites serve an error or an empty shell to a client that
 * announces itself as a script, and an agent reading an error page instead of
 * the article learns nothing and retries.
 */
const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/**
 * One thing a drawing tool puts before an SVG's root element: an XML declaration,
 * a comment, or a doctype.
 */
const SVG_PREAMBLE = /^\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>)/i;

/** How far into a body its root element is looked for. An SVG's preamble is a few lines. */
const ROOT_SEARCH_CHARS = 2_048;

/**
 * Whether the body's first element is `<svg>`.
 *
 * The preamble is stripped one item at a time rather than by one pattern repeating
 * over the items with a trailing `\s*`. There each repetition may absorb the same
 * leading whitespace, so the match costs the square of that run: 8,000 leading spaces
 * before a body that is not an SVG measured 208ms, and every other fetch would pay it.
 */
function rootIsSvg(body: string): boolean {
  let rest = body.slice(0, ROOT_SEARCH_CHARS);
  for (;;) {
    const next = rest.replace(SVG_PREAMBLE, "");
    if (next === rest) return /^\s*<svg[\s>:]/i.test(rest);
    rest = next;
  }
}

/**
 * Whether a body announced as an image is an SVG document.
 *
 * SVG is the one `image/*` whose body is text, and the one format `sniffMimeType`
 * cannot name — it knows the four rasters a provider accepts as an image. So it is
 * read as text rather than refused. Either signal is enough: the declaration,
 * because what a server meant to send is worth trying to read, and the body,
 * because a drawing served under the wrong `image/*` label is still an SVG.
 */
function isSvg(declared: string, body: string): boolean {
  return declared.includes("svg") || rootIsSvg(body);
}

async function fetchUrl(a: z.infer<typeof FETCH_SCHEMA>): Promise<McpToolResult> {
  const started = Date.now();
  log(`fetch ${a.method} ${a.url}${a.raw ? " (raw)" : ""}`);

  let response: Response;
  try {
    response = await fetch(a.url, {
      method: a.method,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/json,image/*;q=0.8,*/*;q=0.5",
        ...(a.method === "POST" ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      },
      ...(a.body !== undefined ? { body: a.body } : {}),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    // Thrown, not returned. A returned string is `isError: false` -- an
    // ordinary result whose body happens to be one English sentence -- so a
    // model summarising several fetched pages had no structural signal that
    // one of them was never read. Every other server in this tree throws and
    // lets the request handler mark the result as an error; this one did not.
    throw new Error(`Could not reach ${a.url}: ${(error as Error).message}`);
  }

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText} from ${a.url}; nothing was read.`);
  }

  const declared = (response.headers.get("content-type") ?? "").toLowerCase();

  /** The body as text: Markdown when it is HTML, and a workspace file when it is over budget. */
  function asText(body: string): McpToolResult {
    // An SVG can open with a doctype, which is enough for the HTML test below to claim it.
    // Converting it there is how the drawing disappears: `htmlToMarkdown` drops `svg` and
    // strips the doctype with the rest of the tags, leaving a caller an empty document.
    const isHtml = !isSvg(declared, body) && (declared.includes("html") || /^\s*<(!doctype|html)\b/i.test(body));
    const text = a.raw || !isHtml ? body : htmlToMarkdown(body);
    const over = text.length > MAX_TEXT_CHARS;

    log(
      `fetch: ${response.status}, ${body.length}B in -> ${text.length} chars out` +
        `${over ? " (over budget)" : ""}, ${Date.now() - started}ms`,
    );

    if (!over) return { text };

    // Over the budget the head is returned and the text goes to a file the caller can read, as much
    // of it as one workspace file holds. The file is the response's own characters, so what it holds
    // is byte-for-byte what arrived. The head is cut at the budget and the note names the character
    // after it exactly — a line and a column when the cut falls inside a line — so the `read` it
    // names resumes at the next character, with nothing dropped between them and nothing repeated.
    // What the file could not hold is named there too, rather than counted as saved.
    const saved = saveFetchBody({ url: a.url, method: a.method, body: a.body }, text, MAX_TEXT_CHARS);
    log(
      `fetch: saved ${saved.saved} of ${saved.chars} chars to ${saved.saved_to}, ${saved.lines} lines` +
        `${saved.dropped > 0 ? `, dropped ${saved.dropped} past the file ceiling` : ""}`,
    );

    return { text: text.slice(0, saved.shown) + fetchBodyNote(saved) };
  }

  // An image comes back as an image. The declared type is checked against the
  // bytes rather than trusted: a URL with no extension says nothing, and a
  // mismatch between what is announced and what is sent is what providers that
  // validate reject.
  if (declared.startsWith("image/")) {
    const bytes = new Uint8Array(await response.arrayBuffer());
    const mimeType = sniffMimeType(bytes);
    if (mimeType) {
      const data = Buffer.from(bytes).toString("base64");
      if (data.length > MAX_IMAGE_BYTES) throw new Error(`The image at ${a.url} is too large to include.`);
      log(`fetch: image ${mimeType}, ${bytes.length}B, ${Date.now() - started}ms`);
      return {
        text: `Image from ${a.url} (${mimeType}).`,
        images: [{ type: "image", data, mimeType }],
      };
    }
    // Not showable as an image does not mean unreadable — an SVG is text. Refusing it here
    // took the text path down with it, since that path is below this branch. Anything else
    // that arrives as an image and sends bytes that are not one is still refused.
    const body = new TextDecoder().decode(bytes);
    if (!isSvg(declared, body)) {
      throw new Error(`The response from ${a.url} is not an image format that can be shown.`);
    }
    return asText(body);
  }

  return asText(await response.text());
}

const { tools, dispatch } = buildMcpTools([
  defineMcpTool({
    name: "fetch",
    description:
      "Fetch a URL. HTML converts to Markdown unless `raw: true`. Images return as images (SVGs as text). " +
      "Supports form-encoded POST. Responses past the output budget are saved to the workspace with path " +
      "and byte/line counts (past the workspace file limit, only the front is kept); use `read` on that " +
      "file instead of re-fetching. Unreachable hosts and non-2xx return errors. Always inspect 200 " +
      "responses—login walls, consent pages, and bot checks return 200.",
    schema: FETCH_SCHEMA,
    handler: fetchUrl,
  }),
]);

async function main(): Promise<void> {
  await serveMcpServer({ name: "atomaton-web-mcp", version: "1.0.0", tools, dispatch, log });
}
if (import.meta.main) void main();
