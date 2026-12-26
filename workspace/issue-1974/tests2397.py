def sub(p, a, b, n=1):
    s = open(p).read()
    assert s.count(a) == n, (p, a, s.count(a))
    open(p, 'w').write(s.replace(a, b))
p = 'testing/harness.ts'
sub(p, '(last, call, index) => (call.includes("--paginate") && call.join(" ").includes("/comments") ? index : last),', '(last, call, index) => (readsThread(call) ? index : last),')
sub(p, '''export function threadReadPrecedes(''', '''const readsThread = (call: readonly string[]): boolean =>
  call.join(" ").includes("query NodeThread") || (call.includes("--paginate") && call.join(" ").includes("/comments"));

export function threadReadPrecedes(''')
s = open(p).read()
i = s.index('export function nodeThreadRule(')
i = s.rfind('/**', 0, i)
s = s[:i] + '''/**
 * `rules` with the one-query read of `#number` in front, made from what they already answer:
 * the thread from the comment list, closed from a state rule saying so. A list that answers
 * with an error stays unanswered, so the thread reads as unreadable both ways.
 */
export function withNodeThread(number: number, rules: readonly FakeGhRule[]): FakeGhRule[] {
  const list = rules.find(
    (rule) => !rule.match.includes("--jq") && rule.match.some((part) => part.endsWith(`issues/${number}/comments`)),
  );
  if (list?.code || list?.stdout === undefined) return [...rules];
  let comments: unknown;
  try {
    comments = JSON.parse(list.stdout);
  } catch {
    return [...rules];
  }
  if (!Array.isArray(comments)) return [...rules];
  const closed = rules.some((rule) => /"state": ?"closed"/.test(rule.stdout ?? "") && rule.match.some((part) => part.endsWith(`issues/${number}`)));
  return [nodeThreadRule(number, comments as NodeThreadComment[], { closed }), ...rules];
}

''' + s[i:]
open(p,'w').write(s)

p='report-cancelled-run.test.ts'
s=open(p).read()
import re
s=s.replace('rules: [', 'rules: withNodeThread(9, [')
# close the wrapped arrays by bracket matching
def close(s):
    key='withNodeThread('
    pos=0
    while True:
        i=s.find(key,pos)
        if i<0: return s
        j=s.index('[',i); d=0; k=j
        while True:
            c=s[k]
            if c in '"\'`':
                q=c; k+=1
                while s[k]!=q:
                    k+=2 if s[k]=='\\' else 1
            elif c=='[': d+=1
            elif c==']':
                d-=1
                if d==0: break
            k+=1
        if s[k+1]!=')': s=s[:k+1]+')'+s[k+1:]
        pos=i+len(key)
s=close(s)
open(p,'w').write(s)
p='notify-limit-reached.test.ts'
s=open(p).read()
head, sep, tail = s.partition('the judgment before the notice (#998)')
tail=close(tail.replace('rules: [', 'rules: withNodeThread(7, ['))
open(p,'w').write(head+sep+tail)
for p in ['report-cancelled-run.test.ts','notify-limit-reached.test.ts','reconcile-run-ending.test.ts']:
    s=open(p).read()
    s=re.sub(r'(import \{[^}]*?)(\s*\} from "\./testing/harness\.ts";)', lambda m: m.group(1).rstrip(', \n')+', withNodeThread'+m.group(2), s, count=1)
    open(p,'w').write(s)
