# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 839 | 4.2% | 180 | 5,108 | 14 | 12.1 |
| Last 30 days | 1,962 | 6.8% | 207 | 5,108 | 14 | 12.7 |
| Last year | 2,632 | 6.3% | 228 | 10,246 | 14 | 14.0 |
| All time | 2,632 | 6.3% | 228 | 10,246 | 14 | 14.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,465 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

378 sessions.

**Ran to an end without a report:** 120 of 356 sessions whose last run the core recorded as `completed` — 33.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**830,802,217 tokens** over 365 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,609,976 | 22,942,755 | 35,882,108 | 830,802,217 |
| messages per session | 115 | 256 | 337 | 403 | 50,720 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 130 | 34.4% |
| `reviewer` | 128 | 33.9% |
| `atomaton` | 115 | 30.4% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,110 | 209 | 125 | 2.1% |
| `read` | 6,525 | 43 | 2 | 0.7% |
| `grep` | 3,170 | 26 | 6 | 0.8% |
| `edit` | 1,698 | 36 | 0 | 2.1% |
| `load_skill` | 424 | 0 | 0 | 0% |
| `get_check_runs` | 352 | 18 | 0 | 5.1% |
| `get_pr` | 330 | 0 | 0 | 0% |
| `fetch` | 314 | 27 | 0 | 8.6% |
| `get_issue_comments` | 299 | 0 | 0 | 0% |
| `check_merge_readiness` | 291 | 5 | 0 | 1.7% |
| `commit_and_push` | 258 | 16 | 0 | 6.2% |
| `get_issue` | 253 | 0 | 0 | 0% |
| `get_pr_diff` | 196 | 0 | 0 | 0% |
| `get_branch` | 188 | 4 | 0 | 2.1% |
| `write` | 174 | 3 | 0 | 1.7% |
| `create_pr` | 168 | 13 | 0 | 7.7% |
| `get_pr_reviews` | 158 | 0 | 0 | 0% |
| `glob` | 122 | 0 | 1 | 0% |
| `request_close_issue` | 120 | 2 | 0 | 1.7% |
| `merge_pr` | 119 | 2 | 0 | 1.7% |
| `list` | 118 | 0 | 0 | 0% |
| `search_code` | 97 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `delegate` | 23 | 0 | 0 | 0% |
| `search_remote_code` | 18 | 4 | 0 | 22.2% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,355 | 72.7% |
| `edit` | 1,043 | 10.3% |
| `search` | 873 | 8.6% |
| `open` | 420 | 4.2% |
| `verify` | 419 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 232 | 54.7% |
| `japanese` | 179 | 42.2% |
| `invariant-shape` | 7 | 1.7% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

869 sessions.

**Ran to an end without a report:** 256 of 832 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,822,972,571 tokens** over 846 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 844 of 846 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,889,268 | 12,751,838 | 35,882,108 | 1,822,972,571 |
| messages per session | 114 | 253 | 394 | 598 | 117,133 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 329 | 37.9% |
| `engineer` | 285 | 32.8% |
| `atomaton` | 246 | 28.3% |
| `architect` | 8 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,952 | 463 | 321 | 2.1% |
| `read` | 15,253 | 112 | 11 | 0.7% |
| `grep` | 7,988 | 85 | 21 | 1.1% |
| `edit` | 4,185 | 97 | 0 | 2.3% |
| `fetch` | 1,231 | 103 | 0 | 8.4% |
| `load_skill` | 1,077 | 0 | 0 | 0% |
| `get_check_runs` | 849 | 34 | 0 | 4% |
| `get_pr` | 806 | 1 | 2 | 0.1% |
| `get_issue_comments` | 770 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 670 | 9 | 0 | 1.3% |
| `get_issue` | 664 | 1 | 2 | 0.2% |
| `commit_and_push` | 583 | 34 | 0 | 5.8% |
| `list` | 569 | 5 | 0 | 0.9% |
| `glob` | 487 | 0 | 1 | 0% |
| `get_branch` | 475 | 4 | 0 | 0.8% |
| `write` | 440 | 7 | 0 | 1.6% |
| `create_pr` | 424 | 53 | 0 | 12.5% |
| `get_pr_diff` | 389 | 0 | 0 | 0% |
| `get_pr_reviews` | 384 | 0 | 0 | 0% |
| `request_close_issue` | 292 | 3 | 0 | 1% |
| `merge_pr` | 270 | 2 | 0 | 0.7% |
| `search_issues` | 237 | 0 | 0 | 0% |
| `search_code` | 230 | 0 | 2 | 0% |
| `list_pr_review_comments` | 219 | 0 | 0 | 0% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `create_sub_issue` | 111 | 3 | 0 | 2.7% |
| `list_prs` | 107 | 0 | 4 | 0% |
| `search_remote_code` | 93 | 30 | 0 | 32.3% |
| `merge_base_into_branch` | 69 | 4 | 0 | 5.8% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 43 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 24 | 2 | 0 | 8.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 16,257 | 74.1% |
| `edit` | 2,120 | 9.7% |
| `search` | 1,912 | 8.7% |
| `open` | 848 | 3.9% |
| `verify` | 815 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 543 | 50.4% |
| `japanese` | 436 | 40.5% |
| `project/conventions` | 35 | 3.2% |
| `writing/japanese` | 27 | 2.5% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,139 sessions.

**Ran to an end without a report:** 308 of 1,092 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,790,142,201 tokens** over 1,192 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,190 of 1,192 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,141,427 | 20,308,488 | 73,718,100 | 2,790,142,201 |
| messages per session | 115 | 275 | 459 | 731 | 162,035 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 438 | 38.5% |
| `engineer` | 372 | 32.7% |
| `atomaton` | 320 | 28.1% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,096 | 608 | 429 | 2.1% |
| `read` | 20,565 | 140 | 11 | 0.7% |
| `grep` | 11,910 | 188 | 38 | 1.6% |
| `edit` | 6,224 | 131 | 0 | 2.1% |
| `fetch` | 1,991 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,156 | 46 | 0 | 4% |
| `get_pr` | 1,115 | 10 | 2 | 0.9% |
| `load_skill` | 1,110 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,093 | 1 | 11 | 0.1% |
| `get_issue` | 1,000 | 15 | 7 | 1.5% |
| `list` | 893 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 856 | 9 | 0 | 1.1% |
| `commit_and_push` | 756 | 43 | 0 | 5.7% |
| `glob` | 748 | 1 | 2 | 0.1% |
| `get_branch` | 663 | 4 | 0 | 0.6% |
| `write` | 619 | 9 | 0 | 1.5% |
| `create_pr` | 572 | 99 | 0 | 17.3% |
| `get_pr_diff` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 452 | 0 | 0 | 0% |
| `request_close_issue` | 384 | 4 | 0 | 1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 331 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 271 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 134 | 42 | 0 | 31.3% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 21,939 | 75.4% |
| `edit` | 2,654 | 9.1% |
| `search` | 2,395 | 8.2% |
| `open` | 1,056 | 3.6% |
| `verify` | 1,052 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 543 | 41.1% |
| `japanese` | 436 | 33% |
| `project/conventions` | 241 | 18.3% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,228 sessions.

**Ran to an end without a report:** 308 of 1,092 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 89 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,790,142,201 tokens** over 1,192 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,190 of 1,192 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,141,427 | 20,308,488 | 73,718,100 | 2,790,142,201 |
| messages per session | 109 | 268 | 458 | 731 | 162,428 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 447 | 36.4% |
| `engineer` | 432 | 35.2% |
| `atomaton` | 340 | 27.7% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,096 | 608 | 429 | 2.1% |
| `read` | 20,565 | 140 | 11 | 0.7% |
| `grep` | 11,910 | 188 | 38 | 1.6% |
| `edit` | 6,224 | 131 | 0 | 2.1% |
| `fetch` | 1,991 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,156 | 46 | 0 | 4% |
| `get_pr` | 1,115 | 10 | 2 | 0.9% |
| `load_skill` | 1,110 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,093 | 1 | 11 | 0.1% |
| `get_issue` | 1,000 | 15 | 7 | 1.5% |
| `list` | 893 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 856 | 9 | 0 | 1.1% |
| `commit_and_push` | 756 | 43 | 0 | 5.7% |
| `glob` | 748 | 1 | 2 | 0.1% |
| `get_branch` | 663 | 4 | 0 | 0.6% |
| `write` | 619 | 9 | 0 | 1.5% |
| `create_pr` | 572 | 99 | 0 | 17.3% |
| `get_pr_diff` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 452 | 0 | 0 | 0% |
| `request_close_issue` | 384 | 4 | 0 | 1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 331 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 271 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 134 | 42 | 0 | 31.3% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 21,939 | 75.4% |
| `edit` | 2,654 | 9.1% |
| `search` | 2,395 | 8.2% |
| `open` | 1,056 | 3.6% |
| `verify` | 1,052 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 543 | 41.1% |
| `japanese` | 436 | 33% |
| `project/conventions` | 241 | 18.3% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-12 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-12 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-12 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
