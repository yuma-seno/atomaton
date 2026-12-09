# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 774 | 6.3% | 202 | 5,108 | 14 | 13.3 |
| Last 30 days | 1,574 | 8.3% | 225 | 5,108 | 14 | 13.3 |
| Last year | 2,244 | 7.4% | 242 | 10,246 | 15 | 14.9 |
| All time | 2,244 | 7.4% | 242 | 10,246 | 15 | 14.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,079 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

385 sessions.

**Ran to an end without a report:** 107 of 356 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**862,439,092 tokens** over 347 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,455,662 | 5,224,807 | 21,326,450 | 35,882,108 | 862,439,092 |
| messages per session | 116 | 263 | 458 | 598 | 53,606 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 143 | 37.1% |
| `atomaton` | 119 | 30.9% |
| `engineer` | 118 | 30.6% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,131 | 208 | 164 | 2.1% |
| `read` | 7,220 | 53 | 10 | 0.7% |
| `grep` | 3,291 | 22 | 10 | 0.7% |
| `edit` | 2,019 | 52 | 0 | 2.6% |
| `load_skill` | 453 | 0 | 0 | 0% |
| `get_check_runs` | 368 | 12 | 0 | 3.3% |
| `get_issue_comments` | 368 | 1 | 1 | 0.3% |
| `fetch` | 346 | 17 | 0 | 4.9% |
| `get_pr` | 340 | 0 | 2 | 0% |
| `get_issue` | 305 | 0 | 2 | 0% |
| `check_merge_readiness` | 303 | 4 | 0 | 1.3% |
| `commit_and_push` | 242 | 11 | 0 | 4.5% |
| `get_branch` | 233 | 0 | 0 | 0% |
| `get_pr_diff` | 193 | 0 | 0 | 0% |
| `write` | 188 | 2 | 0 | 1.1% |
| `list` | 176 | 0 | 0 | 0% |
| `get_pr_reviews` | 167 | 0 | 0 | 0% |
| `glob` | 165 | 0 | 0 | 0% |
| `create_pr` | 162 | 9 | 0 | 5.6% |
| `merge_pr` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 114 | 2 | 0 | 1.8% |
| `search_code` | 102 | 0 | 2 | 0% |
| `list_pr_review_comments` | 95 | 0 | 0 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `update_pr` | 87 | 9 | 0 | 10.3% |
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
| `other` | 7,124 | 70.3% |
| `search` | 1,097 | 10.8% |
| `edit` | 924 | 9.1% |
| `verify` | 538 | 5.3% |
| `open` | 448 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 252 | 55.6% |
| `japanese` | 186 | 41.1% |
| `invariant-shape` | 8 | 1.8% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |

## Last 30 days

719 sessions.

**Ran to an end without a report:** 205 of 682 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,504,407,144 tokens** over 670 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 668 of 670 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,040,204 | 12,751,838 | 35,882,108 | 1,504,407,144 |
| messages per session | 113 | 257 | 397 | 598 | 97,516 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 277 | 38.5% |
| `engineer` | 229 | 31.8% |
| `atomaton` | 206 | 28.7% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,202 | 389 | 285 | 2.1% |
| `read` | 12,761 | 96 | 11 | 0.8% |
| `grep` | 6,672 | 72 | 20 | 1.1% |
| `edit` | 3,600 | 90 | 0 | 2.5% |
| `fetch` | 1,110 | 85 | 0 | 7.7% |
| `load_skill` | 908 | 0 | 0 | 0% |
| `get_issue_comments` | 673 | 1 | 1 | 0.1% |
| `get_check_runs` | 672 | 24 | 0 | 3.6% |
| `get_pr` | 656 | 1 | 2 | 0.2% |
| `get_issue` | 587 | 1 | 2 | 0.2% |
| `list` | 531 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 518 | 4 | 0 | 0.8% |
| `commit_and_push` | 463 | 26 | 0 | 5.6% |
| `glob` | 431 | 0 | 0 | 0% |
| `get_branch` | 397 | 0 | 0 | 0% |
| `write` | 395 | 6 | 0 | 1.5% |
| `create_pr` | 348 | 45 | 0 | 12.9% |
| `get_pr_reviews` | 313 | 0 | 0 | 0% |
| `get_pr_diff` | 309 | 0 | 0 | 0% |
| `request_close_issue` | 234 | 3 | 0 | 1.3% |
| `merge_pr` | 215 | 0 | 0 | 0% |
| `search_code` | 200 | 0 | 2 | 0% |
| `search_issues` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 180 | 0 | 0 | 0% |
| `create_sub_issue` | 98 | 3 | 0 | 3.1% |
| `update_pr` | 94 | 10 | 0 | 10.6% |
| `list_prs` | 92 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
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
| `other` | 13,305 | 73.1% |
| `edit` | 1,717 | 9.4% |
| `search` | 1,706 | 9.4% |
| `open` | 750 | 4.1% |
| `verify` | 724 | 4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 452 | 49.8% |
| `japanese` | 362 | 39.9% |
| `project/conventions` | 35 | 3.9% |
| `writing/japanese` | 27 | 3% |
| `web-search` | 10 | 1.1% |
| `invariant-shape` | 8 | 0.9% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

989 sessions.

**Ran to an end without a report:** 257 of 942 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,471,576,774 tokens** over 1,016 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,014 of 1,016 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,307,949 | 5,246,133 | 20,308,488 | 73,718,100 | 2,471,576,774 |
| messages per session | 115 | 280 | 482 | 731 | 142,418 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 386 | 39% |
| `engineer` | 316 | 32% |
| `atomaton` | 280 | 28.3% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,346 | 534 | 393 | 2.1% |
| `read` | 18,073 | 124 | 11 | 0.7% |
| `grep` | 10,594 | 175 | 37 | 1.7% |
| `edit` | 5,639 | 124 | 0 | 2.2% |
| `fetch` | 1,870 | 141 | 0 | 7.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 996 | 1 | 11 | 0.1% |
| `get_check_runs` | 979 | 36 | 0 | 3.7% |
| `get_pr` | 965 | 10 | 2 | 1% |
| `load_skill` | 941 | 9 | 0 | 1% |
| `get_issue` | 923 | 15 | 7 | 1.6% |
| `list` | 855 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 704 | 4 | 0 | 0.6% |
| `glob` | 692 | 1 | 1 | 0.1% |
| `commit_and_push` | 636 | 35 | 0 | 5.5% |
| `get_branch` | 585 | 0 | 0 | 0% |
| `write` | 574 | 8 | 0 | 1.4% |
| `create_pr` | 496 | 91 | 0 | 18.3% |
| `get_pr_diff` | 433 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 381 | 0 | 0 | 0% |
| `request_close_issue` | 326 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 276 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 232 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 118 | 3 | 0 | 2.5% |
| `update_pr` | 94 | 10 | 0 | 10.6% |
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
| `other` | 18,987 | 74.9% |
| `edit` | 2,251 | 8.9% |
| `search` | 2,189 | 8.6% |
| `verify` | 961 | 3.8% |
| `open` | 958 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 452 | 39.3% |
| `japanese` | 362 | 31.5% |
| `project/conventions` | 241 | 20.9% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,064 sessions.

**Ran to an end without a report:** 257 of 942 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 75 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,471,576,774 tokens** over 1,016 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,014 of 1,016 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,307,949 | 5,246,133 | 20,308,488 | 73,718,100 | 2,471,576,774 |
| messages per session | 109 | 275 | 463 | 731 | 142,732 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 395 | 37.1% |
| `engineer` | 364 | 34.2% |
| `atomaton` | 298 | 28% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,346 | 534 | 393 | 2.1% |
| `read` | 18,073 | 124 | 11 | 0.7% |
| `grep` | 10,594 | 175 | 37 | 1.7% |
| `edit` | 5,639 | 124 | 0 | 2.2% |
| `fetch` | 1,870 | 141 | 0 | 7.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 996 | 1 | 11 | 0.1% |
| `get_check_runs` | 979 | 36 | 0 | 3.7% |
| `get_pr` | 965 | 10 | 2 | 1% |
| `load_skill` | 941 | 9 | 0 | 1% |
| `get_issue` | 923 | 15 | 7 | 1.6% |
| `list` | 855 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 704 | 4 | 0 | 0.6% |
| `glob` | 692 | 1 | 1 | 0.1% |
| `commit_and_push` | 636 | 35 | 0 | 5.5% |
| `get_branch` | 585 | 0 | 0 | 0% |
| `write` | 574 | 8 | 0 | 1.4% |
| `create_pr` | 496 | 91 | 0 | 18.3% |
| `get_pr_diff` | 433 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 381 | 0 | 0 | 0% |
| `request_close_issue` | 326 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 276 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 232 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 118 | 3 | 0 | 2.5% |
| `update_pr` | 94 | 10 | 0 | 10.6% |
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
| `other` | 18,987 | 74.9% |
| `edit` | 2,251 | 8.9% |
| `search` | 2,189 | 8.6% |
| `verify` | 961 | 3.8% |
| `open` | 958 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 452 | 39.3% |
| `japanese` | 362 | 31.5% |
| `project/conventions` | 241 | 20.9% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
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
