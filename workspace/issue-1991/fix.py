p='src/entrypoints/machinery/auto-merge.test.ts'
s=open(p).read()
def sub(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
sub("merged, and every other one — a person's, or one touching other files — ends labelled","merged, and every other one — a person's, for one — ends labelled")
sub('makeConfigDir({ release: { bump: { command: "true", paths: ["package.json"] } } })','makeConfigDir({})')
sub('opened, touching only the bump\'s files, is merged", () => {\n    const calls = runScript(VIEW, ["package.json"]);','opened and vouched for is merged, whatever files it changes", () => {\n    const calls = runScript(VIEW, ["package.json", "src/evil.ts"]);')
a=s.index('  test("a marked pull request touching other files')
b=s.index('  test("a marked update pull request')
s=s[:a]+s[b:]
open(p,'w').write(s)
