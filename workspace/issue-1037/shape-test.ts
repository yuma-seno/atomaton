import { readFileSync } from "node:fs";
import { keptCommentIds, readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";
import { shapedThread } from "/home/runner/work/atomaton/atomaton/src/domain/work/thread.ts";

const raw = JSON.parse(readFileSync("/tmp/atomaton-workspace/konban64-comments.json", "utf8"));
const mk = (list: any[]) => list.map((c) => ({
  id: c.id,
  body: c.body ?? "",
  at: c.created_at ?? "",
  isHuman: c.user?.type === "User",
  quoted: false,
}));

const show = (label: string, list: any[]) => {
  const s = shapedThread(mk(list) as any, readers);
  console.log(`\n=== ${label} ===`);
  console.log("kept ids:", s.comments.map((c: any) => c.id));
  console.log("events:", s.events, "| holder:", s.holder, "| openClaim:", s.openClaim);
  const kept = keptCommentIds(mk(list) as any);
  console.log("keptCommentIds:", [...kept]);
};

show("NOW (Dec 7 15:29)", raw);
show("at first no-op (Dec 6 20:30:48)", raw.filter((c: any) => c.id < 7485524536));
show("at second no-op (Dec 7 14:41:29)", raw.filter((c: any) => c.id < 7486927440));
show("at run 47697908602 context (Dec 6 20:29:44)", raw.filter((c: any) => c.id < 7464391526));
