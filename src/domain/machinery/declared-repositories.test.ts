import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { declaredRepositories } from "./declared-repositories.ts";
import { DEFAULTS_FILE, sourceOf } from "./machinery-layout.ts";

/** The reader, over a file whose contents the test wrote. */
function of(yaml: string) {
  return declaredRepositories("defaults.yaml", () => yaml);
}

describe("the `repositories:` section of the defaults file", () => {
  test("a list of { repo, path } is read as it is written", () => {
    const read = of(
      "repositories:\n" +
        "  - repo: yuma-seno/awesome-atomaton\n    path: awesome-atomaton\n" +
        "  - repo: yuma-seno/atoma\n    path: atoma\n",
    );
    expect(read.problems).toEqual([]);
    expect(read.repositories).toEqual([
      { repo: "yuma-seno/awesome-atomaton", path: "awesome-atomaton" },
      { repo: "yuma-seno/atoma", path: "atoma" },
    ]);
  });

  test("a file that declares no repositories is not a problem", () => {
    // The section is a later release's addition to a file that is a section per
    // reader: a defaults file without it is simply one that clones nothing.
    expect(of("tools:\n  servers: {}\n")).toEqual({ repositories: [], problems: [] });
    expect(of("")).toEqual({ repositories: [], problems: [] });
  });

  test("each malformed entry is reported, and the rest of the list still runs", () => {
    const read = of(
      "repositories:\n" +
        "  - repo: yuma-seno/awesome-atomaton\n    path: ok\n" +
        "  - repo: not-a-slug\n    path: no-owner\n" +
        // A scheme, a space or a second slash would build a different URL than the
        // one this reader believes it validated.
        "  - repo: https://github.com/evil/x\n    path: scheme\n" +
        "  - repo: yuma-seno/atomaton\n    path: ../escape\n" +
        "  - path: no-repo\n" +
        "  - just-a-string\n",
    );
    expect(read.repositories).toEqual([{ repo: "yuma-seno/awesome-atomaton", path: "ok" }]);
    expect(read.problems.length).toBe(5);
    expect(read.problems.join("\n")).toContain("`repositories[1].repo` must be `owner/name`");
    expect(read.problems.join("\n")).toContain("`repositories[3].path` must be one directory name");
  });

  test("two entries may not share a directory", () => {
    const read = of("repositories:\n  - repo: a/one\n    path: same\n  - repo: a/two\n    path: same\n");
    expect(read.repositories).toEqual([{ repo: "a/one", path: "same" }]);
    expect(read.problems[0]).toContain("`repositories[0]` already uses");
  });

  test("a section that is not a list is reported rather than ignored", () => {
    const read = of("repositories:\n  repo: a/one\n");
    expect(read.repositories).toEqual([]);
    expect(read.problems[0]).toContain("must be a list");
  });

  test("a file that cannot be read or parsed is one problem, not a crash", () => {
    const unreadable = declaredRepositories("defaults.yaml", () => {
      throw new Error("EACCES");
    });
    expect(unreadable.problems[0]).toContain("EACCES");

    expect(of("repositories: [\n").problems[0]).toContain("defaults.yaml");
  });

  test("the shipped file declares awesome-atomaton", () => {
    // The declaration is the thing this issue ships; a typo in it is a run that
    // warns and clones nothing, which is exactly the failure that must be caught
    // here rather than in the runner's log.
    const shipped = join(process.cwd(), "src", ...sourceOf(DEFAULTS_FILE).split("/"));
    const read = declaredRepositories(shipped, (path) => readFileSync(path, "utf8"));
    expect(read.problems).toEqual([]);
    expect(read.repositories).toContainEqual({ repo: "yuma-seno/awesome-atomaton", path: "awesome-atomaton" });
  });
});
