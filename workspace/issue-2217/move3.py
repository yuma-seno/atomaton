import pathlib
p=pathlib.Path("src/adapters/github/link-cleanup.test.ts"); s=p.read_text()
a=s.index("    mutate: <T>("); b=s.index("    commentBodies:", a)
s=s[:a]+'''    relink: (parent) => {
      const target = Number(parent.slice(1));
      if (state.shown !== undefined && state.shown !== target) {
        state.events.push({ type: "ParentIssueRemovedEvent", at: stamp(), parent: state.shown, bot: true });
      }
      state.events.push({ type: "ParentIssueAddedEvent", at: stamp(), parent: target, bot: true });
      state.shown = target;
      state.mutations.push(`relink:${target}`);
    },
    unlink: (parent) => {
      const target = Number(parent.slice(1));
      state.events.push({ type: "ParentIssueRemovedEvent", at: stamp(), parent: target, bot: true });
      state.shown = undefined;
      state.mutations.push(`unlink:${target}`);
    },
'''+s[b:]
p.write_text(s)
