# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,063 | 2.2% | 149 | 5,108 | 14 | 11.0 |
| Last 30 days | 2,298 | 5.6% | 187 | 5,108 | 14 | 12.2 |
| Last year | 3,054 | 5.9% | 213 | 10,246 | 14 | 13.8 |
| All time | 3,054 | 5.9% | 213 | 10,246 | 14 | 13.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,873 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

448 sessions.

**Ran to an end without a report:** 153 of 439 sessions whose last run the core recorded as `completed` — 34.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,040,438,691 tokens** over 460 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,472 | 4,739,375 | 21,326,450 | 35,882,108 | 1,040,438,691 |
| messages per session | 127 | 259 | 337 | 523 | 62,865 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 170 | 37.9% |
| `reviewer` | 153 | 34.2% |
| `atomaton` | 115 | 25.7% |
| `architect` | 7 | 1.6% |
| `designer` | 3 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,489 | 280 | 155 | 2.1% |
| `read` | 7,308 | 47 | 5 | 0.6% |
| `grep` | 3,623 | 39 | 4 | 1.1% |
| `edit` | 1,984 | 50 | 0 | 2.5% |
| `fetch` | 505 | 52 | 1 | 10.3% |
| `load_skill` | 467 | 0 | 0 | 0% |
| `get_pr` | 426 | 3 | 0 | 0.7% |
| `get_issue_comments` | 418 | 0 | 0 | 0% |
| `get_check_runs` | 402 | 14 | 0 | 3.5% |
| `check_merge_readiness` | 348 | 6 | 0 | 1.7% |
| `commit_and_push` | 341 | 29 | 0 | 8.5% |
| `get_issue` | 302 | 0 | 0 | 0% |
| `write` | 288 | 2 | 0 | 0.7% |
| `get_pr_diff` | 234 | 1 | 0 | 0.4% |
| `create_pr` | 208 | 11 | 0 | 5.3% |
| `get_branch` | 199 | 4 | 0 | 2% |
| `get_pr_reviews` | 187 | 0 | 0 | 0% |
| `glob` | 152 | 0 | 1 | 0% |
| `request_close_issue` | 141 | 2 | 0 | 1.4% |
| `list` | 133 | 1 | 0 | 0.8% |
| `merge_pr` | 130 | 2 | 0 | 1.5% |
| `update_pr` | 127 | 10 | 0 | 7.9% |
| `list_pr_review_comments` | 106 | 0 | 0 | 0% |
| `search_issues` | 99 | 0 | 0 | 0% |
| `search_code` | 83 | 0 | 0 | 0% |
| `create_sub_issue` | 77 | 2 | 0 | 2.6% |
| `launch_sub_agent` | 38 | 1 | 0 | 2.6% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `delegate` | 28 | 1 | 0 | 3.6% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `search_remote_code` | 27 | 4 | 0 | 14.8% |
| `delegate_large` | 15 | 2 | 0 | 13.3% |
| `publish_draft` | 12 | 0 | 0 | 0% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,047 | 74.5% |
| `edit` | 1,533 | 11.4% |
| `search` | 999 | 7.4% |
| `open` | 480 | 3.6% |
| `verify` | 430 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 244 | 52.2% |
| `japanese` | 203 | 43.5% |
| `invariant-shape` | 8 | 1.7% |
| `web-search` | 5 | 1.1% |
| `environment` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `reference-repos` | 1 | 0.2% |

## Last 30 days

1,024 sessions.

**Ran to an end without a report:** 314 of 983 sessions whose last run the core recorded as `completed` — 31.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,111,457,428 tokens** over 987 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,259,162 | 4,527,281 | 16,096,532 | 35,882,108 | 2,111,457,428 |
| messages per session | 115 | 251 | 376 | 598 | 137,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 377 | 36.8% |
| `engineer` | 348 | 34% |
| `atomaton` | 285 | 27.8% |
| `architect` | 10 | 1% |
| `designer` | 4 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,020 | 577 | 385 | 2.1% |
| `read` | 17,216 | 132 | 14 | 0.8% |
| `grep` | 8,583 | 96 | 20 | 1.1% |
| `edit` | 4,880 | 118 | 0 | 2.4% |
| `fetch` | 1,282 | 94 | 1 | 7.3% |
| `load_skill` | 1,206 | 0 | 0 | 0% |
| `get_check_runs` | 963 | 36 | 0 | 3.7% |
| `get_issue_comments` | 960 | 1 | 1 | 0.1% |
| `get_pr` | 946 | 4 | 2 | 0.4% |
| `get_issue` | 785 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 771 | 10 | 0 | 1.3% |
| `commit_and_push` | 702 | 51 | 0 | 7.3% |
| `list` | 586 | 4 | 0 | 0.7% |
| `write` | 583 | 8 | 0 | 1.4% |
| `get_branch` | 534 | 4 | 0 | 0.7% |
| `glob` | 512 | 0 | 1 | 0% |
| `create_pr` | 483 | 45 | 0 | 9.3% |
| `get_pr_diff` | 467 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 441 | 0 | 0 | 0% |
| `request_close_issue` | 338 | 4 | 0 | 1.2% |
| `merge_pr` | 311 | 2 | 0 | 0.6% |
| `search_issues` | 260 | 0 | 0 | 0% |
| `search_code` | 250 | 0 | 2 | 0% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `update_pr` | 186 | 14 | 0 | 7.5% |
| `create_sub_issue` | 143 | 5 | 0 | 3.5% |
| `list_prs` | 114 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 31 | 0 | 29% |
| `launch_sub_agent` | 80 | 1 | 0 | 1.3% |
| `merge_base_into_branch` | 72 | 4 | 0 | 5.6% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `delegate` | 52 | 2 | 0 | 3.8% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_large` | 30 | 3 | 0 | 10% |
| `render` | 21 | 0 | 0 | 0% |
| `publish_draft` | 20 | 5 | 0 | 25% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 19,836 | 73.4% |
| `edit` | 2,712 | 10% |
| `search` | 2,411 | 8.9% |
| `open` | 1,081 | 4% |
| `verify` | 980 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 632 | 52.4% |
| `japanese` | 501 | 41.5% |
| `project/conventions` | 22 | 1.8% |
| `web-search` | 14 | 1.2% |
| `invariant-shape` | 13 | 1.1% |
| `writing/japanese` | 9 | 0.7% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,314 sessions.

**Ran to an end without a report:** 366 of 1,262 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,195,206,043 tokens** over 1,368 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,366 of 1,368 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,062,615 | 20,635,167 | 73,718,100 | 3,195,206,043 |
| messages per session | 117 | 269 | 458 | 731 | 186,790 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 498 | 37.9% |
| `engineer` | 440 | 33.5% |
| `atomaton` | 362 | 27.5% |
| `architect` | 10 | 0.8% |
| `designer` | 4 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,772 | 737 | 499 | 2.1% |
| `read` | 23,130 | 162 | 14 | 0.7% |
| `grep` | 13,210 | 206 | 39 | 1.6% |
| `edit` | 6,984 | 153 | 0 | 2.2% |
| `fetch` | 2,275 | 192 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,301 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,292 | 48 | 0 | 3.7% |
| `get_pr` | 1,281 | 13 | 2 | 1% |
| `load_skill` | 1,274 | 9 | 0 | 0.7% |
| `get_issue` | 1,135 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 973 | 10 | 0 | 1% |
| `list` | 936 | 9 | 0 | 1% |
| `commit_and_push` | 891 | 60 | 0 | 6.7% |
| `glob` | 812 | 1 | 2 | 0.1% |
| `write` | 777 | 10 | 0 | 1.3% |
| `get_branch` | 730 | 4 | 0 | 0.5% |
| `create_pr` | 648 | 100 | 0 | 15.4% |
| `get_pr_diff` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 520 | 0 | 0 | 0% |
| `request_close_issue` | 436 | 5 | 0 | 1.1% |
| `search_issues` | 390 | 0 | 3 | 0% |
| `merge_pr` | 374 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 309 | 0 | 0 | 0% |
| `search_code` | 300 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 186 | 14 | 0 | 7.5% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `create_sub_issue` | 163 | 5 | 0 | 3.1% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 105 | 3 | 0 | 2.9% |
| `delegate` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 80 | 0 | 0 | 0% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `publish_draft` | 29 | 5 | 0 | 17.2% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 25,990 | 74.7% |
| `edit` | 3,329 | 9.6% |
| `search` | 2,915 | 8.4% |
| `open` | 1,320 | 3.8% |
| `verify` | 1,218 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 632 | 42.6% |
| `japanese` | 501 | 33.8% |
| `project/conventions` | 241 | 16.2% |
| `writing/japanese` | 33 | 2.2% |
| `web-search` | 14 | 0.9% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,426 sessions.

**Ran to an end without a report:** 366 of 1,262 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 112 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,195,206,043 tokens** over 1,368 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,366 of 1,368 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,062,615 | 20,635,167 | 73,718,100 | 3,195,206,043 |
| messages per session | 110 | 263 | 450 | 731 | 187,263 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 518 | 36.3% |
| `reviewer` | 507 | 35.6% |
| `atomaton` | 386 | 27.1% |
| `architect` | 10 | 0.7% |
| `designer` | 4 | 0.3% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,772 | 737 | 499 | 2.1% |
| `read` | 23,130 | 162 | 14 | 0.7% |
| `grep` | 13,210 | 206 | 39 | 1.6% |
| `edit` | 6,984 | 153 | 0 | 2.2% |
| `fetch` | 2,275 | 192 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,301 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,292 | 48 | 0 | 3.7% |
| `get_pr` | 1,281 | 13 | 2 | 1% |
| `load_skill` | 1,274 | 9 | 0 | 0.7% |
| `get_issue` | 1,135 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 973 | 10 | 0 | 1% |
| `list` | 936 | 9 | 0 | 1% |
| `commit_and_push` | 891 | 60 | 0 | 6.7% |
| `glob` | 812 | 1 | 2 | 0.1% |
| `write` | 777 | 10 | 0 | 1.3% |
| `get_branch` | 730 | 4 | 0 | 0.5% |
| `create_pr` | 648 | 100 | 0 | 15.4% |
| `get_pr_diff` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 520 | 0 | 0 | 0% |
| `request_close_issue` | 436 | 5 | 0 | 1.1% |
| `search_issues` | 390 | 0 | 3 | 0% |
| `merge_pr` | 374 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 309 | 0 | 0 | 0% |
| `search_code` | 300 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 186 | 14 | 0 | 7.5% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `create_sub_issue` | 163 | 5 | 0 | 3.1% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 105 | 3 | 0 | 2.9% |
| `delegate` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 80 | 0 | 0 | 0% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `publish_draft` | 29 | 5 | 0 | 17.2% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 25,990 | 74.7% |
| `edit` | 3,329 | 9.6% |
| `search` | 2,915 | 8.4% |
| `open` | 1,320 | 3.8% |
| `verify` | 1,218 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 632 | 42.6% |
| `japanese` | 501 | 33.8% |
| `project/conventions` | 241 | 16.2% |
| `writing/japanese` | 33 | 2.2% |
| `web-search` | 14 | 0.9% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-14 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-14 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-14 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
