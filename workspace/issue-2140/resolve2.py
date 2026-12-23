p="src/entrypoints/machinery/patrol-turns.ts"
s=open(p).read()
a=s.index("<<<<<<< HEAD\n")
m=">>>>>>> refs/remotes/origin/main\n"
b=s.index(m,a)+len(m)
s=s[:a]+'''  return withLLMContext(
    "exclude",
    [
      ...turnHeader({ ended: "done", audience: "person", answers: args.answers }),
'''+s[b:]
old='''        `or close this ${what} if the work is no longer wanted.`,
    ].join("\\n");
}

/**
 * Post one comment'''
assert s.count(old)==1
s=s.replace(old,'''        `or close this ${what} if the work is no longer wanted.`,
    ].join("\\n"),
  );
}

/**
 * Post one comment''')
open(p,"w").write(s)
