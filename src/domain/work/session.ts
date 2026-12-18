/**
 * session.ts — shared `Session`/`SessionMessage` shape for the
 * `session.json` files this repo reads and mutates at several points
 * (persisted on the orphan `atomaton-data` branch, restored/saved via
 * `restore-agent-session.ts`/`save-agent-session.ts`, and read/mutated
 * in-place by `reconcile-github-session.ts`, `record-run-metadata.ts`,
 * `manage-dispatch-loop.ts`, and `inject-uncommitted-notice.ts`). The one canonical
 * definition, replacing 5
 * independently-hand-rolled (near-identical, slightly-narrowed-per-use)
 * local interfaces.
 *
 * This is a TS-side reasonable SUBSET of the real shape the `atoma` Rust
 * core itself reads/writes (see that sibling repo's `src/domain/session.rs`
 * if the exact wire format ever needs re-verifying against the actual
 * source of truth) -- the `[key: string]: unknown` index signature on both
 * interfaces exists specifically so a script that only cares about a few
 * fields can still round-trip the rest of a real session.json untouched.
 */
/** An image the model can look at, in MCP's content-block shape. */
export interface ImageBlock {
  type: "image";
  data: string;
  mimeType: string;
}

/**
 * What one message holds: text, or blocks when it carries something text cannot.
 *
 * The block form appears when a picture travels with the text, and it is the shape
 * atoma's LLM adapters map to each provider — the same shape a tool result uses when
 * it returns one. `adapters/github/issue-images.ts` is what fetches an issue's pictures into it.
 *
 * Here rather than beside that fetcher because a session's shape is the work domain's
 * to define: `domain/` may not import `adapters/`, and this type is part of what a turn
 * leaves behind.
 */
export type ContentBlock = { type: "text"; text: string } | ImageBlock;

export interface SessionMessageMetadata {
  /** Set by record-run-metadata.ts, read by reconcile-github-session.ts to exclude an agent's own past result comments from its own future shared context. */
  github_comment_id?: string | number;
  agent?: string;
  source?: "github" | string;
  layer?: "github-context" | string;
  event_type?: string;
  id?: string | number;
  author?: string;
  created_at?: string;
  sha?: string;
  deleted?: boolean;
  [key: string]: unknown;
}

export interface SessionMessage {
  role: string;
  /**
   * Text, or content blocks when the message carries something text cannot hold.
   *
   * A plain string in nearly every message. The block form appears when a
   * picture travels with the text — see `adapters/github/issue-images.ts` — and matches the
   * shape atoma's LLM adapters map to each provider.
   */
  content?: string | ContentBlock[];
  atoma_metadata?: SessionMessageMetadata;
  [key: string]: unknown;
}

export interface SessionGithubContext {
  version?: 1;
  snapshot_hash?: string;
  event_count?: number;
  agent?: string;
  type?: string;
  session_number?: string | number;
  auto_dispatch_count?: number;
  /**
   * Events a rebuilt conversation left out to fit its budget (`lib/rebuild-budget.ts`).
   * Kept so a later run on the saved session does not append them as if new.
   */
  omitted_event_keys?: string[];
  /** The note that stands for them in the opening message. */
  omitted_note?: string;
}

export interface SessionMetadata {
  github_context?: SessionGithubContext;
  [key: string]: unknown;
}

export interface Session {
  // Optional, not just realistically-always-present: a session read from disk may be
  // a partial object, so this has to type-check without a `messages` field. Every
  // consumer that iterates messages guards with `session.messages ?? []` rather than
  // assuming it is there.
  messages?: SessionMessage[];
  metadata?: SessionMetadata;
  [key: string]: unknown;
}

/**
 * The saved session as a document, or `undefined` when there is nothing readable.
 *
 * Anything unreadable is "no session" rather than a failure: every caller already has
 * the answer it gives when the run wrote nothing, and a session runs to tens of
 * megabytes on a long thread — retrying a parse of one that is not JSON helps nobody.
 *
 * Here rather than in the script that first needed it, because the shape is this
 * module's: `read-run-ending.ts` and `run-record.ts` both read a session off a file,
 * and a second spelling of "parse, or nothing" is a second answer to what a broken
 * file means.
 */
export function parseSession(raw: string | undefined): Session | undefined {
  if (raw === undefined) return undefined;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return undefined;
  }
}

/**
 * The last assistant message, or `undefined` when the session has none.
 *
 * The walk readers of a session's closing turn make: it is the last turn that says how
 * the run ended, and an earlier call belongs to the work.
 */
export function lastAssistantMessage(session: Session | undefined): SessionMessage | undefined {
  const messages = session?.messages ?? [];
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const message = messages[i];
    if (message?.role === "assistant") return message;
  }
  return undefined;
}

/**
 * Whether the last assistant turn asked for a tool.
 *
 * A completed run normally ends on a text-only turn -- a tool call would have been
 * carried out and the loop would have gone round again -- with one exception: a tool
 * that ends the session itself leaves its call as the last assistant message while
 * the core still records `completed`. Reading that message is how a caller tells a
 * report from a session-ending call.
 *
 * Rendered here rather than in `domain/record/closing-report.ts`, where it was
 * written for the report question: `run-record.ts` needs it too, and `work` may not
 * import `record` — while `record` may import `work`, which is the direction the one
 * definition now runs in.
 */
export function lastTurnCalledTools(session: Session | undefined): boolean {
  const last = lastAssistantMessage(session);
  if (last === undefined) return false;
  const calls = last.tool_calls;
  return Array.isArray(calls) && calls.length > 0;
}

/**
 * The text this turn ends on, or `undefined` when it ends on no report.
 *
 * `from` is the message count before the turn started. Only the last assistant message
 * counts, and only as plain text: one that carries tool calls is a session-ending call,
 * and one with no body is no report -- in neither case does an earlier turn's reply
 * stand in for it, because every reader of the result takes this text as the turn's own.
 *
 * Compaction can leave fewer messages than `from`. It keeps a summary and the recent
 * turns, so the last message is still this turn's and the boundary is ignored. That
 * also lets an earlier turn's reply, kept by compaction, stand last when this turn said
 * nothing; `previous` is the body of the last assistant message before the turn, and
 * after compaction a candidate with the same body is that old reply, not this turn's.
 * Without compaction the index check already proves the candidate is this turn's, so a
 * reply that repeats the previous one is kept.
 */
export function lastTurnText(session: Session | undefined, from: number, previous?: string): string | undefined {
  const messages = session?.messages ?? [];
  const compacted = messages.length < from;
  if (compacted) from = 0;
  const last = lastAssistantMessage(session);
  if (last === undefined || messages.indexOf(last) < from) return undefined;
  const content = last.content;
  const calls = last.tool_calls;
  if (Array.isArray(calls) && calls.length > 0) return undefined;
  if (typeof content !== "string" || content.trim() === "") return undefined;
  return compacted && content === previous ? undefined : content;
}
