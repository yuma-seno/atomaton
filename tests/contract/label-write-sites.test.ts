/**
 * label-write-sites.test.ts — nothing may define, add or remove a label behind
 * `adapters/github/ops/label.ts`.
 *
 * A workflow step's own shell script cannot import a component, so one that writes a
 * label would be listed here as an exemption. None does today.
 */
import { describe, expect, test } from "bun:test";
import { codeOf, productionSources } from "./source-files.ts";

const COMPONENT = "src/adapters/github/ops/label.ts";

const SPELLINGS: Record<string, RegExp> = {
  "an issue or pull request edit": /--(add|remove)-label\b/,
  "a label command's argv": /["'`]label["'`]\s*,\s*["'`](create|edit|delete|clone)["'`]/,
  "a label shell command": /\bgh label (create|edit|delete|clone)\b/,
  "a REST path": /\/labels\b/,
  "a GraphQL mutation": /\b(addLabelsToLabelable|removeLabelsFromLabelable|clearLabelsFromLabelable)\b/,
};

describe("label writes", () => {
  const outside = productionSources().filter((path) => path !== COMPONENT);

  for (const [name, spelling] of Object.entries(SPELLINGS)) {
    test(`are not spelled as ${name} outside the component`, () => {
      const offenders = outside.filter((path) => spelling.test(codeOf(path)));
      expect(offenders, `call ops/label.ts instead: ${offenders.join(", ")}`).toEqual([]);
    });
  }
});
