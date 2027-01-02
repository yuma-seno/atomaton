import { afterAll, describe, expect, test } from "bun:test";
import { execFileSync, spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join , dirname } from "node:path";
import { inflateSync } from "node:zlib";
import { hermeticEnv, makeConfigDir, serveAsRepository } from "../../src/entrypoints/machinery/testing/harness.ts";
import {
  INLINE_IMAGE_EXTENSIONS,
  VIDEO_EXTENSIONS,
  blobUrlFor,
  extensionOf,
  indexInfoFor,
  inlineImageFor,
  isSingleImage,
  markdownForVideo,
  pngSize,
  playButtonPng,
  rawUrlFor,
  resolveDraftFiles,
  thumbnailTargetFor,
} from "../../src/entrypoints/tools/mcp/attachments.ts";
import { defaultBranchFrom } from "../../src/adapters/github/branch-reads.ts";
import { DEFAULT_DOCS_BRANCH } from "../../src/adapters/runner/config.ts";

/**
 * `publish_draft`, held to what it puts on a branch.
 *
 * Publishing runs `git` and nothing else, so a real remote can be built in a
 * temporary directory and the whole thing driven end to end. That matters more here
 * than anywhere — the tool's promise is that the run's own checkout is NOT disturbed,
 * and that promise is only checkable by looking at a checkout afterwards.
 *
 * No `gh` and no credential are involved. `publish_draft` authenticates by being a
 * server rather than a shell: it runs `git` in a process that inherited the checkout's
 * own `.git/config`. That is why this test can run on a pull request while a real
 * fetch of an attachment cannot.
 *
 * ## Windows: nine tests here are expected to fail there
 *
 * Not a defect left for later, and not a platform licence either — a decision, with
 * its reason, so the next person on Windows does not repeat this investigation.
 *
 * `resolveDraftFiles` accepts a draft under the work tree or under **`/tmp`**, which
 * it holds as a string literal. The fixture here builds its directories in
 * `os.tmpdir()`, which on Windows is `C:\Users\...\AppData\Local\Temp`. The two can
 * never meet: the check compares a `resolve()`d path against that literal, and on
 * Windows `resolve("/tmp/x")` is `C:\tmp\x` while the root it is compared to is still
 * `"/tmp"`. So the tool refuses every draft the fixture publishes, and the nine tests
 * that publish something fail on the refusal. Measured:
 *
 * ```
 * roots[1] (the literal)          = "/tmp"
 * resolve('/tmp/….md')            = "C:\\tmp\\….md"
 * source === roots[1]             ? false
 * source.startsWith(roots[1]+sep) ? false
 * ```
 *
 * Neither half is wrong. `/tmp` is the pinned interface — `/tmp/atomaton-workspace` is
 * the one directory of it that survives a run — and `os.tmpdir()` is the portable way
 * for a test to ask for a temporary directory. What makes it not worth reconciling is
 * **where the tool runs**: `publish_draft` is reached from an agent's run, and an
 * agent's run is a GitHub-hosted Ubuntu runner. A Windows-shaped fixture would arrange
 * for the test to pass in an environment the tool is never in, which is the one thing
 * a test must not do.
 *
 * `CONTRIBUTING.md`'s "Supported platform" states the same rule from the other side:
 * `bun run test` having failures on Windows is expected, and a Windows failure
 * **without** a reason written down is still a bug. See #169.
 */
const SCRIPTS_DIR = join(process.cwd(), "src/entrypoints/tools/mcp");

interface GitFixture {
  root: string;
  remote: string;
  work: string;
}

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

/**
 * A bare remote, a clone of it with `main` checked out, and a default branch.
 *
 * `--initial-branch=main` and a push of `main` are both needed before anything is
 * published: `publish_draft` reads the remote's default branch out of
 * `ls-remote --symref origin HEAD` and refuses to write to it, and a bare repository
 * with no ref has no HEAD to point at.
 */
function makeGitFixture(): GitFixture {
  const root = mkdtempSync(join(tmpdir(), "atomaton-publish-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--quiet", "--bare", "--initial-branch=main", remote);
  serveAsRepository(root, remote);
  git(root, "init", "--quiet", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "README.md"), "the deliverable\n");
  git(seed, "add", "README.md");
  git(seed, "commit", "--quiet", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "--quiet", "origin", "main");
  git(root, "clone", "--quiet", "--branch", "main", remote, work);
  git(work, "config", "user.name", "Atomaton Engineer");
  git(work, "config", "user.email", "atomaton-engineer@users.noreply.github.com");
  return { root, remote, work };
}

/** Send one JSON-RPC request to a server started in `cwd` and resolve its first response line. */
function sendRequest(
  script: string,
  request: Record<string, unknown>,
  env: Record<string, string> = {},
  cwd = process.cwd(),
  timeoutMs = 20_000,
): Promise<any> {
  return new Promise((resolve, reject) => {
    // `process.execPath` rather than `"bun"`. Importing a tool server's module anywhere in
    // this process runs its own hardening, and one thing that does is drop writable
    // directories from PATH — a place a `bun` installed through npm lives. The runtime
    // already running this test is reached by an absolute path that cannot be a shim.
    const child = spawn(process.execPath, ["run", `${SCRIPTS_DIR}/${script}`], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", GITHUB_SERVER_URL: pathToFileURL(dirname(cwd)).href, ...env },
      cwd,
    });
    let out = "";
    let err = "";
    child.stderr.on("data", (d) => (err += d.toString()));
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`timed out waiting for a response from ${script}; stderr=${err}`));
    }, timeoutMs);
    child.stdout.on("data", (d) => {
      out += d.toString();
      const line = out.split("\n").find((l) => l.trim());
      if (!line) return;
      clearTimeout(timer);
      child.kill();
      try {
        resolve(JSON.parse(line));
      } catch (error) {
        reject(error);
      }
    });
    child.stdin.write(JSON.stringify(request) + "\n");
  });
}

async function callPublish(cwd: string, args: Record<string, unknown>, env: Record<string, string> = {}): Promise<any> {
  return sendRequest(
    "attachments.ts",
    { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "publish_draft", arguments: args } },
    env,
    cwd,
  );
}

/**
 * A config directory whose `tools.servers.attachments.settings.branch` names
 * `branch`, pointed at by `ATOMATON_MACHINERY_ROOT`. That setting is the only
 * way a publish's branch is chosen now — there is no branch argument — so a test
 * that wants a branch other than the default speaks through the config the tool
 * reads, the same way a run does.
 */
function docsBranchConfig(branch: string): Record<string, string> {
  const dir = makeConfigDir({ tools: { servers: { attachments: { settings: { branch } } } } });
  configs.push(dir);
  return { ATOMATON_MACHINERY_ROOT: dir };
}

/** Every config directory a test made, removed in `afterAll` below. */
const configs: string[] = [];

/**
 * The RGBA bytes of a PNG, for the picture `playButtonPng` writes.
 *
 * Walks the chunks, inflates the one IDAT and drops the per-row filter byte — which is
 * asserted to be `none` on every row, because that is what the encoder writes and the
 * reason a test can read its pixels without a decoder.
 */
function decompressedPixels(png: Buffer): Buffer {
  const { width, height } = pngSize(png);
  const idat: Buffer[] = [];
  for (let at = 8; at < png.length; ) {
    const length = png.readUInt32BE(at);
    if (png.subarray(at + 4, at + 8).toString("latin1") === "IDAT") idat.push(png.subarray(at + 8, at + 8 + length));
    at += 12 + length;
  }
  const rows = inflateSync(Buffer.concat(idat));
  const stride = width * 4 + 1;
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    expect(rows[y * stride], `row ${y} carries a filter this helper cannot undo`).toBe(0);
    rows.copy(pixels, y * width * 4, y * stride + 1, (y + 1) * stride);
  }
  return pixels;
}

/**
 * The ffmpeg stand-in a video publish is driven with: the whole path runs without the
 * binary, which the runner installs for a run and this repository does not carry at all.
 *
 * It models the two passes by what it is given, because the difference is what makes the
 * assertions mean anything. Handed the video, it writes a frame whose size is derived from
 * that video's own bytes — `frameSize(bytes)` below — so two videos cannot be mistaken for
 * one another. Handed a PNG, it is the composite pass, and it writes a picture of the
 * frame's size, which is what an overlay onto the frame produces.
 *
 * It writes with `playButtonPng`, the encoder under test, rather than base64 pasted here:
 * what the assertions then read is a real PNG made from this repository's own code. Set as
 * `ATOMATON_FAKE_FFMPEG`, the seam `ATOMATON_FAKE_GH` is.
 */
function writeFakeFfmpeg(directory: string): string {
  const path = join(directory, "fake-ffmpeg.ts");
  const encoder = join(process.cwd(), "src/entrypoints/tools/mcp/attachments.ts");
  writeFileSync(
    path,
    [
      `import { readFileSync, writeFileSync } from "node:fs";`,
      `import { pngSize, playButtonPng } from ${JSON.stringify(encoder)};`,
      `const argv = process.argv.slice(2);`,
      `const input = argv[argv.indexOf("-i") + 1]!;`,
      `const bytes = readFileSync(input);`,
      `const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));`,
      // The frame pass takes the video's length; the composite pass keeps the frame's size.
      `const size = isPng ? pngSize(bytes).width : ${FRAME_SIZE}(bytes.length);`,
      `writeFileSync(argv[argv.length - 1]!, playButtonPng(size));`,
      "",
    ].join("\n"),
  );
  return path;
}

/**
 * The square size the stand-in takes a "frame" at, from the video's own byte length.
 *
 * Modulo a small prime so a real fixture cannot ask for a picture of thousands of pixels a
 * side, and offset so no video gets a zero-sized frame.
 */
function FRAME_SIZE(byteLength: number): number {
  return 256 + (byteLength % 197);
}

afterAll(() => {
  for (const dir of configs) rmSync(dir, { recursive: true, force: true });
});

/** The result's payload, or the refusal the tool raised. */
function payloadOf(response: any): any {
  const text = response.result.content[0].text as string;
  if (response.result.isError) throw new Error(text);
  return JSON.parse(text);
}

describe("the tool the agents are handed", () => {
  test("tools/list offers publish_draft and fetch_attachment, and nothing else", async () => {
    const response = await sendRequest("attachments.ts", {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {},
    });
    const names = (response.result.tools as { name: string }[]).map((tool) => tool.name);
    expect(names.sort()).toEqual(["fetch_attachment", "publish_draft"]);
  }, 30_000);

  /** The interface #111's skill is written against, pin names and all. */
  test("publish_draft advertises files and message — and no branch argument", async () => {
    const response = await sendRequest("attachments.ts", {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {},
    });
    const tool = (response.result.tools as { name: string; inputSchema: any }[]).find(
      (candidate) => candidate.name === "publish_draft",
    );
    expect(tool, "no publish_draft tool").toBeDefined();
    // No `branch`: the branch is the repository's own config setting, and an
    // argument naming one is what let a publish land on somebody's work branch.
    expect(Object.keys(tool!.inputSchema.properties).sort()).toEqual(["files", "message"]);
    expect(tool!.inputSchema.required).toContain("files");
    expect(tool!.inputSchema.required).toContain("message");
    const item = tool!.inputSchema.properties.files.items;
    expect(Object.keys(item.properties).sort()).toEqual(["path", "target"]);
  }, 30_000);

  /**
   * The description is the only thing an agent reads before deciding how to deliver a
   * video, and it said "A VIDEO gets neither" — true until this tool learned to composite
   * a thumbnail, and a sentence that would now lose the picture it can show.
   */
  test("publish_draft describes what a video gets, rather than saying it gets nothing", async () => {
    const response = await sendRequest("attachments.ts", {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {},
    });
    const tool = (response.result.tools as { name: string; description: string }[]).find(
      (candidate) => candidate.name === "publish_draft",
    );
    expect(tool!.description).not.toContain("A VIDEO gets neither");
    expect(tool!.description).toContain("thumbnail_target");
    expect(tool!.description).toContain(".thumb.png");
    // It has to say the runner supplies ffmpeg, or an agent reads a missing thumbnail as
    // something it can fix by editing config.yaml — which is governed, and is not where a
    // shipped server's packages are declared.
    expect(tool!.description).toContain("the runner installs");
    expect(tool!.description).not.toContain("tools.packages");
  }, 30_000);
});

describe("what a caller names has to be publishable", () => {
  test("a draft that is not on disk is refused by name", () => {
    expect(() => resolveDraftFiles([{ path: "/tmp/atomaton-does-not-exist-3f8a.md", target: "designs/x.md" }])).toThrow(
      /no such file/,
    );
  });

  test("a target git will not accept is refused before anything is pushed", () => {
    const draft = join(tmpdir(), `atomaton-publish-target-${Date.now()}.md`);
    writeFileSync(draft, "draft\n");
    try {
      for (const target of ["/absolute/x.md", "../escape.md", "a/../b.md", ".git/hooks/x", "a//b.md", "back\\slash.md"]) {
        expect(() => resolveDraftFiles([{ path: draft, target }]), target).toThrow();
      }
    } finally {
      rmSync(draft, { force: true });
    }
  });

  test("two drafts for one target are refused, because one would win silently", () => {
    const draft = join(tmpdir(), `atomaton-publish-dupe-${Date.now()}.md`);
    writeFileSync(draft, "draft\n");
    try {
      expect(() =>
        resolveDraftFiles([
          { path: draft, target: "designs/x.md" },
          { path: draft, target: "designs/x.md" },
        ]),
      ).toThrow(/two drafts target/);
    } finally {
      rmSync(draft, { force: true });
    }
  });

  test("a path outside the checkout and /tmp is refused", () => {
    expect(() => resolveDraftFiles([{ path: "/etc/hostname", target: "designs/x.md" }])).toThrow(/outside the places/);
  });
});

describe("the strings whose exact shape decides what lands on the branch", () => {
  test("the index listing is NUL-separated, tab-before-path, mode first", () => {
    const listing = indexInfoFor([
      { blob: "a".repeat(40), target: "designs/12/one.md" },
      { blob: "b".repeat(40), target: "designs/12/a b.md" },
    ]);
    expect(listing).toBe(`${"100644"} blob ${"a".repeat(40)}\tdesigns/12/one.md\0${"100644"} blob ${"b".repeat(40)}\tdesigns/12/a b.md\0`);
    // NUL-separated, and the reason: a path with a space must survive as one record.
    expect(listing.split("\0").filter(Boolean)).toHaveLength(2);
  });

  /**
   * An image gets a second URL, because a blob URL renders as a link labelled with
   * itself and a picture is supposed to be seen.
   *
   * Measured on #489's thread: `![描画テスト](https://raw.githubusercontent.com/.../attach-render-test.png)`
   * renders in place in a comment on this private repository, because GitHub proxies the
   * raw host through camo. That is the fact this rests on, and it is why a
   * published image comes with a raw URL at all: without one, a picture a run
   * produced could only be linked, never shown.
   */
  describe("an image is published so a comment renders it", () => {
    test("the raw URL is the same path on the host a comment renders from", () => {
      expect(rawUrlFor("owner/repo", "business-docs", "designs/12/shot.png")).toBe(
        "https://raw.githubusercontent.com/owner/repo/business-docs/designs/12/shot.png",
      );
    });

    test("a target with a space or a # is encoded here too, and its separators are not", () => {
      expect(rawUrlFor("owner/repo", "business-docs", "designs/12/a b.png")).toBe(
        "https://raw.githubusercontent.com/owner/repo/business-docs/designs/12/a%20b.png",
      );
      expect(rawUrlFor("owner/repo", "business-docs", "designs/12/a#b.png")).toContain("a%23b.png");
      expect(rawUrlFor("owner/repo", "business-docs", "a/b/c.png").split("/business-docs/")[1]).toBe("a/b/c.png");
    });

    test("a parenthesis in a name is encoded, so CommonMark does not end the image there", () => {
      // `encodeURIComponent` leaves `(` and `)` alone. CommonMark ends a link destination
      // at an unbalanced `)`, so an unencoded one in `a).png` closes the image early and
      // the comment shows the markdown instead of the picture. `isSingleImage` cannot see
      // this — it compares the tail against the URL it was handed — so assert on the URL.
      const stray = inlineImageFor("owner/repo", "business-docs", "designs/12/a).png")!;
      expect(stray.raw_url).not.toContain(")");
      expect(stray.markdown).not.toContain(")(");
      expect(stray.raw_url).toContain("a%29.png");
      // A balanced pair is harmless to CommonMark, and encoded anyway: one rule for the
      // path, rather than one that depends on what the rest of the name happens to be.
      expect(rawUrlFor("o/r", "b", "designs/1/a(1).png")).toContain("a%281%29.png");
      expect(blobUrlFor("o/r", "b", "designs/1/a(1).png")).toContain("a%281%29.png");
    });

    test("an image gets raw_url and markdown, and the markdown is one whole image", () => {
      const image = inlineImageFor("owner/repo", "business-docs", "designs/12/shot.png");
      expect(image).not.toBeNull();
      expect(image!.raw_url).toBe("https://raw.githubusercontent.com/owner/repo/business-docs/designs/12/shot.png");
      // The alt text is the file's name without its extension.
      expect(image!.markdown).toBe(`![shot](${image!.raw_url})`);
      // Parsed back rather than trusted: escaping and parsing have to agree, or the
      // picture renders as a link to somewhere else.
      expect(isSingleImage(image!.markdown, image!.raw_url)).toBe(true);
    });

    test("every documented image extension is offered a raw URL, and nothing else is", () => {
      for (const extension of INLINE_IMAGE_EXTENSIONS) {
        expect(inlineImageFor("o/r", "b", `designs/1/a.${extension}`), extension).not.toBeNull();
        // Case is folded: a `.PNG` off a camera is still a PNG.
        expect(inlineImageFor("o/r", "b", `designs/1/a.${extension.toUpperCase()}`), extension).not.toBeNull();
      }
      // A video is the case worth naming: a raw URL is an image reference, and a player
      // only comes from GitHub's own attachment host, so this stays a blob link.
      for (const target of ["designs/1/report.pdf", "designs/1/clip.mp4", "designs/1/notes.md", "Makefile"]) {
        expect(inlineImageFor("o/r", "b", target), target).toBeNull();
      }
    });

    test("an alt text that would close the image early is escaped instead", () => {
      const image = inlineImageFor("owner/repo", "business-docs", "designs/12/a](https://evil.example/b).png");
      expect(image).not.toBeNull();
      expect(isSingleImage(image!.markdown, image!.raw_url), image!.markdown).toBe(true);
      expect(image!.markdown).not.toContain("](https://evil.example/b)(");
    });

    test("the extension is read from the last segment, and a dotfile has none", () => {
      expect(extensionOf("designs/12/shot.PNG")).toBe("png");
      expect(extensionOf("a.b/shot")).toBe("");
      expect(extensionOf(".png")).toBe("");
      expect(extensionOf("no/extension")).toBe("");
    });
  });

  /**
   * A video cannot be rendered by `![alt](url)` — a raw URL is an image reference and
   * GitHub makes a player only of its own attachment host — so it is published twice:
   * the video, and a thumbnail of its first frame that a comment CAN show. What is left
   * to decide in the answer is the two strings below, and they are pure for that reason:
   * ffmpeg is the only part of this that needs a binary, and it is not in the way of the
   * part that decides whether the comment renders.
   */
  describe("a video is published with a thumbnail a comment shows", () => {
    test("the thumbnail lands beside the video, and nothing that is not a video gets one", () => {
      expect(thumbnailTargetFor("videos/12/intro.mp4")).toBe("videos/12/intro.mp4.thumb.png");
      expect(thumbnailTargetFor("videos/12/intro.webm")).toBe("videos/12/intro.webm.thumb.png");
      // Case is folded, as it is for an image.
      expect(thumbnailTargetFor("videos/12/INTRO.MP4")).toBe("videos/12/INTRO.MP4.thumb.png");
      for (const target of ["designs/12/shot.png", "designs/12/report.pdf", "designs/12/notes.md", "Makefile"]) {
        expect(thumbnailTargetFor(target), target).toBeNull();
      }
      // Two encodings of one recording keep a thumbnail each, which a name derived from
      // the bare stem would not give them.
      expect(thumbnailTargetFor("videos/12/intro.mp4")).not.toBe(thumbnailTargetFor("videos/12/intro.webm"));
    });

    test("the markdown shows the thumbnail and links the video's blob view, not its raw URL", () => {
      const markdown = markdownForVideo("owner/repo", "business-docs", "videos/12/intro.mp4", "videos/12/intro.mp4.thumb.png");
      expect(markdown).toBe(
        "[![intro](https://raw.githubusercontent.com/owner/repo/business-docs/videos/12/intro.mp4.thumb.png)]" +
          "(https://github.com/owner/repo/blob/business-docs/videos/12/intro.mp4)",
      );
      // The raw host appears once, as the thumbnail a comment renders, and never as the
      // destination: a link is followed by the reader's browser, which carries no session
      // to that host and is answered 404 for a private repository.
      expect(markdown.indexOf("raw.githubusercontent.com")).toBeLessThan(markdown.indexOf("](https://github.com/"));
      expect(markdown.endsWith("(https://github.com/owner/repo/blob/business-docs/videos/12/intro.mp4)")).toBe(true);
    });

    test("an alt that would close the image early is escaped, and a parenthesis is encoded", () => {
      const markdown = markdownForVideo("o/r", "b", "videos/1/a](evil)clip.mp4", "videos/1/a](evil)clip.mp4.thumb.png");
      // Unescaped, that `]` ends the image and the rest becomes a link somewhere else.
      expect(markdown).toContain("[![a\\](evil)clip](");
      expect(markdown).toContain("a%5D%28evil%29clip.mp4.thumb.png");
      const parens = markdownForVideo("o/r", "b", "videos/1/a(1).mp4", "videos/1/a(1).mp4.thumb.png");
      expect(parens).toContain("a%281%29.mp4.thumb.png");
      expect(parens).toContain("/videos/1/a%281%29.mp4)");
    });

    /**
     * The picture a comment shows: an opaque white triangle on a translucent dark disc,
     * on nothing else. Read back out of the bytes by decompressing the one IDAT, which is
     * only possible because the encoder writes no row filter — the same thing the test is
     * holding.
     */
    test("the play button is a PNG of the size asked for, with a white glyph on a dark disc", () => {
      const png = playButtonPng(64);
      expect(png.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
      expect(pngSize(png)).toEqual({ width: 64, height: 64 });
      // 8-bit RGBA, which is what makes a translucent disc possible at all.
      expect(png[24]).toBe(8);
      expect(png[25]).toBe(6);

      const pixels = decompressedPixels(png);
      const at = (x: number, y: number) => {
        const offset = (y * 64 + x) * 4;
        return [...pixels.subarray(offset, offset + 4)];
      };
      // The centre is inside the triangle: near-white and near-opaque.
      const centre = at(32, 32);
      expect(centre[0]).toBeGreaterThan(230);
      expect(centre[3]).toBeGreaterThan(230);
      // Just inside the disc and outside the glyph: dark, and translucent — a frame
      // showing through is the point, since a solid disc hides it.
      const disc = at(16, 32);
      expect(disc[0]).toBeLessThan(10);
      expect(disc[3]).toBeGreaterThan(80);
      expect(disc[3]).toBeLessThan(160);
      // The corners are outside the disc: fully transparent.
      expect(at(0, 0)[3]).toBe(0);
      expect(at(63, 63)[3]).toBe(0);
    });

    test("a frame that is not a PNG is reported rather than measured", () => {
      expect(() => pngSize(Buffer.from("not a png at all, only text"))).toThrow(/not a PNG/);
    });

    test("every documented video extension is one this tool acts on, and the description says so", () => {
      for (const extension of VIDEO_EXTENSIONS) {
        expect(thumbnailTargetFor(`videos/1/a.${extension}`), extension).not.toBeNull();
      }
      // Nothing in the image list is a video and nothing in the video list is an image:
      // one set gets `![alt](raw)`, the other gets a thumbnail, and an extension in both
      // would render one of them wrongly.
      expect(VIDEO_EXTENSIONS.filter((extension) => INLINE_IMAGE_EXTENSIONS.includes(extension))).toEqual([]);
    });
  });

  test("the URL a person pastes is the blob view, which renders the document", () => {
    expect(blobUrlFor("owner/repo", "business-docs", "designs/12/one.md")).toBe(
      "https://github.com/owner/repo/blob/business-docs/designs/12/one.md",
    );
  });

  /**
   * A target is allowed to contain a space or a `#` — git accepts both — and neither is
   * legal unencoded in a URL: a space ends the path where the reader's client decides,
   * and a `#` starts a fragment, so the link would open the branch at nothing. Encoded
   * per segment so the separators survive, which is what a URL needs and what adding a
   * `.replace(" ", "%20")` over the whole path would not give.
   */
  test("a target with a space or a # is encoded, and its separators are not", () => {
    expect(blobUrlFor("owner/repo", "business-docs", "designs/12/a b.md")).toBe(
      "https://github.com/owner/repo/blob/business-docs/designs/12/a%20b.md",
    );
    expect(blobUrlFor("owner/repo", "business-docs", "designs/12/a#b.md")).toContain("a%23b.md");
    expect(blobUrlFor("owner/repo", "business-docs", "a/b/c.md").split("/blob/business-docs/")[1]).toBe("a/b/c.md");
  });

  test("the remote's default branch is read out of ls-remote --symref", () => {
    // Exactly what `git ls-remote --symref origin HEAD` prints, measured against a
    // temporary remote whose default branch is `trunk`.
    expect(defaultBranchFrom("ref: refs/heads/trunk\tHEAD\nbc47344\tHEAD\n")).toBe("trunk");
    // A remote that answers without the symref line leaves the question unanswered,
    // and the caller then cannot refuse a publish onto the default branch.
    expect(defaultBranchFrom("abc\tHEAD\n")).toBeUndefined();
  });
});

describe("publishing onto a real remote", () => {
  test("the first publish creates an orphan branch and leaves the checkout alone", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n\nThe first draft.\n");
      // Uncommitted work in the run's tree, which is what a branch switch would lose.
      writeFileSync(join(work, "in-progress.txt"), "uncommitted\n");
      const headBefore = git(work, "rev-parse", "HEAD");
      const indexBefore = git(work, "write-tree");

      const published = payloadOf(
        await callPublish(work, {
          files: [{ path: draft, target: "designs/12/overview.md" }],
          message: "publish: overview",
        }),
      );

      expect(published.branch).toBe(DEFAULT_DOCS_BRANCH);
      expect(published.commit_sha).toMatch(/^[0-9a-f]{40}$/);
      expect(published.created).toBe(true);
      expect(published.files).toEqual([
        {
          target: "designs/12/overview.md",
          blob_url: `https://github.com/owner/repo/blob/${DEFAULT_DOCS_BRANCH}/designs/12/overview.md`,
        },
      ]);

      // An orphan: one commit, no parent, and `main` untouched.
      const parents = git(root, "--git-dir", remote, "rev-list", "--parents", "-n", "1", DEFAULT_DOCS_BRANCH).split(/\s+/);
      expect(parents).toHaveLength(1);
      expect(parents[0]).toBe(published.commit_sha);
      expect(git(root, "--git-dir", remote, "rev-parse", "main")).toBe(headBefore);
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/overview.md`)).toContain(
        "The first draft.",
      );

      // And the run's own checkout: same HEAD, same index, same uncommitted work.
      expect(git(work, "rev-parse", "HEAD")).toBe(headBefore);
      expect(git(work, "write-tree")).toBe(indexBefore);
      expect(git(work, "branch", "--show-current")).toBe("main");
      expect(git(work, "status", "--porcelain")).toContain("in-progress.txt");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a second publish appends to the same branch, so the history is there to diff", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const first = join(root, "one.md");
      const second = join(root, "two.md");
      writeFileSync(first, "one\n");
      const created = payloadOf(
        await callPublish(work, { files: [{ path: first, target: "designs/12/one.md" }], message: "publish: one" }),
      );

      writeFileSync(second, "two\n");
      const appended = payloadOf(
        await callPublish(work, { files: [{ path: second, target: "designs/12/two.md" }], message: "publish: two" }),
      );

      expect(appended.created).toBe(false);
      expect(appended.commit_sha).not.toBe(created.commit_sha);
      // The parent is the first publish, which is what makes a diff readable.
      expect(git(root, "--git-dir", remote, "rev-parse", `${appended.commit_sha}^`)).toBe(created.commit_sha);
      // The first document is still there: append, not replace.
      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "designs/12/one.md",
        "designs/12/two.md",
      ]);
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/one.md`)).toBe("one");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("re-publishing a target replaces its content and keeps the branch's other files", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# v1\n");
      await callPublish(work, { files: [{ path: draft, target: "designs/12/overview.md" }], message: "publish: v1" });
      writeFileSync(draft, "# v2\n");
      await callPublish(work, {
        files: [
          { path: draft, target: "designs/12/overview.md" },
          { path: draft, target: "designs/12/copy.md" },
        ],
        message: "publish: v2 and a copy",
      });

      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/overview.md`)).toBe("# v2");
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/copy.md`)).toBe("# v2");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a document's bytes reach the branch unchanged", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      // Bytes a text-shaped round trip would damage: a CRLF pair, a lone high byte,
      // and a NUL. A `.docx` is the ordinary case; this is a `.docx`-shaped file.
      const bytes = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x0d, 0x0a, 0x00, 0xff, 0xfe, 0x41]);
      const draft = join(root, "original.docx");
      writeFileSync(draft, bytes);

      const published = payloadOf(
        await callPublish(work, { files: [{ path: draft, target: "designs/12/original.docx" }], message: "publish" }),
      );

      const stored = execFileSync("git", ["--git-dir", remote, "cat-file", "blob", `${DEFAULT_DOCS_BRANCH}:designs/12/original.docx`], {
        env: hermeticEnv(),
      });
      expect(Buffer.compare(stored, bytes)).toBe(0);
      expect(published.files[0].blob_url).toContain("designs/12/original.docx");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  /**
   * The whole tool, on a real image: bytes land on the branch, and the answer carries a
   * raw URL and markdown a comment renders.
   *
   * The blob URL is asserted beside it, because the promise is that an image GAINS two
   * fields rather than trading one for the others — a caller publishing a mix of files
   * gets one shape back with the image's two extra keys on it.
   */
  test("an image is published with the raw URL and markdown a comment renders", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      // A one-pixel PNG's opening bytes: enough that the round trip is bytes rather
      // than text, which is the part a text-shaped publish would damage.
      const bytes = Buffer.from("89504e470d0a1a0a0000000d49484452", "hex");
      const image = join(root, "shot.png");
      const document = join(root, "report.pdf");
      writeFileSync(image, bytes);
      writeFileSync(document, "%PDF-1.4\n");

      const published = payloadOf(
        await callPublish(work, {
          files: [
            { path: image, target: "designs/12/shot.png" },
            { path: document, target: "designs/12/report.pdf" },
          ],
          message: "publish an image",
        }),
      );

      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "designs/12/report.pdf",
        "designs/12/shot.png",
      ]);

      const [shot, report] = published.files;
      expect(shot.blob_url).toBe(`https://github.com/owner/repo/blob/${DEFAULT_DOCS_BRANCH}/designs/12/shot.png`);
      expect(shot.raw_url).toBe(
        `https://raw.githubusercontent.com/owner/repo/${DEFAULT_DOCS_BRANCH}/designs/12/shot.png`,
      );
      expect(shot.markdown).toBe(`![shot](${shot.raw_url})`);
      expect(isSingleImage(shot.markdown, shot.raw_url)).toBe(true);

      // A document's answer is unchanged: no new keys, which is the minimal-change half
      // of the contract.
      expect(report.blob_url).toContain("/designs/12/report.pdf");
      expect(report.raw_url).toBeUndefined();
      expect(report.markdown).toBeUndefined();
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  /**
   * The whole tool on a video: the video and its thumbnail land in ONE commit, and the
   * answer carries the markdown a comment shows them by.
   *
   * ffmpeg is replaced through `ATOMATON_FAKE_FFMPEG` rather than required, because the
   * binary arrives with a run's environment and nothing here installs it — but everything
   * the server does with it runs: the first pass, the size read out of the frame it wrote,
   * the button drawn to that size, and the composite written where the commit takes it from.
   */
  test("a video is published with its thumbnail in the same commit, and markdown that links it", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const bytes = Buffer.from("000000206674797069736f6d0000020069736f6d69736f32", "hex");
      const video = join(root, "intro.mp4");
      writeFileSync(video, bytes);

      const published = payloadOf(
        await callPublish(
          work,
          { files: [{ path: video, target: "videos/12/intro.mp4" }], message: "publish a video" },
          { ATOMATON_FAKE_FFMPEG: writeFakeFfmpeg(root) },
        ),
      );

      // Both paths, one commit — a thumbnail published later would be a picture of a
      // video whose URL is not there yet.
      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "videos/12/intro.mp4",
        "videos/12/intro.mp4.thumb.png",
      ]);
      expect(published.files).toHaveLength(1);

      const [entry] = published.files;
      expect(entry.target).toBe("videos/12/intro.mp4");
      expect(entry.blob_url).toBe(`https://github.com/owner/repo/blob/${DEFAULT_DOCS_BRANCH}/videos/12/intro.mp4`);
      expect(entry.thumbnail_target).toBe("videos/12/intro.mp4.thumb.png");
      expect(entry.markdown).toBe(
        `[![intro](https://raw.githubusercontent.com/owner/repo/${DEFAULT_DOCS_BRANCH}/videos/12/intro.mp4.thumb.png)]` +
          `(${entry.blob_url})`,
      );
      expect(entry.notice).toBeUndefined();

      // The thumbnail on the branch is the PNG the stand-in wrote, read back out of the
      // commit rather than trusted: a path with the wrong bytes renders as a broken image.
      const committed = execFileSync(
        "git",
        ["--git-dir", remote, "cat-file", "blob", `${DEFAULT_DOCS_BRANCH}:videos/12/intro.mp4.thumb.png`],
        { env: hermeticEnv() },
      );
      expect(pngSize(committed)).toEqual({ width: FRAME_SIZE(bytes.length), height: FRAME_SIZE(bytes.length) });
      // And the video's own bytes are untouched by any of it.
      const storedVideo = execFileSync("git", ["--git-dir", remote, "cat-file", "blob", `${DEFAULT_DOCS_BRANCH}:videos/12/intro.mp4`], {
        env: hermeticEnv(),
      });
      expect(Buffer.compare(storedVideo, bytes)).toBe(0);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  /**
   * Two videos in one call: each answer names its own thumbnail, and each thumbnail is the
   * frame of its own video.
   *
   * The extraction writes its frame into ONE scratch name per publish, so the second video
   * is the case where a stale file would be picked up and both thumbnails would be pictures
   * of the first video. The stand-in takes a frame whose size comes from the video it was
   * handed, which is what makes the two distinguishable at all.
   */
  test("two videos in one call get a thumbnail each, taken from its own video", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const first = Buffer.from("the first video, and it is the longer one\n");
      const second = Buffer.from("the second\n");
      const intro = join(root, "intro.mp4");
      const outro = join(root, "outro.webm");
      writeFileSync(intro, first);
      writeFileSync(outro, second);

      const published = payloadOf(
        await callPublish(
          work,
          {
            files: [
              { path: intro, target: "videos/12/intro.mp4" },
              { path: outro, target: "videos/12/outro.webm" },
            ],
            message: "publish two videos",
          },
          { ATOMATON_FAKE_FFMPEG: writeFakeFfmpeg(root) },
        ),
      );

      expect(published.files.map((file: { thumbnail_target: string }) => file.thumbnail_target)).toEqual([
        "videos/12/intro.mp4.thumb.png",
        "videos/12/outro.webm.thumb.png",
      ]);
      for (const [entry, name] of [
        [published.files[0], "intro.mp4"],
        [published.files[1], "outro.webm"],
      ] as const) {
        expect(entry.markdown).toContain(`/videos/12/${name}.thumb.png`);
        expect(entry.markdown).toContain(`/videos/12/${name})`);
        expect(entry.notice).toBeUndefined();
      }
      expect(published.files[0].markdown).not.toContain("outro");
      expect(published.files[1].markdown).not.toContain("intro");

      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "videos/12/intro.mp4",
        "videos/12/intro.mp4.thumb.png",
        "videos/12/outro.webm",
        "videos/12/outro.webm.thumb.png",
      ]);
      // Each thumbnail is the size of the frame of the video it belongs to, so neither is
      // the other's frame left behind in the scratch directory.
      for (const [target, video] of [
        ["videos/12/intro.mp4.thumb.png", first],
        ["videos/12/outro.webm.thumb.png", second],
      ] as const) {
        const committed = execFileSync("git", ["--git-dir", remote, "cat-file", "blob", `${DEFAULT_DOCS_BRANCH}:${target}`], {
          env: hermeticEnv(),
        });
        expect(pngSize(committed).width).toBe(FRAME_SIZE(video.length));
      }
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a video and an image in one call each get their own fields, and a document gets none", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const video = join(root, "intro.mp4");
      const image = join(root, "shot.png");
      const document = join(root, "report.pdf");
      writeFileSync(video, "not really an mp4\n");
      writeFileSync(image, Buffer.from("89504e470d0a1a0a", "hex"));
      writeFileSync(document, "%PDF-1.4\n");

      const published = payloadOf(
        await callPublish(
          work,
          {
            files: [
              { path: image, target: "videos/12/shot.png" },
              { path: video, target: "videos/12/intro.mp4" },
              { path: document, target: "videos/12/report.pdf" },
            ],
            message: "publish a video, an image and a document",
          },
          { ATOMATON_FAKE_FFMPEG: writeFakeFfmpeg(root) },
        ),
      );

      // One entry per file the caller named, in their order: the thumbnail is reported
      // by the video's entry, not as a fourth file.
      expect(published.files.map((file: { target: string }) => file.target)).toEqual([
        "videos/12/shot.png",
        "videos/12/intro.mp4",
        "videos/12/report.pdf",
      ]);
      const [shot, intro, report] = published.files;
      expect(shot.raw_url).toContain("/videos/12/shot.png");
      expect(isSingleImage(shot.markdown, shot.raw_url)).toBe(true);
      expect(shot.thumbnail_target).toBeUndefined();
      expect(intro.thumbnail_target).toBe("videos/12/intro.mp4.thumb.png");
      expect(intro.markdown).toContain(`[![intro](`);
      expect(intro.raw_url).toBeUndefined();
      expect(report.markdown).toBeUndefined();
      expect(report.raw_url).toBeUndefined();

      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "videos/12/intro.mp4",
        "videos/12/intro.mp4.thumb.png",
        "videos/12/report.pdf",
        "videos/12/shot.png",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  /**
   * The gap case, which is the ordinary one for a project that has not declared ffmpeg:
   * the video is delivered, and the entry says why there is no thumbnail and no markdown
   * rather than leaving the caller to paste a bare URL and wonder.
   *
   * No `ATOMATON_FAKE_FFMPEG` here. Where the package IS resolvable ffmpeg runs and fails
   * on these bytes, and the answer is a notice either way — which is the property being
   * held, since the reason is not this test's subject.
   */
  test("a video with no ffmpeg to take its frame is published alone, and says why", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const video = join(root, "intro.mp4");
      writeFileSync(video, "not really an mp4\n");

      const published = payloadOf(
        await callPublish(work, { files: [{ path: video, target: "videos/12/intro.mp4" }], message: "publish a video" }),
      );

      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH)).toBe("videos/12/intro.mp4");
      const [entry] = published.files;
      expect(entry.blob_url).toContain("/videos/12/intro.mp4");
      expect(typeof entry.notice, "a video with no thumbnail has to say why").toBe("string");
      expect(entry.notice).toContain("no thumbnail");
      expect(entry.thumbnail_target).toBeUndefined();
      expect(entry.markdown).toBeUndefined();
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("an ffmpeg that never finishes is cut off, and the video is published alone with a notice", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const video = join(root, "intro.mp4");
      writeFileSync(video, "not really an mp4\n");
      const hang = join(root, "hang-ffmpeg.ts");
      writeFileSync(hang, "setTimeout(() => {}, 600_000);\n");

      const started = Date.now();
      const published = payloadOf(
        await callPublish(work, { files: [{ path: video, target: "videos/12/intro.mp4" }], message: "publish a video" }, {
          ATOMATON_FAKE_FFMPEG: hang,
          ATOMATON_FFMPEG_TIMEOUT_MS: "500",
        }),
      );

      expect(Date.now() - started).toBeLessThan(30_000);
      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH)).toBe("videos/12/intro.mp4");
      const [entry] = published.files;
      expect(entry.notice).toContain("no thumbnail");
      expect(entry.notice).toContain("did not finish");
      expect(entry.markdown).toBeUndefined();
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a caller's own file at the thumbnail's path lands, and the video says what happened", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const video = join(root, "intro.mp4");
      const mine = join(root, "mine.png");
      writeFileSync(video, "not really an mp4\n");
      writeFileSync(mine, "the caller's own picture\n");

      const published = payloadOf(
        await callPublish(
          work,
          {
            files: [
              { path: video, target: "videos/12/intro.mp4" },
              { path: mine, target: "videos/12/intro.mp4.thumb.png" },
            ],
            message: "publish a video and a file where its thumbnail would go",
          },
          { ATOMATON_FAKE_FFMPEG: writeFakeFfmpeg(root) },
        ),
      );

      // Their file is what lands — it was named first and a publish may not silently
      // replace one draft with another — and the video's entry reports the collision
      // instead of a markdown pointing at a picture that is not its own.
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:videos/12/intro.mp4.thumb.png`)).toBe(
        "the caller's own picture",
      );
      const [videoEntry] = published.files;
      expect(videoEntry.markdown).toBeUndefined();
      expect(videoEntry.notice).toContain("already publishes");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("publishing onto the remote's default branch is refused, and nothing is pushed", async () => {
    const { root, remote, work } = makeGitFixture();
    // The branch is what the config says it is, and the config here says `main` —
    // a settings mistake, which is exactly the case the guard exists to catch.
    const configEnv = docsBranchConfig("main");
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      const mainBefore = git(root, "--git-dir", remote, "rev-parse", "main");

      const response = await callPublish(
        work,
        {
          files: [{ path: draft, target: "designs/12/overview.md" }],
          message: "publish onto main",
        },
        configEnv,
      );
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("default branch");
      expect(response.result.content[0].text).toContain("config.yaml");
      expect(git(root, "--git-dir", remote, "rev-parse", "main")).toBe(mainBefore);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("the configured branch is the one used, and its name is checked by git", async () => {
    const { root, remote, work } = makeGitFixture();
    const configEnv = docsBranchConfig("research-notes");
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      const published = payloadOf(
        await callPublish(
          work,
          {
            files: [{ path: draft, target: "designs/12/overview.md" }],
            message: "publish elsewhere",
          },
          configEnv,
        ),
      );
      expect(published.branch).toBe("research-notes");
      expect(git(root, "--git-dir", remote, "rev-parse", "research-notes")).toBe(published.commit_sha);

      const bad = await callPublish(
        work,
        {
          files: [{ path: draft, target: "designs/12/overview.md" }],
          message: "publish",
        },
        docsBranchConfig("not a branch name"),
      );
      expect(bad.result.isError).toBe(true);
      expect(bad.result.content[0].text).toContain("not a branch name git accepts");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("publishing onto the branch this run is checked out on is refused too", async () => {
    const { root, work } = makeGitFixture();
    const configEnv = docsBranchConfig("atomaton/issue-152");
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      // A branch other than the remote's default, so the refusal tested here is the
      // one about the run's own work — which is the case the orphan branch exists for.
      // The branch comes from the config now; there is no argument to name it with,
      // which is the point: the only branch a publish can reach is the configured one.
      git(work, "checkout", "--quiet", "-b", "atomaton/issue-152");
      const response = await callPublish(
        work,
        {
          files: [{ path: draft, target: "designs/12/overview.md" }],
          message: "publish onto the work branch",
        },
        configEnv,
      );
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("checked out");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a branch configured with its full ref is published to the branch, not refs/heads/refs/heads", async () => {
    const { root, remote, work } = makeGitFixture();
    const configEnv = docsBranchConfig("refs/heads/business-docs");
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      const published = payloadOf(
        await callPublish(
          work,
          {
            files: [{ path: draft, target: "designs/12/overview.md" }],
            message: "publish by full ref",
          },
          configEnv,
        ),
      );
      expect(published.branch).toBe("business-docs");
      expect(git(root, "--git-dir", remote, "rev-parse", "refs/heads/business-docs")).toBe(published.commit_sha);
      // The refspec adds `refs/heads/` itself, so the full spelling must not arrive twice.
      expect(git(root, "--git-dir", remote, "for-each-ref", "--format=%(refname)", "refs/heads").split("\n").sort()).toEqual([
        "refs/heads/business-docs",
        "refs/heads/main",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a target with a space, and one with a trailing space, both land where they say", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      // Two shapes a naive implementation loses: the space survives only because the
      // index listing is NUL-separated, and the TRAILING space is the one the
      // verification step reports wrongly if it searches a trimmed listing.
      const published = payloadOf(
        await callPublish(work, {
          files: [
            { path: draft, target: "designs/12/quarterly report.md" },
            { path: draft, target: "designs/12/trailing .md" },
          ],
          message: "publish names with spaces",
        }),
      );

      expect(git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", DEFAULT_DOCS_BRANCH).split("\n").sort()).toEqual([
        "designs/12/quarterly report.md",
        "designs/12/trailing .md",
      ]);
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/quarterly report.md`)).toBe("# Overview");
      expect(published.files.map((file: { blob_url: string }) => file.blob_url)).toEqual([
        `https://github.com/owner/repo/blob/${DEFAULT_DOCS_BRANCH}/designs/12/quarterly%20report.md`,
        `https://github.com/owner/repo/blob/${DEFAULT_DOCS_BRANCH}/designs/12/trailing%20.md`,
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a relative path is resolved against the work tree the server was started in", async () => {
    const { root, remote, work } = makeGitFixture();
    try {
      // Inside the checkout the server runs in, named relatively — the spelling the
      // pinned interface promises works ("a relative path inside the work tree").
      writeFileSync(join(work, "draft.md"), "# Relative\n");
      const published = payloadOf(
        await callPublish(work, {
          files: [{ path: "draft.md", target: "designs/12/draft.md" }],
          message: "publish a relative path",
        }),
      );
      expect(git(root, "--git-dir", remote, "show", `${DEFAULT_DOCS_BRANCH}:designs/12/draft.md`)).toBe("# Relative");
      expect(published.files[0].blob_url).toContain("/designs/12/draft.md");
      // The call wrote nothing else into the checkout: the draft it read is still the
      // only untracked file, and HEAD did not move.
      expect(git(work, "status", "--porcelain")).toBe("?? draft.md");
      expect(git(work, "branch", "--show-current")).toBe("main");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);

  test("a remote that cannot be read is reported rather than pushed to blind", async () => {
    const { root, work } = makeGitFixture();
    try {
      const draft = join(root, "overview.md");
      writeFileSync(draft, "# Overview\n");
      rmSync(join(root, "owner", "repo"));

      const response = await callPublish(work, {
        files: [{ path: draft, target: "designs/12/overview.md" }],
        message: "publish",
      });
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("could not read origin");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);
});

/** The file this suite is written against, so a renamed tool is a red check rather than a stale test. */
describe("the server file itself", () => {
  test("defines publish_draft with the pinned argument names", () => {
    const source = readFileSync(join(SCRIPTS_DIR, "attachments.ts"), "utf8");
    expect(source).toContain('name: "publish_draft"');
    expect(source).toContain("PUBLISH_DRAFT_SCHEMA");
  });
});
