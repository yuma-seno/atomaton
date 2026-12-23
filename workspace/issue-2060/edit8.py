import pathlib
p = pathlib.Path("src/domain/work/turn.ts"); s = p.read_text()
old = '''   * "Still under way" is the whole of it (#1278): a child nobody started collects
   * nothing, so it parks nothing — that parent ends ordinarily and a person is asked.
'''
assert old in s
s = s.replace(old, '''   * Open is the whole test (#2060): a child nobody started holds its parent too.
''')
p.write_text(s)
