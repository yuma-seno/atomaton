/**
 * Pins that the two event-driven entries do not decide who may start a run from the
 * event's `author_association`.
 *
 * A private member of an organisation arrives with `CONTRIBUTOR` or `NONE` in the payload,
 * so a job's or step's `if:` on that field turns a maintainer away. The question is asked
 * of the permission API by the entry scripts instead (`resolve-entry-agent.ts`,
 * `parse-comment-command.ts`); what has to hold in the generated workflows is that no
 * condition reads the association, and that the comment's parse step still runs for every
 * person so the guard keeps seeing their comment.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

for (const file of ["atomaton-entry", "atomaton-manual-comment"]) {
  describe(`${file}.yml`, () => {
    const text = readFileSync(`dist/.github/workflows/${file}.yml`, "utf8");

    test("no condition reads author_association", () => {
      expect(text).not.toContain("author_association");
      expect(text).not.toContain("COLLABORATOR");
    });
  });
}

describe("atomaton-entry.yml", () => {
  test("the route job starts for any author", () => {
    const workflow = Bun.YAML.parse(readFileSync("dist/.github/workflows/atomaton-entry.yml", "utf8")) as {
      jobs: Record<string, { if?: string }>;
    };
    expect(workflow.jobs.route?.if).toBeUndefined();
  });
});
