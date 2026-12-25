import pathlib, re
p = pathlib.Path("src/entrypoints/tools/mcp/mcp.test.ts"); s = p.read_text()
lines = s.split("\n")
# pair each `pr view 802 body` rule with the pr view rule before it in the same fixture
def block_end(i, indent):
    j = i
    while lines[j] != indent + "},": j += 1
    return j
i = 0
count = 0
while i < len(lines):
    ln = lines[i]
    multi = ln.strip() == 'match: ["pr", "view", "802", "body"],'
    single = ln.strip().startswith('{ match: ["pr", "view", "802", "body"], stdout:')
    if not (multi or single):
        i += 1; continue
    if single:
        value = re.search(r'JSON\.stringify\(\{ body: (".*") \}\) \},$', ln).group(1)
        start, end = i, i
    else:
        value = re.search(r'body: (".*"),$', lines[i+2]).group(1)
        start = i - 1
        end = block_end(start, lines[start][:-1])
    j = start
    while 'match: ["pr", "view", "802", "isDraft,author"]' not in lines[j]: j -= 1
    k = j
    while lines[k].strip() != "}),": k += 1
    at = [x for x in range(j, k) if lines[x].strip().startswith("body: ")]
    if at:
        x = at[0]
        value_new = value[:-1] + ('' if value.endswith('\\n"') else '\\n') + 'Part of #300\\n"'
        lines[x] = lines[x][:len(lines[x]) - len(lines[x].lstrip())] + "body: " + value_new + ","
    else:
        indent = lines[k-1][:len(lines[k-1]) - len(lines[k-1].lstrip())]
        lines.insert(k, indent + "body: " + value + ",")
        start += 1; end += 1
    del lines[start:end+1]
    count += 1
    i = start
print(count)
p.write_text("\n".join(lines))

p = pathlib.Path("src/adapters/github/merge-signals.test.ts"); s = p.read_text()
a = '''          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...states,
'''
b = '''          // Ahead of the pull request's own rule: these answer the first read too, which
          // asks for the merge state along with the rest.
          ...states,
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
'''
assert s.count(a) == 1; s = s.replace(a, b)
a = '''  const answering = (mergeStateStatus: string) => JSON.stringify({ mergeStateStatus });'''
b = '''  const answering = (mergeStateStatus: string) => JSON.stringify({ ...PR_VIEW, mergeStateStatus });'''
assert s.count(a) == 1; s = s.replace(a, b)
a = 'const MERGE_STATE = ["pr", "view", "7", "mergeStateStatus"];'
assert s.count(a) == 1
p.write_text(s)
