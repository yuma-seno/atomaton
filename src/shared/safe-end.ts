/**
 * How many of `text`'s first characters end at or before `count`, never between the halves of a
 * surrogate pair: half an emoji is not text any reader can put back together, and a string cut
 * between the halves reaches JSON.stringify, which writes the lone half out as a bare `\udXXX`
 * escape that strict JSON parsers (`jq`, Python) refuse.
 */
export function safeEnd(text: string, count: number): number {
  if (count >= text.length) return text.length;
  const last = text.charCodeAt(count - 1);
  return count > 0 && last >= 0xd800 && last <= 0xdbff ? count - 1 : count;
}
