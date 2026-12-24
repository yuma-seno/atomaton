def edit(p,a,b):
    s=open(p).read(); assert s.count(a)==1,(p,a,s.count(a)); open(p,'w').write(s.replace(a,b))
p='src/domain/work/request.ts'
edit(p,'''  readonly tookAsk?: number;
}''','''  readonly tookAsk?: number;
  /** The ask an `atomaton:handover` record says its run died without claiming (#847). */
  readonly wrappedAsk?: number;
}''')
edit(p,'''  // A release written over''','''  if (entry.wrappedAsk === ask) return "returned";
  // A release written over''')
p='src/adapters/github/request-fields.ts'
edit(p,'ENDED_TAG, HOLD_TAG,','ENDED_TAG, HANDOVER_TAG, HOLD_TAG,')
edit(p,'''  const hold = HOLD_TAG.readProse(body);
''','''  const hold = HOLD_TAG.readProse(body);
  const handover = HANDOVER_TAG.readProse(body);
''')
edit(p,'''    ...(took === undefined ? {} : { tookAsk: took.ask }),''','''    ...(took === undefined ? {} : { tookAsk: took.ask }),
    ...(handover === undefined ? {} : { wrappedAsk: handover.ask }),''')
p='src/domain/work/test-request-reader.ts'
edit(p,'''    const ended: RequestEntry["ended"] =''','''    const wrapped = /^WRAPPED (\\d+)/.exec(body);
    const ended: RequestEntry["ended"] =''')
edit(p,'''      ...(claim === undefined ? {} : { tookAsk: claim.ask }),''','''      ...(claim === undefined ? {} : { tookAsk: claim.ask }),
      ...(wrapped === null ? {} : { wrappedAsk: Number(wrapped[1]) }),''')
p='src/domain/work/thread.test.ts'
edit(p,'const record = machine("WRAPPED 5 RUN 7");','const record = machine("WRAPPED 1 RUN 7");')
s=open(p).read()
i=s.index('test("a comment after the claim is answered is kept"'); j=s.index('\n  });\n',i)
s=s[:i]+s[i:j].replace("CLAIM 5 RUN 7","CLAIM 1 RUN 7").replace("ANSWERS 5","ANSWERS 1")+s[j:]
open(p,'w').write(s)
