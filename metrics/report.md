# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 750 | 6.5% | 201 | 4,828 | 14 | 13.3 |
| Last 30 days | 1,548 | 8.5% | 222 | 5,064 | 14 | 13.3 |
| Last year | 2,218 | 7.4% | 241 | 10,246 | 14 | 14.9 |
| All time | 2,218 | 7.4% | 241 | 10,246 | 14 | 14.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,053 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

370 sessions.

**Ran to an end without a report:** 102 of 341 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**806,092,209 tokens** over 338 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,399,663 | 5,109,166 | 21,326,450 | 35,882,108 | 806,092,209 |
| messages per session | 113 | 253 | 458 | 598 | 50,466 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 137 | 37% |
| `atomaton` | 115 | 31.1% |
| `engineer` | 113 | 30.5% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,294 | 197 | 157 | 2.1% |
| `read` | 6,894 | 52 | 10 | 0.8% |
| `grep` | 3,119 | 22 | 10 | 0.7% |
| `edit` | 1,900 | 45 | 0 | 2.4% |
| `load_skill` | 441 | 0 | 0 | 0% |
| `get_check_runs` | 366 | 13 | 0 | 3.6% |
| `get_issue_comments` | 361 | 1 | 1 | 0.3% |
| `fetch` | 343 | 17 | 0 | 5% |
| `get_pr` | 327 | 0 | 2 | 0% |
| `get_issue` | 303 | 0 | 2 | 0% |
| `check_merge_readiness` | 296 | 4 | 0 | 1.4% |
| `commit_and_push` | 229 | 9 | 0 | 3.9% |
| `get_branch` | 227 | 0 | 0 | 0% |
| `get_pr_diff` | 187 | 0 | 0 | 0% |
| `list` | 172 | 0 | 0 | 0% |
| `write` | 169 | 2 | 0 | 1.2% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `glob` | 161 | 0 | 0 | 0% |
| `create_pr` | 153 | 8 | 0 | 5.2% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `request_close_issue` | 111 | 2 | 0 | 1.8% |
| `search_code` | 102 | 0 | 2 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `update_pr` | 82 | 7 | 0 | 8.5% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `list_prs` | 47 | 0 | 3 | 0% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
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
| `other` | 6,523 | 70.2% |
| `search` | 1,073 | 11.5% |
| `edit` | 796 | 8.6% |
| `verify` | 462 | 5% |
| `open` | 440 | 4.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 247 | 56% |
| `japanese` | 181 | 41% |
| `invariant-shape` | 6 | 1.4% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |

## Last 30 days

702 sessions.

**Ran to an end without a report:** 199 of 665 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,447,532,170 tokens** over 660 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 658 of 660 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 4,889,268 | 12,751,838 | 35,882,108 | 1,447,532,170 |
| messages per session | 112 | 252 | 397 | 598 | 94,218 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 270 | 38.5% |
| `engineer` | 223 | 31.8% |
| `atomaton` | 202 | 28.8% |
| `architect` | 6 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,326 | 377 | 278 | 2.2% |
| `read` | 12,415 | 95 | 11 | 0.8% |
| `grep` | 6,497 | 72 | 20 | 1.1% |
| `edit` | 3,479 | 83 | 0 | 2.4% |
| `fetch` | 1,107 | 85 | 0 | 7.7% |
| `load_skill` | 893 | 0 | 0 | 0% |
| `get_check_runs` | 666 | 24 | 0 | 3.6% |
| `get_issue_comments` | 663 | 1 | 1 | 0.2% |
| `get_pr` | 640 | 1 | 2 | 0.2% |
| `get_issue` | 584 | 1 | 2 | 0.2% |
| `list` | 527 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 510 | 4 | 0 | 0.8% |
| `commit_and_push` | 449 | 24 | 0 | 5.3% |
| `glob` | 427 | 0 | 0 | 0% |
| `get_branch` | 391 | 0 | 0 | 0% |
| `write` | 376 | 6 | 0 | 1.6% |
| `create_pr` | 338 | 44 | 0 | 13% |
| `get_pr_reviews` | 306 | 0 | 0 | 0% |
| `get_pr_diff` | 302 | 0 | 0 | 0% |
| `request_close_issue` | 230 | 3 | 0 | 1.3% |
| `merge_pr` | 212 | 0 | 0 | 0% |
| `search_code` | 200 | 0 | 2 | 0% |
| `search_issues` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 175 | 0 | 0 | 0% |
| `create_sub_issue` | 98 | 3 | 0 | 3.1% |
| `list_prs` | 92 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
| `update_pr` | 89 | 8 | 0 | 9% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `merge_base_into_branch` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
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
| `other` | 12,665 | 73.1% |
| `search` | 1,682 | 9.7% |
| `edit` | 1,589 | 9.2% |
| `open` | 742 | 4.3% |
| `verify` | 648 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 446 | 49.9% |
| `japanese` | 355 | 39.8% |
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

972 sessions.

**Ran to an end without a report:** 251 of 925 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,414,701,800 tokens** over 1,006 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,004 of 1,006 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,300,539 | 5,175,119 | 20,308,488 | 73,718,100 | 2,414,701,800 |
| messages per session | 114 | 276 | 482 | 731 | 139,120 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 379 | 39% |
| `engineer` | 310 | 31.9% |
| `atomaton` | 276 | 28.4% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,470 | 522 | 386 | 2.1% |
| `read` | 17,727 | 123 | 11 | 0.7% |
| `grep` | 10,419 | 175 | 37 | 1.7% |
| `edit` | 5,518 | 117 | 0 | 2.1% |
| `fetch` | 1,867 | 141 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 986 | 1 | 11 | 0.1% |
| `get_check_runs` | 973 | 36 | 0 | 3.7% |
| `get_pr` | 949 | 10 | 2 | 1.1% |
| `load_skill` | 926 | 9 | 0 | 1% |
| `get_issue` | 920 | 15 | 7 | 1.6% |
| `list` | 851 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 696 | 4 | 0 | 0.6% |
| `glob` | 688 | 1 | 1 | 0.1% |
| `commit_and_push` | 622 | 33 | 0 | 5.3% |
| `get_branch` | 579 | 0 | 0 | 0% |
| `write` | 555 | 8 | 0 | 1.4% |
| `create_pr` | 486 | 90 | 0 | 18.5% |
| `get_pr_diff` | 426 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 374 | 0 | 0 | 0% |
| `request_close_issue` | 322 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 273 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 227 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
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
| `merge_base_into_branch` | 56 | 2 | 0 | 3.6% |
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
| `other` | 18,347 | 75% |
| `search` | 2,165 | 8.8% |
| `edit` | 2,123 | 8.7% |
| `open` | 950 | 3.9% |
| `verify` | 885 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 446 | 39.3% |
| `japanese` | 355 | 31.3% |
| `project/conventions` | 241 | 21.2% |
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

1,045 sessions.

**Ran to an end without a report:** 251 of 925 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 73 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,414,701,800 tokens** over 1,006 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,004 of 1,006 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,300,539 | 5,175,119 | 20,308,488 | 73,718,100 | 2,414,701,800 |
| messages per session | 108 | 269 | 463 | 731 | 139,426 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 386 | 36.9% |
| `engineer` | 358 | 34.3% |
| `atomaton` | 294 | 28.1% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,470 | 522 | 386 | 2.1% |
| `read` | 17,727 | 123 | 11 | 0.7% |
| `grep` | 10,419 | 175 | 37 | 1.7% |
| `edit` | 5,518 | 117 | 0 | 2.1% |
| `fetch` | 1,867 | 141 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 986 | 1 | 11 | 0.1% |
| `get_check_runs` | 973 | 36 | 0 | 3.7% |
| `get_pr` | 949 | 10 | 2 | 1.1% |
| `load_skill` | 926 | 9 | 0 | 1% |
| `get_issue` | 920 | 15 | 7 | 1.6% |
| `list` | 851 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 696 | 4 | 0 | 0.6% |
| `glob` | 688 | 1 | 1 | 0.1% |
| `commit_and_push` | 622 | 33 | 0 | 5.3% |
| `get_branch` | 579 | 0 | 0 | 0% |
| `write` | 555 | 8 | 0 | 1.4% |
| `create_pr` | 486 | 90 | 0 | 18.5% |
| `get_pr_diff` | 426 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 374 | 0 | 0 | 0% |
| `request_close_issue` | 322 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 273 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 227 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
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
| `merge_base_into_branch` | 56 | 2 | 0 | 3.6% |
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
| `other` | 18,347 | 75% |
| `search` | 2,165 | 8.8% |
| `edit` | 2,123 | 8.7% |
| `open` | 950 | 3.9% |
| `verify` | 885 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 446 | 39.3% |
| `japanese` | 355 | 31.3% |
| `project/conventions` | 241 | 21.2% |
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
