/**
 * validation-refusal.ts — the part of a comment that says why a pull request's validation
 * could not happen, shared by the dispatch that was refused and the validation that failed.
 * One shape, because the patrol quotes the fence back to a person (`patrol-turns.ts`).
 */
import { VALIDATION_REFUSED_TAG } from "./tags.ts";

/** `head` is left out where it could not be read. */
export function validationRefusalLines(head: string | undefined, sentence: string, cause: string): string[] {
  return [
    ...(head ? [VALIDATION_REFUSED_TAG.write(head)] : []),
    "",
    sentence,
    "",
    "```text",
    cause.replaceAll("```", "'''"),
    "```",
  ];
}
