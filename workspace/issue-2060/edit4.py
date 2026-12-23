import pathlib
p = pathlib.Path("src/domain/work/turn-labels.test.ts"); s = p.read_text()
for o, n in [("...(over.children === undefined\n", "...(over.children === undefined && over.pullRequests === undefined\n"),
             ("over.children!.map(", "(over.children ?? []).map(")]:
    assert s.count(o) == 1, o
    s = s.replace(o, n)
p.write_text(s)
lines = pathlib.Path("src/adapters/adapters.test.ts").read_text().split("\n")
a = next(i for i,l in enumerate(lines) if "The links `issueLinks` reads for ONE child" in l) - 40
print("\n".join(lines[a:a+130]))
