import { noticeBody } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/notify-new-release.ts";
const body = noticeBody({
  localVersion: "v0.1.0",
  latestVersion: "v0.2.0",
  window: null,
  windowWhy: "the releases could not be read",
  markedReleases: null,
  removed: null,
  removedWhy: "the assets could not be read",
  plan: null,
  planWhy: "the assets could not be read",
  autoUpdateFailure: { mode: "pr", why: "`ATOMATON_UPDATE_TOKEN` is not set" },
});
console.log(body);
