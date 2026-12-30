import re
p='src/entrypoints/machinery/request-stop.test.ts'
s=open(p).read()
s=re.sub(r', "--comment-id", "\d+"','',s)
s=re.sub(r'\s*"--comment-id",\s*"\d+",','',s)
# receipt block
a=s.index('describe("request-stop.ts, the receipt, and the delete"')
b=s.index('  const deletes = (r: ReturnType<typeof stop>)',a)
c=s.index('/**\n * #2082',a)
head=s[a:b].replace('the receipt, and the delete','the mark, and the person\'s comment')
s=s[:a]+head+'''  const deletes = (r: ReturnType<typeof stop>) => r.ghCalls.filter((call) => call.includes("--method") && call.includes("DELETE") && call.join(" ").includes("comments"));

  test("the typed issue is marked and read back, and the person's comment stays", () => {
    const r = stop();
    expect(r.status, r.stderr).toBe(0);
    expect(commentWrites(r.ghCalls)[0]!.body).toBe(stopRequestTagsOnly());
    expect(r.ghCalls.findIndex((call) => call.join(" ").includes("/issues/comments/900001"))).toBeGreaterThan(-1);
    expect(deletes(r)).toEqual([]);
  });

  test("a mark that did not land fails the step, and nothing else is written", () => {
    const r = stop([{ match: ["--method", "POST", "comments"], code: 1, stdout: "gh: server error" }]);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toContain("::error::the stop mark on #900 did not land");
    expect(r.ghCalls.some((call) => call.includes("close"))).toBe(false);
  });

  test("a mark that did not read back as written is not taken as landed", () => {
    const r = stop([{ match: ["api", "issues/comments/", ".body"], stdout: "a different body entirely" }]);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toContain("::error::the stop mark on #900 did not land");
    expect(r.ghCalls.some((call) => call.includes("close"))).toBe(false);
  });
});

'''+s[c:]
s=s.replace('''  test("names whose comment it was, and notifies nobody", () => {
    const notice = stopRequestedNotice("octocat", facts(), []);
    expect(notice).toContain("octocat's");''','''  test("notifies nobody", () => {
    const notice = stopRequestedNotice("octocat", facts(), []);''')
open(p,'w').write(s)
