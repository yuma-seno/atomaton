/**
 * A real measurement: a real MP4 through the real pipeline, with the real
 * `@ffmpeg-installer/linux-x64` binary resolved the way the server resolves it.
 */
import { mkdtempSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  markdownForVideo,
  pngSize,
  thumbnailTargetFor,
  videoThumbnailsFor,
} from "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/attachments.ts";

const scratch = mkdtempSync(join(tmpdir(), "measure-"));
const video = "/tmp/atomaton-workspace/video/clip.mp4";
const drafts = [{ source: video, target: "videos/12/intro.mp4" }];

const started = Date.now();
const thumbnails = videoThumbnailsFor(drafts, scratch);
const elapsed = Date.now() - started;

for (const [key, value] of thumbnails) {
  console.log("video:", key);
  console.log("outcome:", JSON.stringify(value));
  if ("source" in value) {
    const bytes = Bun.file(value.source);
    const buffer = Buffer.from(await bytes.arrayBuffer());
    console.log("bytes:", buffer.length, "size:", JSON.stringify(pngSize(buffer)));
    console.log("target:", thumbnailTargetFor(key));
    console.log("markdown:", markdownForVideo("yuma-seno/atomaton", "business-docs", key, value.target));
    console.log("file:", value.source, statSync(value.source).size);
  }
}
console.log("elapsed_ms:", elapsed);
