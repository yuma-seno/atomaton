import re,sys
def sub(p,old,new,count=1):
    s=open(p).read(); assert s.count(old)>=1,(p,old); open(p,'w').write(s.replace(old,new,count))
p='src/domain/delivery/auto-merge.ts'
open(p,'a').write('''
/** The head the merge queue made by merging the base into a vouched one (#2320). */
export interface CarriedHead {
  readonly kind: string;
  readonly intoDefaultBranch: boolean;
  /** The paths the pull request changes over its base; undefined when the list is unread or cut short. */
  readonly own: readonly string[] | undefined;
  /** The paths merging the base in changed, asked for an update only; undefined likewise. */
  readonly broughtIn?: readonly string[] | undefined;
}

/** Why the provenance status does not follow to `head`, or undefined when it does. */
export function provenanceCarries(head: CarriedHead): string | undefined {
  return `not implemented for ${head.kind}`;
}
''')
p='src/adapters/github/merge-queue-thread.ts'
sub(p,'''  readonly body: string;
}

interface WirePull''','''  readonly body: string;
  readonly authoredByBot: boolean;
  readonly intoDefaultBranch: boolean;
}

interface WirePull''')
sub(p,'''  base: { ref: string };
}''','''  base: { ref: string; repo?: { default_branch?: string } };
  user?: { type?: string } | null;
}''')
sub(p,'''      body: p.body ?? "",
    }));''','''      body: p.body ?? "",
      authoredByBot: p.user?.type === "Bot",
      intoDefaultBranch: p.base.ref === p.base.repo?.default_branch,
    }));''')
p='src/entrypoints/machinery/merge-queue.ts'
s=open(p).read()
i=s.index('  merge(')
s=s[:i]+'''  /** The auto-merge kind, when the machinery may merge this head on its own; throws when that is unreadable. */
  vouched(pull: OpenPull): string | undefined;
  /** Carries the provenance status to the head made by merging the base in; why not, else undefined. */
  carryProvenance(pull: OpenPull, kind: string, head: string): string | undefined;
'''+s[i:]
open(p,'w').write(s)
p='src/entrypoints/machinery/lib/merge-queue-ports.ts'
sub(p,'    merge: (number, head) => {','''    vouched: () => undefined,
    carryProvenance: () => "not implemented",
    merge: (number, head) => {''')
p='src/entrypoints/machinery/patrol-turns.ts'
sub(p,'{ number, state: "open", head, branch, base, body },','{ number, state: "open", head, branch, base, body, authoredByBot: true, intoDefaultBranch: false },')
