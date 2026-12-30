exec(open('/tmp/atomaton-workspace/edit.py').read())
sub('entrypoints/tools/mcp/lib/github/merge.ts','dispatchMergeQueue(REPO, base))','dispatchMergeQueue(REPO, base, num))')
sub('adapters/aggregation.ts','''    case "not-tracked":
      return `#${closedNum} is not''','''    case "frozen":
      return `${which} is under a freeze, so nothing was started or written for the completion of #${closedNum}.`;
    case "not-tracked":
      return `#${closedNum} is not''')
sub('entrypoints/machinery/launch-gate.test.ts','''    startCi: () => ({ started: true }),
  });
''','''    startCi: () => ({ started: true }),
    frozen: () => false,
  });
''')
