import { writeFileSync } from "node:fs";
import { playButtonPng } from "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/attachments.ts";
writeFileSync("/tmp/atomaton-workspace/video/button.png", playButtonPng(72));
