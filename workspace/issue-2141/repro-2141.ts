const R = "/home/runner/work/atomaton/atomaton/src";
const { askStanding, shapedThread } = await import(R + "/domain/work/thread.ts");
const { askFreshness } = await import(R + "/domain/work/stale-lock.ts");
const { readers, shapeComment } = await import(R + "/adapters/github/thread.ts");
const T = await import(R + "/adapters/github/tags.ts");
const bot = { type: "Bot" }, me = { type: "User", login: "owner" };
const c = [
  { id: 1, user: bot, body: "/engineer\n<!-- atomaton:dispatch agent=engineer -->\n<!-- atomaton:took=1 run=10 -->" },
  { id: 2, user: bot, body: "report\n<!-- atomaton:ended=waiting answers=1 -->" },
  { id: 3, user: me, body: "/reviewer" },
].map((x) => ({ id: x.id, ...shapeComment(x) }));
const s = askStanding(c, readers, 1);
console.log("askStanding of the answered ask:", s);
console.log("shaped ids:", shapedThread(c, readers).comments.map((x: any) => x.id));
console.log("freshness after a later failed run:", askFreshness({ ask: 1, claimed: s === "claimed", answered: s === "answered", settled: false, at: "2026-12-23T00:07:00Z", run: { read: true, live: false, lastEnded: { failure: true, at: "2026-12-23T02:00:00Z" } } } as any, Date.parse("2026-12-23T02:06:00Z")));
