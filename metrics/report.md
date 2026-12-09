# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 762 | 6.4% | 201 | 4,828 | 14 | 13.2 |
| Last 30 days | 1,561 | 8.4% | 222 | 5,064 | 14 | 13.3 |
| Last year | 2,231 | 7.4% | 240 | 10,246 | 14 | 14.8 |
| All time | 2,231 | 7.4% | 240 | 10,246 | 14 | 14.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,066 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

378 sessions.

**Ran to an end without a report:** 106 of 349 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**828,309,564 tokens** over 342 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,448,559 | 5,109,166 | 21,326,450 | 35,882,108 | 828,309,564 |
| messages per session | 114 | 257 | 458 | 598 | 52,030 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 141 | 37.3% |
| `atomaton` | 116 | 30.7% |
| `engineer` | 116 | 30.7% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,680 | 203 | 161 | 2.1% |
| `read` | 7,075 | 53 | 10 | 0.7% |
| `grep` | 3,218 | 22 | 10 | 0.7% |
| `edit` | 1,940 | 48 | 0 | 2.5% |
| `load_skill` | 449 | 0 | 0 | 0% |
| `get_check_runs` | 370 | 13 | 0 | 3.5% |
| `get_issue_comments` | 365 | 1 | 1 | 0.3% |
| `fetch` | 346 | 17 | 0 | 4.9% |
| `get_pr` | 338 | 0 | 2 | 0% |
| `get_issue` | 306 | 0 | 2 | 0% |
| `check_merge_readiness` | 299 | 4 | 0 | 1.3% |
| `commit_and_push` | 234 | 10 | 0 | 4.3% |
| `get_branch` | 232 | 0 | 0 | 0% |
| `get_pr_diff` | 192 | 0 | 0 | 0% |
| `write` | 182 | 2 | 0 | 1.1% |
| `list` | 175 | 0 | 0 | 0% |
| `get_pr_reviews` | 165 | 0 | 0 | 0% |
| `glob` | 164 | 0 | 0 | 0% |
| `create_pr` | 157 | 8 | 0 | 5.1% |
| `merge_pr` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 115 | 2 | 0 | 1.7% |
| `search_code` | 102 | 0 | 2 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `list_pr_review_comments` | 93 | 0 | 0 | 0% |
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
| `other` | 6,803 | 70.3% |
| `search` | 1,085 | 11.2% |
| `edit` | 858 | 8.9% |
| `verify` | 492 | 5.1% |
| `open` | 442 | 4.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 250 | 55.7% |
| `japanese` | 185 | 41.2% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |

## Last 30 days

711 sessions.

**Ran to an end without a report:** 203 of 674 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,470,277,616 tokens** over 665 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 663 of 665 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,284,387 | 4,959,291 | 12,751,838 | 35,882,108 | 1,470,277,616 |
| messages per session | 112 | 253 | 397 | 598 | 95,832 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 275 | 38.7% |
| `engineer` | 226 | 31.8% |
| `atomaton` | 203 | 28.6% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,712 | 383 | 282 | 2.2% |
| `read` | 12,614 | 96 | 11 | 0.8% |
| `grep` | 6,599 | 72 | 20 | 1.1% |
| `edit` | 3,519 | 86 | 0 | 2.4% |
| `fetch` | 1,110 | 85 | 0 | 7.7% |
| `load_skill` | 903 | 0 | 0 | 0% |
| `get_check_runs` | 670 | 24 | 0 | 3.6% |
| `get_issue_comments` | 668 | 1 | 1 | 0.1% |
| `get_pr` | 652 | 1 | 2 | 0.2% |
| `get_issue` | 587 | 1 | 2 | 0.2% |
| `list` | 530 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 514 | 4 | 0 | 0.8% |
| `commit_and_push` | 454 | 25 | 0 | 5.5% |
| `glob` | 430 | 0 | 0 | 0% |
| `get_branch` | 396 | 0 | 0 | 0% |
| `write` | 389 | 6 | 0 | 1.5% |
| `create_pr` | 342 | 44 | 0 | 12.9% |
| `get_pr_reviews` | 311 | 0 | 0 | 0% |
| `get_pr_diff` | 307 | 0 | 0 | 0% |
| `request_close_issue` | 234 | 3 | 0 | 1.3% |
| `merge_pr` | 215 | 0 | 0 | 0% |
| `search_code` | 200 | 0 | 2 | 0% |
| `search_issues` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 178 | 0 | 0 | 0% |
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
| `other` | 12,945 | 73.1% |
| `search` | 1,694 | 9.6% |
| `edit` | 1,651 | 9.3% |
| `open` | 744 | 4.2% |
| `verify` | 678 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 450 | 49.8% |
| `japanese` | 360 | 39.9% |
| `project/conventions` | 35 | 3.9% |
| `writing/japanese` | 27 | 3% |
| `web-search` | 10 | 1.1% |
| `invariant-shape` | 7 | 0.8% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

981 sessions.

**Ran to an end without a report:** 255 of 934 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,437,447,246 tokens** over 1,011 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,009 of 1,011 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,301,300 | 5,175,119 | 20,308,488 | 73,718,100 | 2,437,447,246 |
| messages per session | 114 | 276 | 482 | 731 | 140,734 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 384 | 39.1% |
| `engineer` | 313 | 31.9% |
| `atomaton` | 277 | 28.2% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,856 | 528 | 390 | 2.1% |
| `read` | 17,926 | 124 | 11 | 0.7% |
| `grep` | 10,521 | 175 | 37 | 1.7% |
| `edit` | 5,558 | 120 | 0 | 2.2% |
| `fetch` | 1,870 | 141 | 0 | 7.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 991 | 1 | 11 | 0.1% |
| `get_check_runs` | 977 | 36 | 0 | 3.7% |
| `get_pr` | 961 | 10 | 2 | 1% |
| `load_skill` | 936 | 9 | 0 | 1% |
| `get_issue` | 923 | 15 | 7 | 1.6% |
| `list` | 854 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 700 | 4 | 0 | 0.6% |
| `glob` | 691 | 1 | 1 | 0.1% |
| `commit_and_push` | 627 | 34 | 0 | 5.4% |
| `get_branch` | 584 | 0 | 0 | 0% |
| `write` | 568 | 8 | 0 | 1.4% |
| `create_pr` | 490 | 90 | 0 | 18.4% |
| `get_pr_diff` | 431 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 379 | 0 | 0 | 0% |
| `request_close_issue` | 326 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 276 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 230 | 0 | 0 | 0% |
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
| `other` | 18,627 | 74.9% |
| `edit` | 2,185 | 8.8% |
| `search` | 2,177 | 8.8% |
| `open` | 952 | 3.8% |
| `verify` | 915 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 450 | 39.3% |
| `japanese` | 360 | 31.4% |
| `project/conventions` | 241 | 21% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `engineering/environment` | 7 | 0.6% |
| `invariant-shape` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,055 sessions.

**Ran to an end without a report:** 255 of 934 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 74 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,437,447,246 tokens** over 1,011 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 1,009 of 1,011 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,301,300 | 5,175,119 | 20,308,488 | 73,718,100 | 2,437,447,246 |
| messages per session | 108 | 272 | 463 | 731 | 141,044 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 392 | 37.2% |
| `engineer` | 361 | 34.2% |
| `atomaton` | 295 | 28% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,856 | 528 | 390 | 2.1% |
| `read` | 17,926 | 124 | 11 | 0.7% |
| `grep` | 10,521 | 175 | 37 | 1.7% |
| `edit` | 5,558 | 120 | 0 | 2.2% |
| `fetch` | 1,870 | 141 | 0 | 7.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 991 | 1 | 11 | 0.1% |
| `get_check_runs` | 977 | 36 | 0 | 3.7% |
| `get_pr` | 961 | 10 | 2 | 1% |
| `load_skill` | 936 | 9 | 0 | 1% |
| `get_issue` | 923 | 15 | 7 | 1.6% |
| `list` | 854 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 700 | 4 | 0 | 0.6% |
| `glob` | 691 | 1 | 1 | 0.1% |
| `commit_and_push` | 627 | 34 | 0 | 5.4% |
| `get_branch` | 584 | 0 | 0 | 0% |
| `write` | 568 | 8 | 0 | 1.4% |
| `create_pr` | 490 | 90 | 0 | 18.4% |
| `get_pr_diff` | 431 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 379 | 0 | 0 | 0% |
| `request_close_issue` | 326 | 4 | 0 | 1.2% |
| `search_issues` | 321 | 0 | 3 | 0% |
| `merge_pr` | 276 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 230 | 0 | 0 | 0% |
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
| `other` | 18,627 | 74.9% |
| `edit` | 2,185 | 8.8% |
| `search` | 2,177 | 8.8% |
| `open` | 952 | 3.8% |
| `verify` | 915 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 450 | 39.3% |
| `japanese` | 360 | 31.4% |
| `project/conventions` | 241 | 21% |
| `writing/japanese` | 33 | 2.9% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 10 | 0.9% |
| `engineering/environment` | 7 | 0.6% |
| `invariant-shape` | 7 | 0.6% |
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
