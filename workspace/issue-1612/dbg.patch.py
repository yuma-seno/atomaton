p='src/entrypoints/machinery/patrol-turns.test.ts'
s=open(p).read()
s=s.replace('''      expect(dispatched(r.ghCalls)).toContain("number=5");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record).toContain(`attempt 1''','''      console.log(JSON.stringify(r.ghCalls.map((c) => c.slice(0, 4))), r.stdout);
      expect(dispatched(r.ghCalls)).toContain("number=5");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record).toContain(`attempt 1''',1)
open(p,'w').write(s)
