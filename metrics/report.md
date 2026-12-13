# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,010 | 3.2% | 163 | 5,108 | 13 | 11.8 |
| Last 30 days | 2,115 | 5.5% | 191 | 5,108 | 13 | 12.3 |
| Last year | 2,844 | 5.9% | 215 | 10,246 | 14 | 13.9 |
| All time | 2,844 | 5.9% | 215 | 10,246 | 14 | 13.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,676 |
| `failed` | 133 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

433 sessions.

**Ran to an end without a report:** 134 of 411 sessions whose last run the core recorded as `completed` — 32.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**988,146,289 tokens** over 430 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,230,830 | 4,609,976 | 22,942,755 | 35,882,108 | 988,146,289 |
| messages per session | 116 | 259 | 346 | 445 | 59,106 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 147 | 33.9% |
| `engineer` | 145 | 33.5% |
| `atomaton` | 135 | 31.2% |
| `architect` | 5 | 1.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,963 | 265 | 156 | 2.2% |
| `read` | 7,323 | 46 | 2 | 0.6% |
| `grep` | 3,676 | 37 | 6 | 1% |
| `edit` | 1,963 | 47 | 0 | 2.4% |
| `load_skill` | 461 | 0 | 0 | 0% |
| `fetch` | 448 | 46 | 0 | 10.3% |
| `get_issue_comments` | 409 | 0 | 0 | 0% |
| `get_check_runs` | 399 | 18 | 0 | 4.5% |
| `get_pr` | 385 | 0 | 0 | 0% |
| `check_merge_readiness` | 341 | 5 | 0 | 1.5% |
| `get_issue` | 305 | 0 | 0 | 0% |
| `commit_and_push` | 289 | 17 | 0 | 5.9% |
| `get_pr_diff` | 226 | 0 | 0 | 0% |
| `get_branch` | 212 | 4 | 0 | 1.9% |
| `write` | 197 | 4 | 0 | 2% |
| `create_pr` | 181 | 11 | 0 | 6.1% |
| `get_pr_reviews` | 177 | 0 | 0 | 0% |
| `merge_pr` | 134 | 2 | 0 | 1.5% |
| `request_close_issue` | 134 | 3 | 0 | 2.2% |
| `glob` | 133 | 0 | 1 | 0% |
| `list` | 120 | 0 | 0 | 0% |
| `search_code` | 110 | 0 | 0 | 0% |
| `update_pr` | 106 | 8 | 0 | 7.5% |
| `list_pr_review_comments` | 97 | 0 | 0 | 0% |
| `search_issues` | 97 | 0 | 0 | 0% |
| `create_sub_issue` | 65 | 2 | 0 | 3.1% |
| `launch_sub_agent` | 31 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `delegate` | 28 | 1 | 0 | 3.6% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `search_remote_code` | 28 | 6 | 0 | 21.4% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,558 | 71.5% |
| `edit` | 1,253 | 10.5% |
| `search` | 1,124 | 9.4% |
| `open` | 522 | 4.4% |
| `verify` | 506 | 4.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 248 | 53.8% |
| `japanese` | 197 | 42.7% |
| `invariant-shape` | 7 | 1.5% |
| `web-search` | 5 | 1.1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

934 sessions.

**Ran to an end without a report:** 276 of 898 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,959,335,225 tokens** over 913 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 911 of 913 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,227,988 | 4,721,294 | 13,863,651 | 35,882,108 | 1,959,335,225 |
| messages per session | 114 | 252 | 394 | 598 | 125,382 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 351 | 37.6% |
| `engineer` | 302 | 32.3% |
| `atomaton` | 271 | 29% |
| `architect` | 8 | 0.9% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,725 | 516 | 349 | 2.2% |
| `read` | 16,110 | 121 | 11 | 0.8% |
| `grep` | 8,322 | 91 | 21 | 1.1% |
| `edit` | 4,557 | 110 | 0 | 2.4% |
| `fetch` | 1,262 | 119 | 0 | 9.4% |
| `load_skill` | 1,124 | 0 | 0 | 0% |
| `get_check_runs` | 895 | 34 | 0 | 3.8% |
| `get_issue_comments` | 891 | 1 | 1 | 0.1% |
| `get_pr` | 862 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 725 | 9 | 0 | 1.2% |
| `get_issue` | 718 | 1 | 2 | 0.1% |
| `commit_and_push` | 615 | 35 | 0 | 5.7% |
| `list` | 574 | 3 | 0 | 0.5% |
| `get_branch` | 504 | 4 | 0 | 0.8% |
| `glob` | 494 | 0 | 1 | 0% |
| `write` | 467 | 8 | 0 | 1.7% |
| `create_pr` | 433 | 46 | 0 | 10.6% |
| `get_pr_diff` | 423 | 0 | 0 | 0% |
| `get_pr_reviews` | 407 | 0 | 0 | 0% |
| `request_close_issue` | 308 | 4 | 0 | 1.3% |
| `merge_pr` | 290 | 2 | 0 | 0.7% |
| `search_issues` | 249 | 0 | 0 | 0% |
| `search_code` | 240 | 0 | 2 | 0% |
| `list_pr_review_comments` | 229 | 0 | 0 | 0% |
| `update_pr` | 162 | 12 | 0 | 7.4% |
| `create_sub_issue` | 124 | 5 | 0 | 4% |
| `list_prs` | 108 | 0 | 4 | 0% |
| `search_remote_code` | 104 | 32 | 0 | 30.8% |
| `merge_base_into_branch` | 71 | 4 | 0 | 5.6% |
| `launch_sub_agent` | 67 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `delegate` | 48 | 2 | 0 | 4.2% |
| `create_root_issue` | 44 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 27 | 2 | 0 | 7.4% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 10 | 5 | 0 | 50% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 17,363 | 73.2% |
| `edit` | 2,302 | 9.7% |
| `search` | 2,180 | 9.2% |
| `open` | 945 | 4% |
| `verify` | 935 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 576 | 51.2% |
| `japanese` | 465 | 41.4% |
| `project/conventions` | 28 | 2.5% |
| `writing/japanese` | 18 | 1.6% |
| `web-search` | 13 | 1.2% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 4 | 0.4% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,214 sessions.

**Ran to an end without a report:** 328 of 1,167 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,974,036,663 tokens** over 1,276 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,274 of 1,276 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,067,507 | 20,635,167 | 73,718,100 | 2,974,036,663 |
| messages per session | 115 | 275 | 458 | 731 | 172,699 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 465 | 38.3% |
| `engineer` | 392 | 32.3% |
| `atomaton` | 347 | 28.6% |
| `architect` | 8 | 0.7% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,284 | 668 | 463 | 2.1% |
| `read` | 21,710 | 149 | 11 | 0.7% |
| `grep` | 12,568 | 199 | 38 | 1.6% |
| `edit` | 6,608 | 144 | 0 | 2.2% |
| `fetch` | 2,127 | 178 | 0 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,218 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,216 | 46 | 0 | 3.8% |
| `get_pr` | 1,187 | 10 | 2 | 0.8% |
| `load_skill` | 1,175 | 9 | 0 | 0.8% |
| `get_issue` | 1,063 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 918 | 9 | 0 | 1% |
| `list` | 907 | 8 | 0 | 0.9% |
| `commit_and_push` | 800 | 44 | 0 | 5.5% |
| `glob` | 773 | 1 | 2 | 0.1% |
| `get_branch` | 694 | 4 | 0 | 0.6% |
| `write` | 654 | 10 | 0 | 1.5% |
| `create_pr` | 595 | 99 | 0 | 16.6% |
| `get_pr_diff` | 553 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 479 | 0 | 0 | 0% |
| `request_close_issue` | 405 | 5 | 0 | 1.2% |
| `search_issues` | 374 | 0 | 3 | 0% |
| `merge_pr` | 352 | 2 | 0 | 0.6% |
| `search_code` | 287 | 0 | 2 | 0% |
| `list_pr_review_comments` | 284 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 167 | 0 | 4 | 0% |
| `update_pr` | 162 | 12 | 0 | 7.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 145 | 44 | 0 | 30.3% |
| `create_sub_issue` | 144 | 5 | 0 | 3.5% |
| `launch_sub_agent` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `delegate` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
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
| `other` | 23,347 | 74.6% |
| `edit` | 2,897 | 9.3% |
| `search` | 2,684 | 8.6% |
| `open` | 1,184 | 3.8% |
| `verify` | 1,172 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 576 | 41.6% |
| `japanese` | 465 | 33.6% |
| `project/conventions` | 241 | 17.4% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,307 sessions.

**Ran to an end without a report:** 328 of 1,167 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 93 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,974,036,663 tokens** over 1,276 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,274 of 1,276 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,067,507 | 20,635,167 | 73,718,100 | 2,974,036,663 |
| messages per session | 109 | 268 | 450 | 731 | 173,113 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 474 | 36.3% |
| `engineer` | 456 | 34.9% |
| `atomaton` | 367 | 28.1% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,284 | 668 | 463 | 2.1% |
| `read` | 21,710 | 149 | 11 | 0.7% |
| `grep` | 12,568 | 199 | 38 | 1.6% |
| `edit` | 6,608 | 144 | 0 | 2.2% |
| `fetch` | 2,127 | 178 | 0 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,218 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,216 | 46 | 0 | 3.8% |
| `get_pr` | 1,187 | 10 | 2 | 0.8% |
| `load_skill` | 1,175 | 9 | 0 | 0.8% |
| `get_issue` | 1,063 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 918 | 9 | 0 | 1% |
| `list` | 907 | 8 | 0 | 0.9% |
| `commit_and_push` | 800 | 44 | 0 | 5.5% |
| `glob` | 773 | 1 | 2 | 0.1% |
| `get_branch` | 694 | 4 | 0 | 0.6% |
| `write` | 654 | 10 | 0 | 1.5% |
| `create_pr` | 595 | 99 | 0 | 16.6% |
| `get_pr_diff` | 553 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 479 | 0 | 0 | 0% |
| `request_close_issue` | 405 | 5 | 0 | 1.2% |
| `search_issues` | 374 | 0 | 3 | 0% |
| `merge_pr` | 352 | 2 | 0 | 0.6% |
| `search_code` | 287 | 0 | 2 | 0% |
| `list_pr_review_comments` | 284 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 167 | 0 | 4 | 0% |
| `update_pr` | 162 | 12 | 0 | 7.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 145 | 44 | 0 | 30.3% |
| `create_sub_issue` | 144 | 5 | 0 | 3.5% |
| `launch_sub_agent` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `delegate` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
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
| `other` | 23,347 | 74.6% |
| `edit` | 2,897 | 9.3% |
| `search` | 2,684 | 8.6% |
| `open` | 1,184 | 3.8% |
| `verify` | 1,172 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 576 | 41.6% |
| `japanese` | 465 | 33.6% |
| `project/conventions` | 241 | 17.4% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-13 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-13 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-13 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
