p = 'entrypoints/machinery/lib/validation-failure.ts'
s = open(p).read()
a = s.index('  const head = readHead(repo, number);\n')
b = s.index('  // A parked turn keeps its claim open')
s = s[:a] + '''  const read = readNodeSnapshot(repo, Number(number));
  // Asked of REST when the one GraphQL read failed: a refusal that names no head releases no
  // hold, and the patrol would start the same validation again.
  const head = read.read ? read.found.head : readHead(repo, number);
  const standing = standNode(read, Date.now());
  // Waiting on CI is not the machinery's to keep here: this run was the CI being waited on.
  // An unreadable node, a closed pull request and a machine turn each leave it, and the
  // reason is still written.
  const handsBack =
    read.read &&
    read.found.open &&
    standing.kind === "settled" &&
    !(standing.turn.holder === "machine" && standing.turn.on !== "checks");
''' + s[b:]
s = s.replace('(standing.readable ? standing.openClaim?.ask : undefined) ?? (Number(ask) || undefined)',
  '(read.read ? openAsk(repo, number, read.found.thread) : undefined) ?? (Number(ask) || undefined)')
s = s.replace('projectTurnLabels(standing, "giving-back")', 'projectTurnLabels(undefined, "giving-back")')
s = s.replace('function readHead(', '''/** The ask of the claim still open on this thread, read from the comments already in hand. */
function openAsk(repo: string, number: string, comments: NodeRead["thread"]): number | undefined {
  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(repo, number, () => comments),
    stopRequested: (body) => STOP_TAG.hasProse(body),
  });
  return standing.readable ? standing.openClaim?.ask : undefined;
}

function readHead(''')
s = s.replace('import { readNodeSnapshot }', 'import { readNodeSnapshot, type NodeRead }')
s = s.replace('import { VALIDATION_REFUSED_TAG,', 'import { STOP_TAG, VALIDATION_REFUSED_TAG,')
open(p, 'w').write(s)
