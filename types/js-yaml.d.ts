/**
 * Types for `js-yaml`, declared rather than depended on.
 *
 * The package has no bundled types, and the only thing this repository asks of it is a
 * parse that either succeeds or throws — so the shape is written here instead of a
 * `@types/js-yaml` devDependency that would be installed on every CI run to type-check
 * one call. Same trade `huggingface-transformers.d.ts` records.
 *
 * `js-yaml` itself is not declared in `package.json` and is not a dependency this
 * repository added: `@github-actions-workflow-ts/cli` depends on it, so bun installs it
 * beside everything else and `tests/contract/generated-workflow-syntax.test.ts` imports
 * it. That is deliberate — a parser other than the one that WROTE the file is what makes
 * the check worth running, and Bun's own built-in parser is not one. If the workflow
 * generator ever drops the dependency, that test fails at its import, which is the
 * signal to declare it properly.
 */
declare module "js-yaml" {
  /**
   * Every document in `text`, or a thrown `YAMLException` when the text is not YAML.
   *
   * The options are narrowed to what is passed here; `filename` is only for the error
   * message.
   */
  export function loadAll(text: string, options?: { filename?: string }): unknown[];
}
