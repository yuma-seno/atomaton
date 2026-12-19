import { describe, expect, test } from "bun:test";
import {
  ancestorsOf,
  grantTraversal,
  serverCommands,
  traversalAclArgs,
  type TraversalEffects,
} from "./tool-traversal.ts";

function fake(blocked: Set<string>) {
  const log: string[] = [];
  const effects: TraversalEffects = {
    canTraverse: (user, dir) => !blocked.has(`${user}:${dir}`),
    grant: (user, dir) => {
      log.push(`${user}:${dir}`);
      blocked.delete(`${user}:${dir}`);
    },
  };
  return { effects, log };
}

describe("ancestorsOf", () => {
  test("a file's origin is its parents, root-most first, without /", () => {
    expect(ancestorsOf({ path: "/home/runner/.bun/bin/bun", kind: "file" })).toEqual([
      "/home",
      "/home/runner",
      "/home/runner/.bun",
      "/home/runner/.bun/bin",
    ]);
  });
  test("a directory origin includes the directory itself", () => {
    expect(ancestorsOf({ path: "/opt/tools/bin", kind: "dir" })).toEqual(["/opt", "/opt/tools", "/opt/tools/bin"]);
  });
  test("a relative path yields nothing", () => {
    expect(ancestorsOf({ path: "bin/x", kind: "file" })).toEqual([]);
  });
});

describe("grantTraversal", () => {
  test("grants only where the user cannot pass, outside $HOME's layout assumptions", () => {
    const { effects, log } = fake(new Set(["t:/home/runner"]));
    const granted = grantTraversal(
      [
        { path: "/actions-runner/_work/r/r", kind: "dir" },
        { path: "/home/runner/.bun/bin/bun", kind: "file" },
      ],
      ["t"],
      effects,
    );
    expect(log).toEqual(["t:/home/runner"]);
    expect(granted).toEqual([{ user: "t", dir: "/home/runner" }]);
  });

  test("a directory reached from two origins is judged once", () => {
    const { effects, log } = fake(new Set(["t:/home/runner"]));
    grantTraversal(
      [
        { path: "/home/runner/a", kind: "file" },
        { path: "/home/runner/b", kind: "file" },
      ],
      ["t"],
      effects,
    );
    expect(log).toEqual(["t:/home/runner"]);
  });

  test("each user is judged separately", () => {
    const { effects, log } = fake(new Set(["u:/x"]));
    grantTraversal([{ path: "/x/y", kind: "file" }], ["t", "u"], effects);
    expect(log).toEqual(["u:/x"]);
  });
});

describe("traversalAclArgs", () => {
  test("is execute for the named user and nothing else", () => {
    const args = traversalAclArgs("atomaton-tools", "/home/runner");
    expect(args).toEqual(["setfacl", "-m", "u:atomaton-tools:x", "/home/runner"]);
    expect(args.join(" ")).not.toMatch(/chmod|[:,]r|-R/);
  });
});

describe("serverCommands", () => {
  test("unwraps a third-party server and leaves a shipped one", () => {
    const found = serverCommands(
      {
        hooks: { before_tool: [] },
        files: { command: "bun", args: ["run", "files.ts"] },
        third: { command: "bash", args: ["/m/tools/run_as_untrusted.sh", "python", "-m", "x"] },
        remote: { url: "https://example.test" },
      },
      "run_as_untrusted.sh",
    );
    expect(found).toEqual([
      { server: "files", command: "bun", untrusted: false },
      { server: "third", command: "python", untrusted: true },
    ]);
  });
});
