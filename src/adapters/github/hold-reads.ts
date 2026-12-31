/** How `domain/work/tree-hold.ts`'s marks are spelled on a thread. */
import type { HoldReads } from "../../domain/work/tree-hold.ts";
import { FREEZE_TAG, PERSON_ASKED_TAG, STOP_BY_MERGE_TAG, STOP_FROM_TAG, STOP_TAG, UNFREEZE_TAG } from "./tags.ts";

export const holdReads: HoldReads = {
  stop: (body) => {
    if (!STOP_TAG.hasProse(body) || STOP_BY_MERGE_TAG.hasProse(body)) return undefined;
    const from = STOP_FROM_TAG.readProse(body);
    return from === undefined ? {} : { from };
  },
  askedByPerson: (body) => PERSON_ASKED_TAG.readProse(body),
  freeze: (body) => FREEZE_TAG.hasProse(body),
  unfreeze: (body) => UNFREEZE_TAG.hasProse(body),
};
