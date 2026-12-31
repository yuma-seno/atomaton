/** Whether a `!stop` or a freeze holds a node now, in words a refusal can quote. */
import { treeHold } from "../../domain/work/tree-hold.ts";
import { readStartChain } from "./start-chain.ts";

/**
 * Why the hold on `number` stands, or `undefined`. A chain that cannot be read answers
 * `undefined`, as `leftFrozen` does: a failed read is not a hold.
 */
export function holdOn(repo: string, number: number): string | undefined {
  const chain = readStartChain(repo, number);
  const hold = treeHold(chain.map((node) => (node.read ? node : { number: node.number })));
  if (hold.kind === "none") return undefined;
  return hold.kind === "frozen" ? `#${hold.node} is frozen` : `a \`!stop\` holds #${hold.node}`;
}
