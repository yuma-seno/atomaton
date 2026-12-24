/**
 * The check job names a file in `ATOMATON_GH_CALLS_FILE`, and every process that
 * inherits it records its `gh` calls there -- the tests' fake ones included, which
 * put about 400 calls that never reached GitHub into each check's record (#2293).
 *
 * The test scripts empty it before `bun` starts, which the recording side reads as
 * unset. Bun Shell runs that assignment itself on Windows, where `env` may not be on
 * `PATH`. A preload that deletes it from `process.env` is not enough: `Bun.spawn`
 * without `env` still hands the child the environment `bun` was started with.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { GH_CALLS_FILE_ENV } from "../../src/domain/record/gh-calls.ts";

const { scripts } = JSON.parse(readFileSync(join(import.meta.dir, "../../package.json"), "utf8")) as {
  scripts: Record<string, string>;
};

describe("the test scripts", () => {
  test.each(["test", "test:e2e"])("`%s` keeps the job's gh call file from the tests", (name) => {
    expect(scripts[name]).toStartWith(`${GH_CALLS_FILE_ENV}= bun test `);
  });
});
