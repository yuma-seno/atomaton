# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 745 | 6.6% | 200 | 4,828 | 14 | 13.3 |
| Last 30 days | 1,543 | 8.5% | 222 | 5,064 | 14 | 13.3 |
| Last year | 2,213 | 7.5% | 241 | 10,246 | 14 | 14.9 |
| All time | 2,213 | 7.5% | 241 | 10,246 | 14 | 14.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,048 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

366 sessions.

**Ran to an end without a report:** 100 of 337 sessions whose last run the core recorded as `completed` — 29.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**800,325,506 tokens** over 335 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,379,249 | 5,109,166 | 21,326,450 | 35,882,108 | 800,325,506 |
| messages per session | 113 | 252 | 458 | 598 | 49,852 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 135 | 36.9% |
| `atomaton` | 115 | 31.4% |
| `engineer` | 111 | 30.3% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,141 | 194 | 155 | 2.1% |
| `read` | 6,812 | 52 | 10 | 0.8% |
| `grep` | 3,078 | 22 | 10 | 0.7% |
| `edit` | 1,891 | 45 | 0 | 2.4% |
| `load_skill` | 437 | 0 | 0 | 0% |
| `get_check_runs` | 364 | 13 | 0 | 3.6% |
| `get_issue_comments` | 356 | 1 | 1 | 0.3% |
| `fetch` | 343 | 17 | 0 | 5% |
| `get_pr` | 323 | 0 | 2 | 0% |
| `get_issue` | 300 | 0 | 2 | 0% |
| `check_merge_readiness` | 294 | 4 | 0 | 1.4% |
| `commit_and_push` | 227 | 9 | 0 | 4% |
| `get_branch` | 226 | 0 | 0 | 0% |
| `get_pr_diff` | 184 | 0 | 0 | 0% |
| `list` | 172 | 0 | 0 | 0% |
| `write` | 161 | 2 | 0 | 1.2% |
| `glob` | 160 | 0 | 0 | 0% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `create_pr` | 151 | 8 | 0 | 5.3% |
| `merge_pr` | 115 | 0 | 0 | 0% |
| `request_close_issue` | 111 | 2 | 0 | 1.8% |
| `search_code` | 102 | 0 | 2 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `update_pr` | 82 | 7 | 0 | 8.5% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `list_prs` | 46 | 0 | 3 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `search_remote_code` | 31 | 3 | 0 | 9.7% |
| `delegate` | 22 | 1 | 0 | 4.5% |
| `delegate_large` | 18 | 2 | 0 | 11.1% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `list_issues` | 12 | 1 | 0 | 8.3% |
| `create_root_issue` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,391 | 69.9% |
| `search` | 1,073 | 11.7% |
| `edit` | 775 | 8.5% |
| `verify` | 462 | 5.1% |
| `open` | 440 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 245 | 56.1% |
| `japanese` | 179 | 41% |
| `invariant-shape` | 6 | 1.4% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |

## Last 30 days

698 sessions.

**Ran to an end without a report:** 197 of 661 sessions whose last run the core recorded as `completed` — 29.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,441,765,467 tokens** over 657 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 655 of 657 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 4,889,268 | 12,751,838 | 35,882,108 | 1,441,765,467 |
| messages per session | 112 | 252 | 398 | 598 | 93,604 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 268 | 38.4% |
| `engineer` | 221 | 31.7% |
| `atomaton` | 202 | 28.9% |
| `architect` | 6 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,173 | 374 | 276 | 2.2% |
| `read` | 12,333 | 95 | 11 | 0.8% |
| `grep` | 6,456 | 72 | 20 | 1.1% |
| `edit` | 3,470 | 83 | 0 | 2.4% |
| `fetch` | 1,107 | 85 | 0 | 7.7% |
| `load_skill` | 889 | 0 | 0 | 0% |
| `get_check_runs` | 664 | 24 | 0 | 3.6% |
| `get_issue_comments` | 658 | 1 | 1 | 0.2% |
| `get_pr` | 636 | 1 | 2 | 0.2% |
| `get_issue` | 581 | 1 | 2 | 0.2% |
| `list` | 527 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 508 | 4 | 0 | 0.8% |
| `commit_and_push` | 447 | 24 | 0 | 5.4% |
| `glob` | 426 | 0 | 0 | 0% |
| `get_branch` | 390 | 0 | 0 | 0% |
| `write` | 368 | 6 | 0 | 1.6% |
| `create_pr` | 336 | 44 | 0 | 13.1% |
| `get_pr_reviews` | 304 | 0 | 0 | 0% |
| `get_pr_diff` | 299 | 0 | 0 | 0% |
| `request_close_issue` | 230 | 3 | 0 | 1.3% |
| `merge_pr` | 211 | 0 | 0 | 0% |
| `search_code` | 200 | 0 | 2 | 0% |
| `search_issues` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 173 | 0 | 0 | 0% |
| `create_sub_issue` | 98 | 3 | 0 | 3.1% |
| `list_prs` | 91 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
| `update_pr` | 89 | 8 | 0 | 9% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 51 | 2 | 0 | 3.9% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 34 | 1 | 0 | 2.9% |
| `delegate_large` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 12,533 | 73% |
| `search` | 1,682 | 9.8% |
| `edit` | 1,568 | 9.1% |
| `open` | 742 | 4.3% |
| `verify` | 648 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 444 | 49.9% |
| `japanese` | 353 | 39.7% |
| `project/conventions` | 35 | 3.9% |
| `writing/japanese` | 27 | 3% |
| `web-search` | 10 | 1.1% |
| `invariant-shape` | 6 | 0.7% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

968 sessions.

**Ran to an end without a report:** 249 of 921 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,408,935,097 tokens** over 1,003 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,001 of 1,003 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,175,119 | 20,308,488 | 73,718,100 | 2,408,935,097 |
| messages per session | 114 | 277 | 482 | 731 | 138,506 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 377 | 38.9% |
| `engineer` | 308 | 31.8% |
| `atomaton` | 276 | 28.5% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,317 | 519 | 384 | 2.1% |
| `read` | 17,645 | 123 | 11 | 0.7% |
| `grep` | 10,378 | 175 | 37 | 1.7% |
| `edit` | 5,509 | 117 | 0 | 2.1% |
| `fetch` | 1,867 | 141 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 981 | 1 | 11 | 0.1% |
| `get_check_runs` | 971 | 36 | 0 | 3.7% |
| `get_pr` | 945 | 10 | 2 | 1.1% |
| `load_skill` | 922 | 9 | 0 | 1% |
| `get_issue` | 917 | 15 | 7 | 1.6% |
| `list` | 851 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 694 | 4 | 0 | 0.6% |
| `glob` | 687 | 1 | 1 | 0.1% |
| `commit_and_push` | 620 | 33 | 0 | 5.3% |
| `get_branch` | 578 | 0 | 0 | 0% |
| `write` | 547 | 8 | 0 | 1.5% |
| `create_pr` | 484 | 90 | 0 | 18.6% |
| `get_pr_diff` | 423 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 372 | 0 | 0 | 0% |
| `request_close_issue` | 322 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 272 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 225 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 150 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 118 | 3 | 0 | 2.5% |
| `update_pr` | 89 | 8 | 0 | 9% |
| `launch_sub_agent` | 79 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 62 | 1 | 0 | 1.6% |
| `merge_base_into_branch` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 33 | 2 | 0 | 6.1% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 18,215 | 74.9% |
| `search` | 2,165 | 8.9% |
| `edit` | 2,102 | 8.6% |
| `open` | 950 | 3.9% |
| `verify` | 885 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 444 | 39.2% |
| `japanese` | 353 | 31.2% |
| `project/conventions` | 241 | 21.3% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `invariant-shape` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,040 sessions.

**Ran to an end without a report:** 249 of 921 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 72 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,408,935,097 tokens** over 1,003 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,001 of 1,003 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,175,119 | 20,308,488 | 73,718,100 | 2,408,935,097 |
| messages per session | 108 | 269 | 463 | 731 | 138,809 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 384 | 36.9% |
| `engineer` | 356 | 34.2% |
| `atomaton` | 293 | 28.2% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,317 | 519 | 384 | 2.1% |
| `read` | 17,645 | 123 | 11 | 0.7% |
| `grep` | 10,378 | 175 | 37 | 1.7% |
| `edit` | 5,509 | 117 | 0 | 2.1% |
| `fetch` | 1,867 | 141 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 981 | 1 | 11 | 0.1% |
| `get_check_runs` | 971 | 36 | 0 | 3.7% |
| `get_pr` | 945 | 10 | 2 | 1.1% |
| `load_skill` | 922 | 9 | 0 | 1% |
| `get_issue` | 917 | 15 | 7 | 1.6% |
| `list` | 851 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 694 | 4 | 0 | 0.6% |
| `glob` | 687 | 1 | 1 | 0.1% |
| `commit_and_push` | 620 | 33 | 0 | 5.3% |
| `get_branch` | 578 | 0 | 0 | 0% |
| `write` | 547 | 8 | 0 | 1.5% |
| `create_pr` | 484 | 90 | 0 | 18.6% |
| `get_pr_diff` | 423 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 372 | 0 | 0 | 0% |
| `request_close_issue` | 322 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 272 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 225 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 150 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 118 | 3 | 0 | 2.5% |
| `update_pr` | 89 | 8 | 0 | 9% |
| `launch_sub_agent` | 79 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 62 | 1 | 0 | 1.6% |
| `merge_base_into_branch` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 33 | 2 | 0 | 6.1% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 18,215 | 74.9% |
| `search` | 2,165 | 8.9% |
| `edit` | 2,102 | 8.6% |
| `open` | 950 | 3.9% |
| `verify` | 885 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 444 | 39.2% |
| `japanese` | 353 | 31.2% |
| `project/conventions` | 241 | 21.3% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `invariant-shape` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-09 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-09 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
