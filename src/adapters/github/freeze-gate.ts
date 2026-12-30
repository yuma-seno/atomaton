/** The shape of the freeze gate: nothing is frozen yet. */
export type FreezeState = { kind: "clear" } | { kind: "frozen"; node: number } | { kind: "unknown"; why: string };

export function freezeOn(_repo: string, _number: number): FreezeState {
  return { kind: "clear" };
}
