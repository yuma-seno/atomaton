# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 771 | 6.4% | 260 | 4,828 | 16 | 14.3 |
| Last 30 days | 1,436 | 8.8% | 227 | 5,064 | 14 | 13.5 |
| Last year | 2,103 | 7.6% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,103 | 7.6% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,943 |
| `failed` | 126 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

390 sessions.

**Ran to an end without a report:** 107 of 362 sessions whose last run the core recorded as `completed` — 29.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**805,535,938 tokens** over 338 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,448,559 | 5,062,615 | 21,326,450 | 35,882,108 | 805,535,938 |
| messages per session | 110 | 247 | 458 | 598 | 52,095 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 143 | 36.7% |
| `atomaton` | 128 | 32.8% |
| `engineer` | 116 | 29.7% |
| `architect` | 3 | 0.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,366 | 192 | 156 | 2% |
| `read` | 7,282 | 68 | 10 | 0.9% |
| `grep` | 3,285 | 32 | 12 | 1% |
| `edit` | 2,051 | 44 | 0 | 2.1% |
| `load_skill` | 478 | 0 | 0 | 0% |
| `fetch` | 406 | 21 | 0 | 5.2% |
| `get_check_runs` | 370 | 14 | 0 | 3.8% |
| `get_issue_comments` | 362 | 1 | 1 | 0.3% |
| `get_issue` | 330 | 0 | 2 | 0% |
| `get_pr` | 323 | 0 | 2 | 0% |
| `check_merge_readiness` | 276 | 4 | 0 | 1.4% |
| `list` | 244 | 0 | 0 | 0% |
| `get_branch` | 242 | 0 | 0 | 0% |
| `commit_and_push` | 229 | 12 | 0 | 5.2% |
| `glob` | 199 | 0 | 0 | 0% |
| `write` | 187 | 2 | 0 | 1.1% |
| `get_pr_diff` | 171 | 0 | 0 | 0% |
| `get_pr_reviews` | 167 | 0 | 0 | 0% |
| `create_pr` | 162 | 9 | 0 | 5.6% |
| `merge_pr` | 119 | 0 | 0 | 0% |
| `search_issues` | 119 | 0 | 0 | 0% |
| `request_close_issue` | 118 | 1 | 0 | 0.8% |
| `list_pr_review_comments` | 94 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `update_pr` | 68 | 8 | 0 | 11.8% |
| `create_sub_issue` | 62 | 3 | 0 | 4.8% |
| `list_prs` | 49 | 0 | 4 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 7 | 0 | 23.3% |
| `delegate` | 22 | 1 | 0 | 4.5% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,599 | 70.5% |
| `search` | 1,090 | 11.6% |
| `edit` | 754 | 8.1% |
| `open` | 466 | 5% |
| `verify` | 457 | 4.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 273 | 57.1% |
| `japanese` | 192 | 40.2% |
| `invariant-shape` | 5 | 1% |
| `web-search` | 4 | 0.8% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

655 sessions.

**Ran to an end without a report:** 183 of 620 sessions whose last run the core recorded as `completed` — 29.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,326,082,056 tokens** over 610 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 608 of 610 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 4,959,291 | 12,578,255 | 35,882,108 | 1,326,082,056 |
| messages per session | 111 | 252 | 398 | 598 | 87,529 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 255 | 38.9% |
| `engineer` | 204 | 31.1% |
| `atomaton` | 191 | 29.2% |
| `architect` | 4 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,929 | 347 | 264 | 2.2% |
| `read` | 11,525 | 96 | 11 | 0.8% |
| `grep` | 6,130 | 70 | 20 | 1.1% |
| `edit` | 3,319 | 79 | 0 | 2.4% |
| `fetch` | 1,080 | 85 | 0 | 7.9% |
| `load_skill` | 839 | 0 | 0 | 0% |
| `get_check_runs` | 634 | 23 | 0 | 3.6% |
| `get_issue_comments` | 610 | 1 | 1 | 0.2% |
| `get_pr` | 593 | 1 | 2 | 0.2% |
| `get_issue` | 555 | 1 | 2 | 0.2% |
| `list` | 510 | 5 | 0 | 1% |
| `check_merge_readiness` | 468 | 4 | 0 | 0.9% |
| `glob` | 422 | 0 | 0 | 0% |
| `commit_and_push` | 417 | 24 | 0 | 5.8% |
| `get_branch` | 375 | 0 | 0 | 0% |
| `write` | 340 | 6 | 0 | 1.8% |
| `create_pr` | 320 | 43 | 0 | 13.4% |
| `get_pr_reviews` | 291 | 0 | 0 | 0% |
| `get_pr_diff` | 273 | 0 | 0 | 0% |
| `request_close_issue` | 218 | 2 | 0 | 0.9% |
| `merge_pr` | 200 | 0 | 0 | 0% |
| `search_code` | 185 | 0 | 2 | 0% |
| `search_issues` | 185 | 0 | 0 | 0% |
| `list_pr_review_comments` | 168 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `create_sub_issue` | 89 | 3 | 0 | 3.4% |
| `search_remote_code` | 83 | 28 | 0 | 33.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `delegate_large` | 21 | 1 | 0 | 4.8% |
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
| `other` | 11,533 | 72.4% |
| `search` | 1,615 | 10.1% |
| `edit` | 1,428 | 9% |
| `open` | 727 | 4.6% |
| `verify` | 626 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 421 | 50.2% |
| `japanese` | 324 | 38.6% |
| `project/conventions` | 37 | 4.4% |
| `writing/japanese` | 29 | 3.5% |
| `web-search` | 9 | 1.1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

923 sessions.

**Ran to an end without a report:** 235 of 878 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,293,046,315 tokens** over 955 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 953 of 955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,230,846 | 21,326,450 | 73,718,100 | 2,293,046,315 |
| messages per session | 113 | 276 | 482 | 731 | 131,942 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 363 | 39.3% |
| `engineer` | 290 | 31.4% |
| `atomaton` | 265 | 28.7% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,944 | 488 | 368 | 2.1% |
| `read` | 16,798 | 123 | 11 | 0.7% |
| `grep` | 10,014 | 171 | 37 | 1.7% |
| `edit` | 5,335 | 111 | 0 | 2.1% |
| `fetch` | 1,834 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 937 | 35 | 0 | 3.7% |
| `get_issue_comments` | 928 | 1 | 11 | 0.1% |
| `get_pr` | 900 | 10 | 2 | 1.1% |
| `get_issue` | 888 | 15 | 7 | 1.7% |
| `load_skill` | 868 | 9 | 0 | 1% |
| `list` | 834 | 8 | 0 | 1% |
| `glob` | 680 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 652 | 4 | 0 | 0.6% |
| `commit_and_push` | 588 | 33 | 0 | 5.6% |
| `get_branch` | 563 | 0 | 0 | 0% |
| `write` | 518 | 8 | 0 | 1.5% |
| `create_pr` | 466 | 89 | 0 | 19.1% |
| `get_pr_diff` | 395 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 357 | 0 | 0 | 0% |
| `request_close_issue` | 309 | 3 | 0 | 1% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 259 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 218 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 109 | 3 | 0 | 2.8% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 75 | 2 | 0 | 2.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 59 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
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
| `other` | 17,104 | 74.5% |
| `search` | 2,098 | 9.1% |
| `edit` | 1,944 | 8.5% |
| `open` | 935 | 4.1% |
| `verify` | 863 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 421 | 39.1% |
| `japanese` | 324 | 30.1% |
| `project/conventions` | 241 | 22.4% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

981 sessions.

**Ran to an end without a report:** 235 of 878 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 58 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,293,046,315 tokens** over 955 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 953 of 955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,230,846 | 21,326,450 | 73,718,100 | 2,293,046,315 |
| messages per session | 108 | 269 | 482 | 731 | 132,191 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 370 | 37.7% |
| `engineer` | 326 | 33.2% |
| `atomaton` | 280 | 28.5% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,944 | 488 | 368 | 2.1% |
| `read` | 16,798 | 123 | 11 | 0.7% |
| `grep` | 10,014 | 171 | 37 | 1.7% |
| `edit` | 5,335 | 111 | 0 | 2.1% |
| `fetch` | 1,834 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 937 | 35 | 0 | 3.7% |
| `get_issue_comments` | 928 | 1 | 11 | 0.1% |
| `get_pr` | 900 | 10 | 2 | 1.1% |
| `get_issue` | 888 | 15 | 7 | 1.7% |
| `load_skill` | 868 | 9 | 0 | 1% |
| `list` | 834 | 8 | 0 | 1% |
| `glob` | 680 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 652 | 4 | 0 | 0.6% |
| `commit_and_push` | 588 | 33 | 0 | 5.6% |
| `get_branch` | 563 | 0 | 0 | 0% |
| `write` | 518 | 8 | 0 | 1.5% |
| `create_pr` | 466 | 89 | 0 | 19.1% |
| `get_pr_diff` | 395 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 357 | 0 | 0 | 0% |
| `request_close_issue` | 309 | 3 | 0 | 1% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 259 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 218 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 109 | 3 | 0 | 2.8% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 75 | 2 | 0 | 2.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 59 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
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
| `other` | 17,104 | 74.5% |
| `search` | 2,098 | 9.1% |
| `edit` | 1,944 | 8.5% |
| `open` | 935 | 4.1% |
| `verify` | 863 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 421 | 39.1% |
| `japanese` | 324 | 30.1% |
| `project/conventions` | 241 | 22.4% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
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
| 2026-12-08 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-08 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
