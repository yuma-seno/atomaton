/**
 * `publish_draft` — put documents on an orphan branch and report the branch, the commit
 * and a URL per file, plus the raw URL and markdown a comment renders an image from.
 *
 * The server this tool is served from, and why the shell cannot do the same thing, are in
 * `tools/mcp/attachments.ts`. What decides this tool's answers is here: the commit that is
 * built out of objects (nothing is checked out), the guards holding it away from the
 * default branch and the run's own work branch, and the two URL shapes it reports.
 */
import { BUN_ISOLATION_FLAGS } from "../../../../../domain/machinery/bun-isolation.ts";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, resolve, sep } from "node:path";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { deflateSync } from "node:zlib";
import { z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { getDocsBranch } from "../../../../../adapters/runner/config.ts";
import { gitRun, mustSucceed } from "../../../../../adapters/github/gh.ts";
import { openBorrowingRepo, type PrivateRepo } from "../../../../../adapters/github/git-network.ts";
import {
  checkedOutBranch,
  readOriginBranch,
  readRemoteDefaultBranch,
} from "../../../../../adapters/github/branch-reads.ts";
import { TMP_ROOT, escapeLabel, log, resolveRepo } from "./shared.ts";

/** The environment that puts one `git` command in this call's index rather than the run's. */
function indexEnv(indexPath: string): { env: Record<string, string> } {
  return { env: { GIT_INDEX_FILE: indexPath } };
}

/**
 * The largest draft this server will hand to `git`.
 *
 * Far above the 25MB attachment ceiling, so this bound is about not being handed an
 * accident — a log, an image dump — rather than about that limit.
 */
const MAX_READ_BYTES = 128 * 1024 * 1024;

/** The blob mode every published draft gets: an ordinary, non-executable file. */
const DRAFT_FILE_MODE = "100644";

/**
 * The commit identity for a published draft, as `git -c` pairs.
 *
 * Passed per command rather than read from configuration, because the runner's own
 * `git config user.name` is a shell step that may or may not have run by the time a
 * server is started — and a commit that cannot be created for want of an identity is
 * work silently not published. The value is the one that step writes, so a run that
 * built the commit on the command line and one that did not are the same commit
 * either way.
 */
function commitIdentity(): string[] {
  const agent = (process.env.AGENT ?? "").trim() || "engineer";
  const name = `atomaton-${agent}`;
  return ["-c", `user.name=${name}`, "-c", `user.email=${name}@users.noreply.github.com`];
}

/**
 * A path a caller wants on the branch, resolved against a local original.
 *
 * `path` and `target` are separate because they are different questions: where the
 * draft is on disk (which the run's own tools can reach) and where it goes on the
 * branch (which is a URL a person reads).
 */
const DRAFT_FILE_SCHEMA = z.object({
  path: z
    .string()
    .min(1)
    .describe("A local draft file: a path inside this run's checkout, or an absolute one under /tmp."),
  target: z
    .string()
    .min(1)
    .describe("Where it goes on the branch, such as `designs/12/overview.md`. A relative path; no leading slash and no `..`."),
});

export const PUBLISH_DRAFT_SCHEMA = z.object({
  files: z
    .array(DRAFT_FILE_SCHEMA)
    .min(1)
    .describe("The drafts to publish, each as a local `path` and the `target` it takes on the branch."),
  message: z.string().min(1).describe("Commit message for this publication."),
});

/**
 * A target's path, percent-encoded segment by segment.
 *
 * A target is allowed to contain a space and a `#`, both of which end the path in a
 * URL — an unencoded `#` would make the link open the branch at a fragment that does
 * not exist, and a space is not even a legal URL character. A parenthesis is the third
 * and the least obvious: `encodeURIComponent` leaves both alone, and CommonMark ends a
 * link destination at an unbalanced `)`, so `a).png` closes the image early and renders
 * as broken markdown instead of a picture.
 *
 * `encodeURIComponent` per segment rather than once over the whole path, so the `/`
 * separators survive. Both URLs below are the same encoding over a different host and
 * path prefix, which is why this is one function rather than the same loop twice.
 */
function encodedPath(target: string): string {
  return target
    .split("/")
    .map((segment) => encodeURIComponent(segment).replace(/\(/g, "%28").replace(/\)/g, "%29"))
    .join("/");
}

/**
 * Where a published draft is read as a document: the blob URL a person pastes.
 *
 * Deliberately not the raw URL. A raw URL is for a program to fetch; what goes into
 * an issue comment is a link somebody clicks, and the blob view renders the markdown.
 * Measured on #12's thread against a real file on `main`.
 *
 * An IMAGE is the exception, and `rawUrlFor` says why.
 */
export function blobUrlFor(repo: string, branch: string, target: string): string {
  return `https://github.com/${repo}/blob/${encodeURIComponent(branch)}/${encodedPath(target)}`;
}

/**
 * Where an image is read so a comment renders it: the raw URL, inside `![alt](...)`.
 *
 * Not the blob URL, which a comment shows as a link labelled with the URL. Two things
 * make the raw host the right one and were measured on #489's thread: GitHub proxies it
 * through camo even for a private repository, so the picture appears in a comment; and
 * `raw.githubusercontent.com` is a host `fetch_attachment` does not allow, so the
 * picture is for a reader rather than something a later run can read back.
 *
 * A raw URL is also not stable the way an attachment is — the same path resolves to
 * whatever the branch holds now, so replacing the file changes what an old comment
 * shows, and rewriting the branch breaks the link. That is the price of not asking a
 * person for a credential, which is a decision taken on #489.
 */
export function rawUrlFor(repo: string, branch: string, target: string): string {
  return `https://raw.githubusercontent.com/${repo}/${encodeURIComponent(branch)}/${encodedPath(target)}`;
}

/**
 * The extensions a comment renders in place, so `publish_draft` can offer a raw URL.
 *
 * The image half of GitHub's own attachment list. Video is deliberately absent: a bare
 * raw URL is an image reference, and GitHub promotes a URL into a player only for its
 * own attachment host — so a video published this way would be a link, which
 * `blobUrlFor` already gives. `markdownForVideo` is what a video gets instead.
 */
export const INLINE_IMAGE_EXTENSIONS: readonly string[] = [
  "png",
  "gif",
  "jpg",
  "jpeg",
  "svg",
  "webp",
  "bmp",
  "tif",
  "tiff",
];

/** The extension of a target's last segment, lowercased, or `""` when it has none. */
export function extensionOf(target: string): string {
  const name = target.slice(target.lastIndexOf("/") + 1);
  const dot = name.lastIndexOf(".");
  return dot <= 0 ? "" : name.slice(dot + 1).toLowerCase();
}

/**
 * The extensions a video carries, and the only two this tool does anything for.
 *
 * Both are played by GitHub's own file view, which is what `markdownForVideo` links to.
 */
export const VIDEO_EXTENSIONS: readonly string[] = ["mp4", "webm"];

/**
 * The alt or link label for a target: its file name without the extension, escaped.
 *
 * Shared by the two markdown builders rather than written twice, because it is the half
 * of each that decides whether the markdown parses at all: an alt containing `](` would
 * otherwise close the image early and turn it into a link to wherever it pointed.
 */
function labelFor(target: string): string {
  const name = target.slice(target.lastIndexOf("/") + 1);
  const dot = name.lastIndexOf(".");
  return escapeLabel(dot <= 0 ? name : name.slice(0, dot));
}

/**
 * The two fields an image adds to `publish_draft`'s answer, or nothing for any other file.
 *
 * The caller gets the markdown to paste rather than the pieces, because this is always a
 * whole image and there is nothing for it to be combined with.
 */
export function inlineImageFor(
  repo: string,
  branch: string,
  target: string,
): { raw_url: string; markdown: string } | null {
  if (!INLINE_IMAGE_EXTENSIONS.includes(extensionOf(target))) return null;
  const raw = rawUrlFor(repo, branch, target);
  return { raw_url: raw, markdown: `![${labelFor(target)}](${raw})` };
}

/**
 * Where a video's thumbnail is published, or null for anything that is not a video.
 *
 * Derived from the video's whole name — `videos/12/intro.mp4` becomes
 * `videos/12/intro.mp4.thumb.png` — so the pair sits together on the branch and two
 * encodings of one recording (`intro.mp4`, `intro.webm`) keep a thumbnail each.
 */
export function thumbnailTargetFor(target: string): string | null {
  return VIDEO_EXTENSIONS.includes(extensionOf(target)) ? `${target}.thumb.png` : null;
}

/**
 * The markdown a comment shows a video by: its thumbnail, linking the video behind it.
 *
 * The destination is the BLOB URL, and that is where this differs from an image. An
 * image's raw URL is fetched by GitHub itself and drawn in place; a link is followed by
 * the reader's browser, and `raw.githubusercontent.com` answers a private repository's
 * file with 404 to a browser carrying no session there. The blob view is the page a
 * reader is already signed in to, and it plays an mp4 or a webm.
 */
export function markdownForVideo(repo: string, branch: string, target: string, thumbnail: string): string {
  return `[![${labelFor(target)}](${rawUrlFor(repo, branch, thumbnail)})](${blobUrlFor(repo, branch, target)})`;
}

/**
 * What `git update-index --index-info` is fed, in the `-z` form.
 *
 * Exported because it is the one string whose exact shape decides what lands on the
 * branch: a tab between the object id and the path, a NUL after each record. The `-z`
 * form is what makes a path with a space survive — the newline form would split it.
 */
export function indexInfoFor(entries: { blob: string; target: string }[]): string {
  return entries.map((entry) => `${DRAFT_FILE_MODE} blob ${entry.blob}\t${entry.target}\0`).join("");
}

/** What one published draft resolves to before anything is pushed. */
export interface DraftFile {
  /** Absolute path of the local original, checked for readability. */
  source: string;
  /** Path on the branch, checked for the shape git accepts. */
  target: string;
}

/**
 * Resolve the drafts a caller named, or say which one is unusable.
 *
 * Every refusal below is a hole that would otherwise be found after a push: a path
 * resolved against the wrong directory, a target that git will not accept, and two
 * drafts writing the same path — which would publish one file and report two.
 *
 * A relative `path` is resolved against `process.cwd()`, which is the work tree for
 * the same reason it is in `mcp/files.ts`: atoma starts every server as a child of the
 * run and inherits the directory the run was started in, which the runner starts at
 * the workspace root. A server started anywhere else resolves relative paths there,
 * and the refusal below says which directory that was rather than leaving the caller
 * to guess.
 */
export function resolveDraftFiles(files: { path: string; target: string }[]): DraftFile[] {
  const base = resolve(process.cwd());
  // The work tree and /tmp — the pinned interface: a draft is either a file in the
  // checkout or an absolute path under /tmp, which is where a conversion step puts its
  // output. `/tmp/atomaton-workspace` is the one subdirectory of it that survives a run.
  const roots = [base, TMP_ROOT];
  const seen = new Set<string>();
  const out: DraftFile[] = [];

  for (const file of files) {
    const source = isAbsolute(file.path) ? resolve(file.path) : resolve(base, file.path);
    if (!roots.some((root) => source === root || source.startsWith(root + sep))) {
      throw new Error(
        `'${file.path}' resolves to '${source}', which is outside the places a draft may be read from ` +
          `(${roots.join(", ")}). Pass an absolute path, or one relative to ${base}.`,
      );
    }
    let size: number;
    try {
      const stats = statSync(source);
      if (!stats.isFile()) {
        throw new Error(`'${file.path}' is not a file (${source}); a draft is one file per target.`);
      }
      size = stats.size;
    } catch (error) {
      if (error instanceof Error && error.message.includes("is not a file")) throw error;
      throw new Error(`could not read '${file.path}': no such file at ${source}`);
    }
    if (size > MAX_READ_BYTES) {
      throw new Error(`${source} is ${size} bytes, past the ${MAX_READ_BYTES}-byte ceiling this tool publishes.`);
    }
    const target = normalizeTarget(file.target);
    if (seen.has(target)) {
      throw new Error(`two drafts target '${target}'; one would overwrite the other and the result would report both.`);
    }
    seen.add(target);
    out.push({ source, target });
  }
  return out;
}

/**
 * The target as git will accept it, or the reason it will not.
 *
 * Checked here rather than left to `git update-index`, because git's answer to a bad
 * path is a warning on stderr and exit code 0 in one case (`Ignoring path /etc/x`):
 * the push would then succeed with the file simply absent, and the tool would report
 * a URL for a document that is not on the branch.
 */
function normalizeTarget(target: string): string {
  const trimmed = target.replace(/^\/+/, "");
  if (!trimmed) throw new Error("a draft's target cannot be empty.");
  if (isAbsolute(target) || target.startsWith("/")) {
    throw new Error(`target '${target}' must be relative to the branch, not absolute.`);
  }
  if (trimmed.startsWith("-")) {
    throw new Error(`target '${target}' starts with '-', which the index listing would read as an argument.`);
  }
  if (trimmed.includes("\\")) {
    throw new Error(`target '${target}' contains a backslash; branch paths are separated by '/'.`);
  }
  if (/[\t\n\r\0]/.test(trimmed)) {
    throw new Error(`target '${target}' contains a tab, newline or NUL, which the index listing cannot express.`);
  }
  const parts = trimmed.split("/");
  if (parts.some((part) => part === "" || part === "." || part === "..")) {
    throw new Error(`target '${target}' has an empty, '.' or '..' path segment, which git will not accept.`);
  }
  if (parts.some((part) => part.toLowerCase() === ".git")) {
    throw new Error(`target '${target}' is under .git, which git refuses to write a blob into.`);
  }
  return trimmed;
}

/**
 * Build the tree this call pushes, in an index of its own, on a git directory of the
 * machinery's own: the push holds the token, and nothing here needs the work tree.
 *
 * `GIT_INDEX_FILE` is set for these commands and never on `process.env`: the run's own
 * checkout has an index, and a tool call that left the variable set would silently
 * redirect the next `git` in the same process — a `commit_and_push`, say — at a tree
 * holding nothing but drafts. Each helper below is one step of the same shape: read a
 * tree into the temporary index, change one thing, write it back out.
 */
function gitInIndex(repo: PrivateRepo, indexPath: string, args: string[]): ReturnType<PrivateRepo["git"]> {
  return repo.git(args, indexEnv(indexPath));
}

function gitInIndexStdin(repo: PrivateRepo, indexPath: string, args: string[], input: string): ReturnType<PrivateRepo["git"]> {
  return repo.git(args, { ...indexEnv(indexPath), stdin: input });
}

/** The branch's current tip on the remote, or `undefined` when it does not exist yet. */
function remoteTip(branch: string): string | undefined {
  // `branch-reads.ts`'s read, so "origin has no such branch" and "origin could not be
  // reached" stay different answers: only the first means this publish creates the
  // branch, and the second is refused rather than turned into a root commit.
  const read = readOriginBranch(branch);
  if (!read.known) {
    throw new Error(
      `could not read '${branch}' from origin, so it is unknown whether publishing would create it or append to ` +
        `it: ${read.why}`,
    );
  }
  return read.present ? read.sha : undefined;
}

/** The commit that a leaf tree names, so its contents can be carried onto the new one. */
function commitAt(repo: PrivateRepo, treeish: string): string {
  const resolved = repo.git(["rev-parse", `${treeish}^{commit}`]);
  mustSucceed(resolved, `resolve '${treeish}'`);
  return resolved.stdout.trim();
}

/** A video's thumbnail as one publish produced it, or the reason it has none. */
type VideoThumbnail = { target: string; source: string } | { notice: string };

/** The package the runner installs, with the other shipped servers' own, for a thumbnail. */
const FFMPEG_PACKAGE = "@ffmpeg-installer/ffmpeg";

/** What the installer exports: the absolute path of this platform's binary. */
type FfmpegInstaller = { path?: unknown };

/**
 * The ffmpeg that takes a frame out of a video, from the package the runner installs.
 *
 * Resolved when it is used rather than imported, for the same reason `search` loads its
 * reranker that way: this module is bundled by `src/build-dist.ts`, and a static import of
 * a package this repository does not carry would fail the bundle for every project —
 * taking `fetch_attachment`, which needs no ffmpeg, down with it. The package named is the
 * platform-independent installer rather than a platform package, because that one picks
 * the binary for the architecture the runner has.
 */
function ffmpegBinary(): string {
  let installer: FfmpegInstaller;
  try {
    installer = createRequire(import.meta.url)(FFMPEG_PACKAGE) as FfmpegInstaller;
  } catch (error) {
    // The installer throws a string, not an Error, for a platform it has no build for, and
    // a module-not-found carries a multi-line "Require stack" this answer has no room for.
    const said = (error instanceof Error ? error.message : String(error)).split("\n")[0];
    throw new Error(`${FFMPEG_PACKAGE} could not be loaded, so no frame could be taken out of the video: ${said}`);
  }
  const binary = installer?.path;
  if (typeof binary !== "string" || binary === "") {
    throw new Error(`${FFMPEG_PACKAGE} was loaded but named no binary, so no frame could be taken out of the video`);
  }
  return binary;
}

/** Overridable only so a test can reach the timeout path without waiting for it. */
const FFMPEG_TIMEOUT_MS = Number(process.env.ATOMATON_FFMPEG_TIMEOUT_MS) || 30_000;

/**
 * The argv that runs ffmpeg: the one seam a test replaces it through.
 *
 * `ATOMATON_FAKE_FFMPEG` is the shape `ATOMATON_FAKE_GH` is, for the same reason: the
 * whole path — the frame, the size read out of it, the button drawn, the composite
 * written — has to be exercised by a test, and the binary is a download the runner installs
 * for a run and this repository does not carry for a test. The script is run by the runtime
 * already running, so it cannot be mistaken for configuration naming where a real ffmpeg
 * lives. The installed package is consulted only when the seam is unset, so a machine that
 * has it does not change what a test exercises.
 */
function ffmpegCommand(): string[] {
  const fake = (process.env.ATOMATON_FAKE_FFMPEG ?? "").trim();
  return fake ? [process.execPath, ...BUN_ISOLATION_FLAGS, fake] : [ffmpegBinary()];
}

/**
 * Run ffmpeg once, or say what it could not do.
 *
 * `-nostdin` with an ignored stdin, because this server's stdin is the protocol channel:
 * an ffmpeg that read it would take the next request with it.
 */
function ffmpeg(what: string, args: string[]): void {
  const [command, ...prefix] = ffmpegCommand();
  const result = spawnSync(command!, [...prefix, "-nostdin", "-y", ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    // A stuck ffmpeg would otherwise hold the call until the server's own request
    // timeout, and the "video without a thumbnail" fallback would never get to run.
    timeout: FFMPEG_TIMEOUT_MS,
  });
  if (result.error) {
    const timedOut = (result.error as NodeJS.ErrnoException).code === "ETIMEDOUT";
    throw new Error(
      timedOut
        ? `ffmpeg did not finish within ${FFMPEG_TIMEOUT_MS / 1000}s to ${what}`
        : `ffmpeg could not be started to ${what}: ${result.error.message}`,
    );
  }
  if (result.status !== 0) {
    const said = (result.stderr ?? "")
      .trim()
      .split("\n")
      .filter(Boolean)
      .slice(-2)
      .join(" ");
    throw new Error(`ffmpeg could not ${what}: ${said || `it exited ${result.status}`}`);
  }
}

/**
 * A video's first frame with a play button on it, written to `destination`.
 *
 * Two passes because they are two different questions: nothing here can decode an H.264
 * frame, and nothing in ffmpeg's filter set can draw a filled triangle. `drawtext` with a
 * "▶" glyph was the way to do it in one pass, and it rests on a font, a fontconfig and a
 * glyph the static build may not carry — three things that cannot be checked from here.
 */
function writeVideoThumbnail(source: string, destination: string, scratch: string): void {
  const frame = join(scratch, "frame.png");
  ffmpeg("take the video's first frame", ["-v", "error", "-i", source, "-frames:v", "1", "-f", "image2", frame]);
  const { width, height } = pngSize(readFileSync(frame));
  const button = join(scratch, "play.png");
  writeFileSync(button, playButtonPng(Math.max(16, Math.round(Math.min(width, height) * 0.2))));
  ffmpeg("composite the play button", [
    "-v",
    "error",
    "-i",
    frame,
    "-i",
    button,
    "-filter_complex",
    "[0:v][1:v]overlay=(main_w-overlay_w)/2:(main_h-overlay_h)/2",
    "-frames:v",
    "1",
    "-f",
    "image2",
    destination,
  ]);
}

/**
 * The thumbnails one publish stages beside its videos, keyed by the video's target.
 *
 * A video this cannot make a thumbnail for is published without one, with the reason in
 * the answer (`notice`) rather than as a refusal. The video is what the caller asked to
 * deliver, and what stops a thumbnail is almost always a package the project has not
 * declared — which nothing in the run can install, so a refusal would trade a video
 * delivered with a link for a video not delivered at all, and still need the same
 * config.yaml edit to be found.
 */
function videoThumbnailsFor(drafts: DraftFile[], scratch: string): Map<string, VideoThumbnail> {
  const out = new Map<string, VideoThumbnail>();
  const videos = drafts.filter((draft) => thumbnailTargetFor(draft.target) !== null);

  videos.forEach((video, index) => {
    const target = thumbnailTargetFor(video.target)!;
    // The caller naming the thumbnail's path itself is the one collision the derivation
    // can produce: their file is the one that lands, and this video goes without.
    if (drafts.some((other) => other.target === target)) {
      out.set(video.target, {
        notice: `no thumbnail: '${target}' is a file this call already publishes, so a thumbnail there would overwrite it.`,
      });
      return;
    }
    const source = join(scratch, `thumb-${index}.png`);
    try {
      writeVideoThumbnail(video.source, source, scratch);
      out.set(video.target, { target, source });
    } catch (error) {
      out.set(video.target, { notice: `no thumbnail: ${(error as Error).message}` });
    }
  });
  return out;
}

/** The 8-byte signature every PNG starts with. */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** CRC-32 as the PNG spec defines it: reflected, polynomial 0xEDB88320. */
function crc32(bytes: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/** One PNG chunk: a length, a type, the data, and the CRC over the type and the data. */
function pngChunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typed = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typed));
  return Buffer.concat([length, typed, crc]);
}

/** An RGBA picture as PNG bytes: one IDAT, no filter on any row, zlib-deflated. */
function pngBytes(width: number, height: number, rgba: Buffer): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // truecolour with alpha
  // The last three bytes stay zero: deflate, the standard filters, no interlace.
  const stride = width * 4 + 1;
  const rows = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    rgba.copy(rows, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([
    PNG_SIGNATURE,
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(rows)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

/**
 * A play button on a transparent background, `size` pixels square.
 *
 * A white triangle on a translucent dark disc, because either half alone disappears into
 * the wrong frame: a white disc into a white one, a black disc into a black one. Edges
 * are sampled 3×3 per pixel — at a 60-pixel radius a hard edge is what makes a composited
 * button read as pasted on.
 *
 * Written here rather than drawn by a library, because the picture is two shapes and any
 * library that draws them (a canvas, an SVG rasteriser) is a native module this shipped
 * server cannot assume an adopter has installed.
 */
export function playButtonPng(size: number): Buffer {
  const rgba = Buffer.alloc(size * size * 4);
  const centre = size / 2;
  const radius = size / 2;
  const samples = 3;
  const total = samples * samples;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let disc = 0;
      let triangle = 0;
      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const px = x + (sx + 0.5) / samples;
          const py = y + (sy + 0.5) / samples;
          if ((px - centre) ** 2 + (py - centre) ** 2 > radius ** 2) continue;
          disc += 1;
          if (insidePlayGlyph(px, py, size)) triangle += 1;
        }
      }
      if (disc === 0) continue;
      // Straight alpha, the way a PNG carries it: the triangle is composited over the
      // disc, which is the only colour either of them contributes.
      const discAlpha = (disc / total) * 0.45;
      const triangleAlpha = (triangle / total) * 0.95;
      const alpha = triangleAlpha + discAlpha * (1 - triangleAlpha);
      if (alpha <= 0) continue;
      const value = Math.round((255 * triangleAlpha) / alpha);
      const offset = (y * size + x) * 4;
      rgba[offset] = value;
      rgba[offset + 1] = value;
      rgba[offset + 2] = value;
      rgba[offset + 3] = Math.round(alpha * 255);
    }
  }
  return pngBytes(size, size, rgba);
}

/** Whether a point is inside the play glyph: a right-pointing triangle on the disc. */
function insidePlayGlyph(x: number, y: number, size: number): boolean {
  const left = size * 0.36;
  const right = size * 0.72;
  const top = size * 0.3;
  const bottom = size * 0.7;
  if (x < left || x > right) return false;
  // The edges converge on the apex, so the height allowed shrinks as x approaches it.
  const half = ((bottom - top) / 2) * (1 - (x - left) / (right - left));
  return Math.abs(y - size / 2) <= half;
}

/**
 * A PNG's pixel dimensions, read out of its IHDR.
 *
 * Only the header, because the one question asked of a frame is how big the play button
 * should be relative to it, and decoding the picture to learn that would be a decoder
 * written for one number.
 */
export function pngSize(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("the frame is not a PNG, so its size is unknown and no thumbnail could be made from it");
  }
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/**
 * Publish drafts onto a branch, creating it as an orphan the first time.
 *
 * ## Why plumbing, and why this does not check anything out
 *
 * A run's checkout is the work tree the pull request is about. A branch switch in
 * it — `git switch --orphan`, or a second worktree rooted at the same place — is a
 * way to lose uncommitted work that has nothing to do with this call. So the commit
 * is built out of objects instead: `hash-object -w` for each draft,
 * `update-index --index-info -z` into a temporary index for the tree,
 * `commit-tree` for the commit, and one `push` of a raw refspec. Nothing touches
 * HEAD, the shared index, or the working tree — the second index has its own path
 * and `GIT_INDEX_FILE` is set for those commands alone.
 *
 * ## Creating versus appending
 *
 * The branch exists → its remote tip is the parent, and the push is a fast-forward,
 * so the drafts accumulate as history rather than replacing each other. It does not
 * exist → the commit has no parent and the push creates a root commit on a branch
 * unrelated to `main`, which is what keeps documents out of the tree people review.
 *
 * Publishing onto the remote's default branch is refused outright. An orphan branch
 * is safe precisely because it is not the reviewed one; a tool that could write to
 * `main` would be a way around every rule that guards it.
 */
export async function publishDraft(a: z.infer<typeof PUBLISH_DRAFT_SCHEMA>): Promise<string> {
  // Only to spell the URLs the result carries: `git` finds its own remote.
  // `GITHUB_REPOSITORY` is what the runner sets; the fallback reads the checkout's
  // remote for a hand-run server.
  const repo = resolveRepo();
  // The branch is the repository's own setting (`getDocsBranch`), not an argument:
  // naming a branch from the outside is what let a publish land on somebody's work
  // branch (#254). The tool's guards below hold it away from the default branch and
  // from the branch this run is delivering, so a settings mistake surfaces as a
  // refusal rather than as a document in a tree people review.
  const branch = getDocsBranch();

  // git's own rule, asked rather than restated: it refuses `HEAD`, a name with a space,
  // a trailing `.lock` and the rest, and its message says which.
  const format = gitRun("check-ref-format", "--branch", branch);
  // Not `mustSucceed`: git's answer is about the name, not about a step that failed.
  if (format.code !== 0) {
    throw new Error(`'${branch}' is not a branch name git accepts: ${format.stderr || format.stdout}`);
  }

  const defaultBranch = readRemoteDefaultBranch();
  if (!defaultBranch.known) {
    throw new Error(`could not read origin, so the default branch could not be checked: ${defaultBranch.why}`);
  }
  if (branch === defaultBranch.branch) {
    throw new Error(
      `'${branch}' is the default branch of origin. A draft published there would go straight into the tree people ` +
        `review, which is the one thing an orphan branch exists to avoid — and nothing here opens a pull request. ` +
        `Set \`tools.servers.attachments.settings.branch\` in this repository's config.yaml to an orphan branch, not the default branch.`,
    );
  }

  // And the branch this run is checked out on, for the same reason one step closer: a
  // document pushed onto the work branch is a document in the pull request being
  // reviewed, which is the outcome an orphan branch was chosen to avoid. A detached
  // HEAD answers nothing here, which is right — it is not a work branch.
  const current = checkedOutBranch();
  if (current && current === branch) {
    throw new Error(
      `'${branch}' is the branch this run has checked out, so publishing there would put the drafts into the work ` +
        `this run is delivering. Set \`tools.servers.attachments.settings.branch\` in this repository's config.yaml to the orphan branch the documents belong on.`,
    );
  }

  const drafts = resolveDraftFiles(a.files);

  const tmp = mkdtempSync(join(tmpdir(), "atomaton-publish-"));
  const gitRepo = openBorrowingRepo();
  try {
    const index = join(tmp, "index");

    // A video lands twice: the file itself, and a thumbnail with a play button on its
    // first frame, in the same commit — a thumbnail on a later commit would be a picture
    // of a video whose URL is not there yet. Nothing is generated until every refusal
    // above has passed, so a call that is going to fail fails before ffmpeg starts.
    const thumbnails = videoThumbnailsFor(drafts, tmp);
    const published: DraftFile[] = [
      ...drafts,
      ...[...thumbnails.values()].flatMap((thumbnail) =>
        "source" in thumbnail ? [{ source: thumbnail.source, target: thumbnail.target }] : [],
      ),
    ];

    // Omit `--no-filters` and git would apply `.gitattributes` and `core.autocrlf`
    // to the blob, so a document published from a Windows-configured checkout would
    // arrive with its bytes rewritten. The document is the artifact here, not a
    // source file, so the bytes on disk are the bytes on the branch. Measured: a
    // `\r\n` file under `core.autocrlf=true` hashes to a different object with and
    // without this flag, and only one of the two round-trips byte for byte.
    const blobs: { blob: string; target: string }[] = [];
    for (const draft of published) {
      const hashed = gitRepo.git(["hash-object", "-w", "--no-filters", "--", draft.source]);
      mustSucceed(hashed, `write ${draft.source} into the object store`);
      blobs.push({ blob: hashed.stdout.trim(), target: draft.target });
    }

    const parent = remoteTip(branch);
    let base: string | undefined;
    if (parent) {
      const fetched = gitRepo.git(["fetch", "--no-tags", "--no-write-fetch-head", "origin", `refs/heads/${branch}`]);
      mustSucceed(fetched, `fetch '${branch}' from origin`);
      base = commitAt(gitRepo, parent);
      const read = gitInIndex(gitRepo, index, ["read-tree", base]);
      mustSucceed(read, `read the tip of '${branch}'`);
    } else {
      const read = gitInIndex(gitRepo, index, ["read-tree", "--empty"]);
      mustSucceed(read, "start an empty tree");
    }

    const staged = gitInIndexStdin(gitRepo, index, ["update-index", "-z", "--index-info"], indexInfoFor(blobs));
    mustSucceed(staged, "stage the drafts");
    const tree = gitInIndex(gitRepo, index, ["write-tree"]);
    mustSucceed(tree, "write the tree");

    // Every target is read back out of the tree that is about to be pushed, because
    // `git update-index` reports some unwritable paths with a warning on stderr and
    // exit code 0. A push that dropped a file would otherwise be reported as success,
    // with a URL for a document that is not on the branch.
    //
    // One `cat-file -e` per target rather than a listing of the tree: the question is
    // "is this exact path in there", and a NUL-separated listing read back through
    // `gitRun` — which trims its stdout and hands it back as one string — is a
    // re-encoding of the answer rather than the answer.
    const missing = published.filter((draft) => gitRepo.git(["cat-file", "-e", `${tree.stdout}:${draft.target}`]).code !== 0);
    if (missing.length > 0) {
      throw new Error(
        `git did not accept ${missing.map((draft) => `'${draft.target}'`).join(", ")} into the tree, so nothing ` +
          `was pushed. A target must be a relative path with no '..' and nothing under .git.`,
      );
    }

    const commitArgs = [
      ...commitIdentity(),
      "commit-tree",
      tree.stdout,
      ...(base ? ["-p", base] : []),
      "-m",
      a.message,
    ];
    const commit = gitRepo.git(commitArgs);
    mustSucceed(commit, "create the commit");
    const commitSha = commit.stdout.trim();

    const pushed = gitRepo.git(["push", "origin", `${commitSha}:refs/heads/${branch}`]);
    // Not `mustSucceed`: only the fallback is "could not", and the race has its own
    // sentence — a caller told "could not push" would retry into the same refusal.
    //
    // The race is git's fast-forward evidence alone — `non-fast-forward`, `fetch first` —
    // and not every line that says "rejected": GitHub's own refusals for what a push
    // touches (`refusing to allow … without 'workflows' permission`, recorded at #799)
    // travel on `! [remote rejected]` lines too, so the bare word reported #878's caller
    // three times a race on a branch whose tip had not moved, and threw away the words
    // that named the path and the permission. Either answer is refused loudly; the push
    // output is quoted in both, so the refusal names itself.
    if (pushed.code !== 0) {
      const output = `${pushed.stderr || pushed.stdout}`;
      const raced = /non-fast-forward|fetch first/i.test(output);
      throw new Error(
        raced
          ? `something else pushed to '${branch}' between the read and the write, so this commit was refused ` +
              `rather than dropping theirs — git said: "${output}". Run it again; the drafts are still on disk.`
          : `could not push '${branch}': ${output}`,
      );
    }

    log(`publish ${branch} ${commitSha.slice(0, 12)} ${published.length} file(s)`);
    return JSON.stringify(
      {
        branch,
        commit_sha: commitSha,
        created: base === undefined,
        // One entry per file the caller named, in the order they named them, so a result
        // can be matched back to the request. A thumbnail is not one of them: it is what
        // the video's own entry reports, as `thumbnail_target`.
        files: drafts.map((draft) => {
          const blob = { target: draft.target, blob_url: blobUrlFor(repo, branch, draft.target) };
          const image = inlineImageFor(repo, branch, draft.target);
          if (image) return { ...blob, ...image };
          const thumbnail = thumbnails.get(draft.target);
          if (!thumbnail) return blob;
          if (!("source" in thumbnail)) return { ...blob, notice: thumbnail.notice };
          return {
            ...blob,
            thumbnail_target: thumbnail.target,
            markdown: markdownForVideo(repo, branch, draft.target, thumbnail.target),
          };
        }),
      },
      null,
      2,
    );
  } finally {
    gitRepo.dispose();
    rmSync(tmp, { recursive: true, force: true });
  }
}

export const PUBLISH_DRAFT_DESCRIPTION =
  "Publish documents onto an orphan branch and report the branch, the commit and a blob URL per file. An IMAGE " +
  `(${INLINE_IMAGE_EXTENSIONS.join(", ")}) also gets ` +
  "`raw_url` and `markdown`: a comment renders " +
  "`![alt](raw_url)` in place, so the picture shows the way a native attachment does — where the blob URL is a link " +
  "labelled with itself. Paste that markdown, not the blob one. A VIDEO " +
  `(${VIDEO_EXTENSIONS.join(", ")}) also gets ` +
  "`thumbnail_target` and `markdown`: its first frame is published in the same commit as " +
  "`<target>.thumb.png` with a play button composited on it, and `[![alt](thumbnail raw URL)](video blob URL)` shows " +
  "the thumbnail and opens the video — the blob view plays it, where the raw host refuses a reader of a private " +
  "repository. The thumbnail is made with ffmpeg, which the runner installs with the other shipped packages; " +
  "where it is missing the video is published alone and its entry carries `notice` saying why there is no " +
  "thumbnail, so link the blob URL as before rather than pasting nothing. " +
  "A raw URL is not as stable as a native attachment: the same path always resolves to what the branch holds now, so " +
  "replacing the file changes what an old comment shows and rewriting the branch breaks the link. " +
  "The branch is this repository's own setting — `tools.servers.attachments.settings.branch` in config.yaml, " +
  "default `business-docs` — and is deliberately not an argument: naming a branch from the outside is what let a " +
  "publish land on somebody's work branch. " +
  "The branch is created as a root commit the first time and appended to by fast-forward afterwards, so a document's " +
  "history accumulates and a diff can be read. Nothing is checked out: the commit is built from objects and pushed as " +
  "a refspec, so the run's work tree, HEAD and index are untouched. Publishing onto the remote's default branch is " +
  "refused — an orphan branch is safe because it is not the reviewed one.";
