/**
 * gh-conditional.test.ts — a read asked again with `If-None-Match` hands back what
 * GitHub last sent only when GitHub says it is unchanged, and every other call runs as
 * it did.
 *
 * The pure parts (which calls are taken, what an answer settles to) are called
 * directly with a map for a store. The file store and the owner check are the real
 * ones over a temporary directory; the owner check needs a uid, so those run where
 * there is one. The last block runs the real `gh.ts` against a fake `gh`, because the
 * point of the module is what a caller of `ghRead` gets back and what the job counts.
 */
import { describe, expect, test } from "bun:test";
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  fileStore,
  GH_ETAG_DIR_ENV,
  type KeptRead,
  openStore,
  PAGE_SIZE,
  planRead,
  type ReadPlan,
  type ReadStore,
  settleRead,
  splitIncluded,
  withPageSize,
} from "./gh-conditional.ts";
import { GH_CALLS_FILE_ENV } from "../../domain/record/gh-calls.ts";
import { hermeticEnv } from "../../entrypoints/machinery/testing/harness.ts";

const ME = { repo: "o/r", token: "t" };

function mapStore(): ReadStore & { kept: Map<string, KeptRead>; plain: Set<string> } {
  const kept = new Map<string, KeptRead>();
  const plain = new Set<string>();
  return {
    kept,
    plain,
    get: (key) => kept.get(key) ?? null,
    put: (key, read) => void kept.set(key, read),
    drop: (key) => void kept.delete(key),
    isPlain: (key) => plain.has(key),
    markPlain: (key) => void plain.add(key),
  };
}

function conditional(plan: ReadPlan): Extract<ReadPlan, { kind: "conditional" }> {
  if (plan.kind !== "conditional") throw new Error("expected a conditional read");
  return plan;
}

function answer(status: string, headers: Record<string, string>, body: string): string {
  return [`HTTP/2.0 ${status}`, ...Object.entries(headers).map(([k, v]) => `${k}: ${v}`), "", body].join("\r\n");
}

describe("planRead: which calls are taken", () => {
  const store = mapStore();
  const plainFor: [string, string[]][] = [
    ["not `api`", ["pr", "view", "1"]],
    ["GraphQL", ["api", "graphql", "-f", "query=x"]],
    ["GraphQL without flags", ["api", "graphql"]],
    ["the quota itself", ["api", "rate_limit"]],
    ["the quota with a leading slash", ["api", "/rate_limit"]],
    ["a write (-X)", ["api", "-X", "PATCH", "repos/o/r/issues/1"]],
    ["a field (-f)", ["api", "repos/o/r/issues/1/comments", "-f", "body=x"]],
    ["--method", ["api", "--method", "GET", "repos/o/r/issues/1"]],
    ["the caller's own If-None-Match", ["api", "repos/o/r/issues/1", "-H", 'If-None-Match: "x"']],
    ["the caller's own If-Modified-Since", ["api", "repos/o/r/issues/1", "--header", "if-modified-since: Mon"]],
    ["--paginate with --jq", ["api", "--paginate", "repos/o/r/issues", "--jq", ".[].number"]],
    ["a flag with no value", ["api", "repos/o/r/issues/1", "--jq"]],
    ["two paths", ["api", "repos/o/r/issues/1", "repos/o/r/issues/2"]],
    ["no path", ["api", "--jq", "."]],
    ["a flag it does not know, written with its value", ["api", "--method=POST", "repos/o/r/issues"]],
    ["a flag it does not know, after the path", ["api", "repos/o/r/issues/1", "--include"]],
  ];
  for (const [name, args] of plainFor) {
    test(`${name} runs as it did`, () => {
      expect(planRead(args, store, ME)).toEqual({ kind: "plain" });
    });
  }

  test("nothing is taken without a store", () => {
    expect(planRead(["api", "repos/o/r/issues/1"], null, ME)).toEqual({ kind: "plain" });
  });

  test("a plain read asks for headers, keeping the caller's --jq and -H", () => {
    const plan = conditional(planRead(["api", "repos/o/r/issues/1", "--jq", ".title", "-H", "Accept: x"], mapStore(), ME));
    expect(plan.argv).toEqual(["api", "repos/o/r/issues/1", "--jq", ".title", "-H", "Accept: x", "-i"]);
    expect(plan.kept).toBeNull();
    expect(plan.paginate).toBe(false);
  });

  test("what was kept is asked about with its ETag", () => {
    const s = mapStore();
    const first = conditional(planRead(["api", "repos/o/r/issues/1"], s, ME));
    s.put(first.key, { etag: 'W/"abc"', stdout: "{}" });
    const again = conditional(planRead(["api", "repos/o/r/issues/1"], s, ME));
    expect(again.argv).toEqual(["api", "repos/o/r/issues/1", "-i", "-H", 'If-None-Match: W/"abc"']);
    expect(again.kept).toEqual({ etag: 'W/"abc"', stdout: "{}" });
  });

  test("--paginate asks for one page of the size gh would ask for", () => {
    const plan = conditional(planRead(["api", "--paginate", "repos/o/r/issues/1/comments?since=x"], mapStore(), ME));
    expect(plan.argv).toEqual(["api", `repos/o/r/issues/1/comments?since=x&per_page=${PAGE_SIZE}`, "-i"]);
    expect(plan.paginate).toBe(true);
  });

  test("--paginate under another page size runs as it did", () => {
    for (const path of ["repos/o/r/issues/1/comments?per_page=30", "repos/o/r/issues/1/comments?per_page=", "repos/o/r/issues/1/comments?per_page=100&per_page=30"]) {
      expect(planRead(["api", "--paginate", path], mapStore(), ME).kind).toBe("plain");
    }
    expect(planRead(["api", "--paginate", `repos/o/r/issues/1/comments?per_page=${PAGE_SIZE}`], mapStore(), ME).kind).not.toBe("plain");
  });

  test("--paginate that turned plain stays plain", () => {
    const s = mapStore();
    const plan = conditional(planRead(["api", "--paginate", "repos/o/r/issues"], s, ME));
    s.markPlain(plan.key);
    expect(planRead(["api", "--paginate", "repos/o/r/issues"], s, ME)).toEqual({ kind: "plain" });
  });

  test("another repository or token is another request", () => {
    const s = mapStore();
    const key = (id: { repo: string; token: string }) => conditional(planRead(["api", "repos/{owner}/{repo}/issues/1"], s, id)).key;
    expect(key(ME)).not.toBe(key({ repo: "o/other", token: "t" }));
    expect(key(ME)).not.toBe(key({ repo: "o/r", token: "u" }));
    expect(key(ME)).toBe(key({ ...ME }));
  });

  test("the token is only in the key's hash", () => {
    const plan = conditional(planRead(["api", "repos/o/r/issues/1"], mapStore(), { repo: "o/r", token: "the-secret" }));
    expect(JSON.stringify(plan)).not.toContain("the-secret");
  });
});

describe("withPageSize", () => {
  test("adds the page size gh sends, and keeps one the caller named", () => {
    expect(withPageSize("a/b")).toBe("a/b?per_page=100");
    expect(withPageSize("a/b?state=all")).toBe("a/b?state=all&per_page=100");
    expect(withPageSize("a/b?per_page=30")).toBe("a/b?per_page=30");
  });
});

describe("splitIncluded", () => {
  test("status, headers by lower-case name, and the body after the blank line", () => {
    const got = splitIncluded(answer("200 OK", { ETag: 'W/"e"', Link: "<x>" }, '{"a":1}'));
    expect(got?.status).toBe(200);
    expect(got?.headers.get("etag")).toBe('W/"e"');
    expect(got?.body).toBe('{"a":1}');
  });

  test("output without a status line is not this shape", () => {
    expect(splitIncluded('{"a":1}')).toBeNull();
  });
});

describe("settleRead", () => {
  function setup(args: string[], kept?: KeptRead) {
    const s = mapStore();
    let plan = conditional(planRead(args, s, ME));
    if (kept !== undefined) {
      s.put(plan.key, kept);
      plan = conditional(planRead(args, s, ME));
    }
    return { s, plan };
  }

  test("a 304 hands back what was kept, as a success", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"], { etag: '"e"', stdout: "kept" });
    const got = settleRead(plan, { code: 1, stdout: answer("304 Not Modified", {}, ""), stderr: "gh: HTTP 304" }, s);
    expect(got).toEqual({ kind: "done", result: { code: 0, stdout: "kept", stderr: "" }, notModified: true });
  });

  test("a 304 said only on stderr is still a 304", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"], { etag: '"e"', stdout: "kept" });
    const got = settleRead(plan, { code: 1, stdout: "", stderr: "gh: HTTP 304" }, s);
    expect(got).toEqual({ kind: "done", result: { code: 0, stdout: "kept", stderr: "" }, notModified: true });
  });

  test("a 304 with nothing kept is read again", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"]);
    expect(settleRead(plan, { code: 1, stdout: "", stderr: "gh: HTTP 304" }, s)).toEqual({ kind: "reread" });
  });

  test("a 200 is handed back without its headers, and kept under its ETag", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"]);
    const got = settleRead(plan, { code: 0, stdout: answer("200 OK", { ETag: '"e1"' }, '{"n":1}'), stderr: "" }, s);
    expect(got).toEqual({ kind: "done", result: { code: 0, stdout: '{"n":1}', stderr: "" } });
    expect(s.get(plan.key)).toEqual({ etag: '"e1"', stdout: '{"n":1}' });
  });

  test("a 200 without an ETag drops what was kept", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"], { etag: '"old"', stdout: "old" });
    settleRead(plan, { code: 0, stdout: answer("200 OK", {}, "new"), stderr: "" }, s);
    expect(s.get(plan.key)).toBeNull();
  });

  test("an error is handed back as gh said it, and nothing is kept", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/9"]);
    const got = settleRead(
      plan,
      { code: 1, stdout: answer("404 Not Found", { ETag: '"e"' }, '{"message":"Not Found"}'), stderr: "gh: Not Found (HTTP 404)" },
      s,
    );
    expect(got).toEqual({ kind: "done", result: { code: 1, stdout: '{"message":"Not Found"}', stderr: "gh: Not Found (HTTP 404)" } });
    expect(s.kept.size).toBe(0);
  });

  test("a 2xx that is not 200 is handed back and not kept", () => {
    const { s, plan } = setup(["api", "repos/o/r/stats/contributors"]);
    const got = settleRead(plan, { code: 0, stdout: answer("202 Accepted", { ETag: '"e"' }, "{}"), stderr: "" }, s);
    expect(got).toEqual({ kind: "done", result: { code: 0, stdout: "{}", stderr: "" } });
    expect(s.kept.size).toBe(0);
  });

  test("a 200 whose --jq failed stays a failure and is not kept", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1", "--jq", ".x | bad"]);
    const got = settleRead(plan, { code: 1, stdout: answer("200 OK", { ETag: '"e"' }, ""), stderr: "jq: error" }, s);
    expect(got).toEqual({ kind: "done", result: { code: 1, stdout: "", stderr: "jq: error" } });
    expect(s.kept.size).toBe(0);
  });

  test("output that is not -i shaped is handed back as it came", () => {
    const { s, plan } = setup(["api", "repos/o/r/issues/1"]);
    const raw = { code: 1, stdout: "", stderr: "gh: connection reset" };
    expect(settleRead(plan, raw, s)).toEqual({ kind: "done", result: raw });
  });

  describe("--paginate", () => {
    const list = (n: number) => JSON.stringify(Array.from({ length: n }, (_, i) => ({ i })));

    test("one short page is the whole list, and is kept", () => {
      const { s, plan } = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      const got = settleRead(plan, { code: 0, stdout: answer("200 OK", { ETag: '"e"' }, list(3)), stderr: "" }, s);
      expect(got).toEqual({ kind: "done", result: { code: 0, stdout: list(3), stderr: "" } });
      expect(s.get(plan.key)?.stdout).toBe(list(3));
    });

    test("a full page may have more behind it: read plainly from now on", () => {
      const { s, plan } = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      const got = settleRead(plan, { code: 0, stdout: answer("200 OK", { ETag: '"e"' }, list(PAGE_SIZE)), stderr: "" }, s);
      expect(got).toEqual({ kind: "reread" });
      expect(s.isPlain(plan.key)).toBe(true);
      expect(s.kept.size).toBe(0);
    });

    test("a page that names a next page is read plainly from now on", () => {
      const { s, plan } = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      const link = '<https://api.github.com/x?page=2>; rel="next"';
      const got = settleRead(plan, { code: 0, stdout: answer("200 OK", { ETag: '"e"', Link: link }, list(2)), stderr: "" }, s);
      expect(got).toEqual({ kind: "reread" });
      expect(s.isPlain(plan.key)).toBe(true);
    });

    test("a body that is not a list is read plainly", () => {
      const { s, plan } = setup(["api", "--paginate", "repos/o/r/issues/1"]);
      expect(settleRead(plan, { code: 0, stdout: answer("200 OK", { ETag: '"e"' }, "{}"), stderr: "" }, s)).toEqual({ kind: "reread" });
    });

    test("a failed page or a success gh did not shape is read plainly", () => {
      const a = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      expect(settleRead(a.plan, { code: 1, stdout: answer("200 OK", {}, "[]"), stderr: "x" }, a.s)).toEqual({ kind: "reread" });
      expect(a.s.isPlain(a.plan.key)).toBe(true);
      const b = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      expect(settleRead(b.plan, { code: 0, stdout: "[]", stderr: "" }, b.s)).toEqual({ kind: "reread" });
      expect(b.s.isPlain(b.plan.key)).toBe(true);
    });

    test("a failure with no status line is handed back for the caller's retry, and stays conditional", () => {
      const { s, plan } = setup(["api", "--paginate", "repos/o/r/issues/1/comments"]);
      const raw = { code: 1, stdout: "", stderr: "connection reset" };
      expect(settleRead(plan, raw, s)).toEqual({ kind: "done", result: raw });
      expect(s.isPlain(plan.key)).toBe(false);
    });
  });
});

describe("fileStore", () => {
  test("keeps, hands back, drops, and marks plain", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      const s = fileStore(dir);
      expect(s.get("k")).toBeNull();
      s.put("k", { etag: '"e"', stdout: "body" });
      expect(s.get("k")).toEqual({ etag: '"e"', stdout: "body" });
      expect(readdirSync(dir).filter((f) => f.endsWith(".tmp"))).toEqual([]);
      s.drop("k");
      expect(s.get("k")).toBeNull();
      expect(s.isPlain("k")).toBe(false);
      s.markPlain("k");
      expect(s.isPlain("k")).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("a file that is not a kept read is nothing kept", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      writeFileSync(join(dir, "k.json"), "{not json");
      writeFileSync(join(dir, "j.json"), JSON.stringify({ etag: 1, stdout: "x" }));
      expect(fileStore(dir).get("k")).toBeNull();
      expect(fileStore(dir).get("j")).toBeNull();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("a store whose directory is gone does not throw", () => {
    const s = fileStore(join(tmpdir(), "gh-etag-missing-" + process.pid, "nested"));
    expect(() => s.put("k", { etag: '"e"', stdout: "b" })).not.toThrow();
    expect(() => s.markPlain("k")).not.toThrow();
    expect(s.get("k")).toBeNull();
  });
});

const posix = typeof process.getuid === "function";

describe("openStore", () => {
  test("no store without the variable", () => {
    expect(openStore({})).toBeNull();
    expect(openStore({ [GH_ETAG_DIR_ENV]: "  " })).toBeNull();
  });

  test.skipIf(!posix)("a 0700 directory of this uid is the store, and a kept file is 0600", () => {
    const root = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      const dir = join(root, "s");
      mkdirSync(dir, { mode: 0o700 });
      chmodSync(dir, 0o700);
      const s = openStore({ [GH_ETAG_DIR_ENV]: dir });
      expect(s).not.toBeNull();
      s!.put("k", { etag: '"e"', stdout: "b" });
      expect(statSync(join(dir, "k.json")).mode & 0o777).toBe(0o600);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test.skipIf(!posix)("a directory others can enter, a symlink, or a file is not used", () => {
    const root = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      const open = join(root, "open");
      mkdirSync(open);
      chmodSync(open, 0o755);
      expect(openStore({ [GH_ETAG_DIR_ENV]: open })).toBeNull();
      const real = join(root, "real");
      mkdirSync(real);
      chmodSync(real, 0o700);
      const link = join(root, "link");
      symlinkSync(real, link);
      expect(openStore({ [GH_ETAG_DIR_ENV]: link })).toBeNull();
      const file = join(root, "file");
      writeFileSync(file, "");
      chmodSync(file, 0o700);
      expect(openStore({ [GH_ETAG_DIR_ENV]: file })).toBeNull();
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("without a uid to compare, nothing is used", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      chmodSync(dir, 0o700);
      expect(openStore({ [GH_ETAG_DIR_ENV]: dir }, null)).toBeNull();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test.skipIf(!posix)("a 0700 directory of another uid is not used", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-etag-"));
    try {
      chmodSync(dir, 0o700);
      expect(openStore({ [GH_ETAG_DIR_ENV]: dir }, process.getuid!() + 1)).toBeNull();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

const GH = join(import.meta.dir, "gh.ts");

/**
 * A fake `gh` that answers like GitHub does to what it is asked: 304 to a request that
 * names the ETag it gave, a full page of comments to a one-page `-i` read, the whole
 * list to `--paginate`, and an issue otherwise -- with headers only when asked for `-i`.
 */
const FAKE_GH =
  'import { appendFileSync } from "node:fs";\n' +
  "const argv = process.argv.slice(2);\n" +
  "appendFileSync(process.env.FAKE_GH_SEEN, JSON.stringify(argv) + \"\\n\");\n" +
  'const headed = argv.includes("-i");\n' +
  'if (argv.some((a) => a.startsWith("If-None-Match:"))) { process.stdout.write("HTTP/2.0 304 Not Modified\\r\\n\\r\\n"); process.stderr.write("gh: HTTP 304\\n"); process.exit(1); }\n' +
  'if (argv.includes("--paginate")) { process.stdout.write("[\\"all\\"]\\n"); process.exit(0); }\n' +
  `const body = argv.some((a) => a.includes("/comments")) ? JSON.stringify(Array.from({ length: ${PAGE_SIZE} }, () => 0)) : '{"title":"t"}';\n` +
  'process.stdout.write((headed ? "HTTP/2.0 200 OK\\r\\nETag: W/\\"e1\\"\\r\\n\\r\\n" : "") + body + "\\n");\n';

/**
 * Runs `calls` (a script body with `gh.ts`'s exports in scope as `g`) in its own
 * process, with a store and the fake `gh`. Returns what each call gave, the argv the
 * fake saw, the process's count line, and what it wrote to the job's calls file.
 */
function throughGh(calls: string): { answers: string[]; argvs: string[][]; log: string; callLines: string } {
  const root = mkdtempSync(join(tmpdir(), "gh-etag-run-"));
  try {
    const store = join(root, "store");
    mkdirSync(store, { mode: 0o700 });
    chmodSync(store, 0o700);
    const impl = join(root, "fake-gh.ts");
    const seen = join(root, "seen.jsonl");
    const callsFile = join(root, "calls.jsonl");
    writeFileSync(impl, FAKE_GH);
    const script = `
      const g = await import(${JSON.stringify(GH)});
      const results = [${calls}];
      process.stdout.write(JSON.stringify(results));
    `;
    const proc = Bun.spawnSync({
      cmd: [process.execPath, "-e", script],
      stdout: "pipe",
      stderr: "pipe",
      env: {
        ...hermeticEnv(),
        ATOMATON_FAKE_GH: impl,
        FAKE_GH_SEEN: seen,
        GH_TOKEN: "x",
        [GH_ETAG_DIR_ENV]: store,
        [GH_CALLS_FILE_ENV]: callsFile,
      },
    });
    if (proc.exitCode !== 0) throw new Error(proc.stderr.toString() || proc.stdout.toString());
    const results = JSON.parse(proc.stdout.toString()) as { code: number; stdout: string }[];
    for (const r of results) expect(r.code).toBe(0);
    const argvs = readFileSync(seen, "utf8").trim().split("\n").map((l) => JSON.parse(l) as string[]);
    return { answers: results.map((r) => r.stdout), argvs, log: proc.stderr.toString(), callLines: readFileSync(callsFile, "utf8") };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

describe("through gh.ts", () => {
  test.skipIf(!posix)("the second read is a 304 that hands back the first answer, and is counted as one", () => {
    const r = throughGh('g.ghRead("api", "repos/o/r/issues/1"), g.ghRead("api", "repos/o/r/issues/1")');
    expect(r.answers).toEqual(['{"title":"t"}', '{"title":"t"}']);
    expect(r.argvs).toEqual([
      ["api", "repos/o/r/issues/1", "-i"],
      ["api", "repos/o/r/issues/1", "-i", "-H", 'If-None-Match: W/"e1"'],
    ]);
    expect(r.log).toContain("not-modified=1");
    expect(r.callLines).toContain('"notModified":1');
  });

  test.skipIf(!posix)("a full page is read again as the caller asked, and is not kept", () => {
    const r = throughGh('g.ghRead("api", "--paginate", "repos/o/r/issues/1/comments")');
    expect(r.answers).toEqual([`["all"]`]);
    expect(r.argvs).toEqual([
      ["api", `repos/o/r/issues/1/comments?per_page=${PAGE_SIZE}`, "-i"],
      ["api", "--paginate", "repos/o/r/issues/1/comments"],
    ]);
  });

  test.skipIf(!posix)("a read under a token the caller passed runs as it did", () => {
    const r = throughGh('g.ghAs("other", "api", "repos/o/r/issues/1"), g.ghAs("other", "api", "repos/o/r/issues/1")');
    expect(r.argvs).toEqual([
      ["api", "repos/o/r/issues/1"],
      ["api", "repos/o/r/issues/1"],
      // The quota of that token, read as the process ends.
      ["api", "rate_limit"],
    ]);
    expect(r.callLines).not.toContain("notModified");
  });
});
