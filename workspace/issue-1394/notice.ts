import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { videoThumbnailsFor } from "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/attachments.ts";
const scratch = mkdtempSync(join(tmpdir(), "notice-"));
console.log(JSON.stringify([...videoThumbnailsFor([{ source: "/tmp/atomaton-workspace/video/clip.mp4", target: "videos/12/intro.mp4" }], scratch)]));
