# Glossary

The words the pages and the threads share, one line each. Each means what the code
means by it: a page that uses one of them for something else is wrong, and this list
is where to check.

## The unit of work

- **node** — one issue or one pull request: the thing a turn advances.
- **turn** — one agent advancing one node. The unit the thread's endings describe.
- **run** — one execution of an agent on one node, started for one ask and identified by a run id. A re-run keeps the run id; a fresh dispatch gets a new one.
- **ball**, or **holder** — whose turn it is: the machinery's, an agent's, or a person's. One of the three always holds it, and there is no fourth.

## Where a turn goes, and why

Every word for a turn moving says two things: **where** the node's turn went — an
agent, the machinery (`machine` in `thread.ts`), or a person — and **why** it moved.
Said that way the words stop being synonyms for each other, and a situation nobody has
thought of yet arrives as a row rather than as a fourth name for hand-over.

The same fact is spelled three times over, at three moments, so this is the one place
the three layers are held against each other:

- `Ending` — the domain's word for how a turn ended, in `turn.ts`.
- `atomaton:ended` — the verb on the comment the thread carries, written by
  `ending.ts`.
- `TurnEvent` — what the walk over a thread's comments folds one comment into, in
  `thread.ts`.

| Destination | Why the turn moved | `Ending` | `atomaton:ended` | `TurnEvent` |
| --- | --- | --- | --- | --- |
| an agent | a run was asked for, and nothing has ended yet | — | — | `asked` |
| an agent | it named the next agent, and that agent runs on this same node | `handed-off` | `handoff` | `handed-off` |
| the machinery | a tool started work under this node and ended the session before the run could report | — | `launched` | `waiting` |
| the machinery | a sub-issue or pull request is still open under this node; the wait is read off the links, not off this comment | `parked` | `done` | `returned` |
| the machinery | the head's required checks had not landed, so the validation the ending armed calls the agent again | `awaiting-checks` | `done` with `when=checks@<head>` | `waiting` |
| a person | the run did not complete, so nothing below it is known | `failed` | `done` | `returned` |
| a person | the repetition breaker cut it off, and the turn can be asked again | `looped` | `limit` | `returned` |
| a person | a person asked it to stop | `stopped` | `stopped` | `returned` |
| a person | it reached the limit set on this run | `spent` | `limit` | `returned` |
| a person | the chain reached its own limit, so the successor it named was refused rather than started | `chain-over` | `refused` | `returned` |
| a person | it ran to an ordinary end and said nothing | `no-report` | `done` | `returned` |
| a person | it is done, it said so, and nothing follows | `finished` | `done` | `returned` |
| a person | no run ever claimed the ask, so the request is back with whoever asked | — | `atomaton:handover=wrapped-up` | `wrapped-up` |

There are ten endings, five `atomaton:ended` verbs and five `TurnEvent`s, and the
layers are not the same length because each is asked a different question.

The tag's verbs are the narrowest: each records how the run ended, not which ceiling
or which failure it was — that is the comment's sentence. So several endings share a
verb. `handoff` says a named agent holds the node; `refused` says the successor the
ending promised will not come; and `done`, `limit` and `stopped` say the run is over.
`done` does not say who holds the node: a wait on a commit's checks or on an awaited
issue is written beside it (`when=checks@<head>`, `awaits=`), and a wait on children is
read off the node's links. Of the three only `stopped` is resumed automatically,
because a stop is an interruption while a spent budget and an ordinary end are not.
`limit` and `done` stay different words for the person reading the thread — what ran
out, or that nothing did — even though no reader tells them apart.

`launched` is not one of those five: no ending writes it. The tools that start work
under a node write it (`launch_sub_agent`, and `create_pr` on the issue), because
the session ends there with no comment from the run. Threads written earlier hold
`waiting` in the same places, and in others; it reads only as "the run ended".

Three rows carry nothing in the ending column, and none is an omission. `launched` is
explained above. Nothing has
ended when a run is only asked for, so `asked` has no ending and no tag. And the
`wrapped-up` record moves the turn without a turn ever ending, so it is written in its
own tag (`atomaton:handover=wrapped-up`) rather than in `atomaton:ended`. The
machinery's hold marker (`atomaton:hold=validation`) folds to `asked` for the same
reason: it records that the machinery started a validation, and a verdict takes it up.
The hold is not a request. Where an agent is named for after CI, the comment that
carries the hold also carries a `done` ending (`to=agent when=checks@<head>`).

A turn that hands back hands back to a person even when a run it started elsewhere is
still coming — `finished` with `continues`, and the same on the endings above it. The
run is real and it is not on this node, which is why `continues` is a signal beside
the ending rather than a word of its own.

## Getting the turn, and passing it

- **ask** — the request a run is started for: a person's command, a marker the machinery posts before dispatching, or the body of a new issue.
- **claim** — the line a run writes at start naming the ask it took, by ask id and run id. It is how the thread says that an agent holds the ball.
- **handover** — the machinery putting an ask down and a run taking it up: destination an agent, because this node's work needs one. Three states: `unclaimed` (the machinery holds the ball, and a run may still arrive), `claimed` (an agent does), and `wrapped-up` (a person does, because the run that was to take it never did).
- **handoff** — destination an agent, because the work continues on this node: the turn names the agent that runs next here, and the `handed-off` ending and event are the record of it. The word also names the other thing `handoff.ts` decides — who concludes a pull request's PARENT node once the pull request has delivered (its origin agent, or the machinery when nobody is named) — and that is a different node's conclusion, not this node's turn.
- **handed-off** — the ending and the thread event that a handoff leaves: destination an agent, because the work continues on this node.
- **handback** — destination a person, because nothing is running and nothing is queued: the labels go to waiting-for-person and a notice says what stopped. The judgment behind it re-reads the thread first, so a handback decided on a read that has gone stale writes nothing.

## How a turn ended

"Ending" is the row of the table above: the word on the turn-ending comment, plus the
agent it named to go next if it named one. Every ending answers the ask the turn
claimed, and the table above is the whole of it.

The words easiest to confuse are kept apart even where they share a tag, because a
person goes and looks at a different thing for each: `spent` is this run reaching the
limit set on it, `looped` is the repetition breaker, `chain-over` is a chain of runs
going on too long without getting anywhere — which is what refuses the successor the
run named — and `stopped` is a person deciding to stop. `no-report` is a different
sentence again: an ordinary end with nothing said, which is not the same as
`finished`.
