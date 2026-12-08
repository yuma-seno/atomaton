# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 762 | 6.4% | 265 | 4,828 | 16 | 13.7 |
| Last 30 days | 1,364 | 9.2% | 232 | 5,064 | 14 | 13.6 |
| Last year | 2,021 | 7.8% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,021 | 7.8% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,863 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

382 sessions.

**Ran to an end without a report:** 102 of 355 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**753,810,834 tokens** over 332 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,424,718 | 5,020,062 | 11,772,980 | 30,692,076 | 753,810,834 |
| messages per session | 109 | 241 | 458 | 598 | 50,537 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 143 | 37.4% |
| `atomaton` | 125 | 32.7% |
| `engineer` | 112 | 29.3% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,210 | 198 | 167 | 2.1% |
| `read` | 6,952 | 63 | 9 | 0.9% |
| `grep` | 3,183 | 33 | 10 | 1% |
| `edit` | 1,872 | 39 | 0 | 2.1% |
| `load_skill` | 472 | 0 | 0 | 0% |
| `fetch` | 452 | 31 | 0 | 6.9% |
| `get_check_runs` | 375 | 15 | 0 | 4% |
| `get_issue_comments` | 366 | 1 | 1 | 0.3% |
| `get_pr` | 327 | 0 | 2 | 0% |
| `get_issue` | 318 | 0 | 2 | 0% |
| `check_merge_readiness` | 275 | 4 | 0 | 1.5% |
| `get_branch` | 241 | 0 | 0 | 0% |
| `list` | 238 | 0 | 0 | 0% |
| `commit_and_push` | 228 | 13 | 0 | 5.7% |
| `glob` | 198 | 0 | 0 | 0% |
| `write` | 168 | 2 | 0 | 1.2% |
| `get_pr_diff` | 167 | 0 | 0 | 0% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `create_pr` | 159 | 11 | 0 | 6.9% |
| `search_issues` | 118 | 0 | 0 | 0% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 2 | 0 | 1.7% |
| `search_code` | 91 | 0 | 2 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `update_pr` | 66 | 7 | 0 | 10.6% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 49 | 0 | 4 | 0% |
| `merge_base_into_branch` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 28 | 7 | 0 | 25% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `create_root_issue` | 18 | 1 | 0 | 5.6% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `publish_draft` | 7 | 5 | 0 | 71.4% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,518 | 70.8% |
| `search` | 1,111 | 12.1% |
| `edit` | 709 | 7.7% |
| `open` | 460 | 5% |
| `verify` | 412 | 4.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 56.4% |
| `japanese` | 191 | 40.5% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 5 | 1.1% |
| `pipeline-setup` | 2 | 0.4% |

## Last 30 days

620 sessions.

**Ran to an end without a report:** 169 of 587 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,213,393,976 tokens** over 580 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 578 of 580 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 4,883,044 | 12,553,063 | 30,692,076 | 1,213,393,976 |
| messages per session | 111 | 251 | 398 | 598 | 82,880 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 244 | 39.4% |
| `engineer` | 192 | 31% |
| `atomaton` | 180 | 29% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,110 | 334 | 259 | 2.2% |
| `read` | 10,847 | 90 | 9 | 0.8% |
| `grep` | 5,843 | 66 | 18 | 1.1% |
| `edit` | 3,117 | 75 | 0 | 2.4% |
| `fetch` | 1,030 | 85 | 0 | 8.3% |
| `load_skill` | 804 | 0 | 0 | 0% |
| `get_check_runs` | 621 | 23 | 0 | 3.7% |
| `get_issue_comments` | 591 | 1 | 1 | 0.2% |
| `get_pr` | 570 | 1 | 2 | 0.2% |
| `get_issue` | 525 | 1 | 2 | 0.2% |
| `list` | 489 | 5 | 0 | 1% |
| `check_merge_readiness` | 455 | 4 | 0 | 0.9% |
| `glob` | 406 | 0 | 0 | 0% |
| `commit_and_push` | 398 | 25 | 0 | 6.3% |
| `get_branch` | 363 | 0 | 0 | 0% |
| `write` | 323 | 6 | 0 | 1.9% |
| `create_pr` | 303 | 43 | 0 | 14.2% |
| `get_pr_reviews` | 276 | 0 | 0 | 0% |
| `get_pr_diff` | 258 | 0 | 0 | 0% |
| `request_close_issue` | 210 | 2 | 0 | 1% |
| `merge_pr` | 191 | 0 | 0 | 0% |
| `search_code` | 181 | 0 | 2 | 0% |
| `search_issues` | 177 | 0 | 0 | 0% |
| `list_pr_review_comments` | 157 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 81 | 28 | 0 | 34.6% |
| `update_pr` | 66 | 7 | 0 | 10.6% |
| `delegate_readonly` | 49 | 0 | 0 | 0% |
| `launch_sub_agent` | 48 | 0 | 0 | 0% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 28 | 1 | 0 | 3.6% |
| `sync_branch` | 23 | 6 | 0 | 26.1% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,027 | 73% |
| `search` | 1,505 | 10% |
| `edit` | 1,348 | 8.9% |
| `open` | 665 | 4.4% |
| `verify` | 565 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 398 | 49.5% |
| `japanese` | 306 | 38.1% |
| `project/conventions` | 40 | 5% |
| `writing/japanese` | 33 | 4.1% |
| `web-search` | 9 | 1.1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

885 sessions.

**Ran to an end without a report:** 220 of 842 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,169,198,402 tokens** over 921 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 919 of 921 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,175,119 | 17,629,142 | 73,718,100 | 2,169,198,402 |
| messages per session | 113 | 277 | 528 | 731 | 126,481 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 351 | 39.7% |
| `engineer` | 276 | 31.2% |
| `atomaton` | 254 | 28.7% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,863 | 471 | 359 | 2.2% |
| `read` | 16,081 | 117 | 9 | 0.7% |
| `grep` | 9,693 | 167 | 35 | 1.7% |
| `edit` | 5,096 | 105 | 0 | 2.1% |
| `fetch` | 1,782 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 911 | 35 | 0 | 3.8% |
| `get_issue_comments` | 903 | 1 | 11 | 0.1% |
| `get_pr` | 873 | 10 | 2 | 1.1% |
| `get_issue` | 856 | 15 | 7 | 1.8% |
| `load_skill` | 826 | 9 | 0 | 1.1% |
| `list` | 813 | 8 | 0 | 1% |
| `glob` | 663 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 632 | 4 | 0 | 0.6% |
| `commit_and_push` | 565 | 33 | 0 | 5.8% |
| `get_branch` | 549 | 0 | 0 | 0% |
| `write` | 496 | 8 | 0 | 1.6% |
| `create_pr` | 447 | 89 | 0 | 19.9% |
| `get_pr_diff` | 378 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 341 | 0 | 0 | 0% |
| `request_close_issue` | 299 | 3 | 0 | 1% |
| `search_issues` | 298 | 0 | 3 | 0% |
| `merge_pr` | 249 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 206 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 75 | 0 | 0 | 0% |
| `launch_sub_agent` | 73 | 2 | 0 | 2.7% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `update_pr` | 66 | 7 | 0 | 10.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 56 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 38 | 13 | 0 | 34.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 26 | 1 | 0 | 3.8% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 16,381 | 74.9% |
| `search` | 1,980 | 9.1% |
| `edit` | 1,840 | 8.4% |
| `open` | 860 | 3.9% |
| `verify` | 802 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 398 | 38.4% |
| `japanese` | 306 | 29.5% |
| `project/conventions` | 241 | 23.3% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

936 sessions.

**Ran to an end without a report:** 220 of 842 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 51 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,169,198,402 tokens** over 921 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 919 of 921 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,175,119 | 17,629,142 | 73,718,100 | 2,169,198,402 |
| messages per session | 108 | 273 | 482 | 731 | 126,709 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 358 | 38.2% |
| `engineer` | 308 | 32.9% |
| `atomaton` | 266 | 28.4% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,863 | 471 | 359 | 2.2% |
| `read` | 16,081 | 117 | 9 | 0.7% |
| `grep` | 9,693 | 167 | 35 | 1.7% |
| `edit` | 5,096 | 105 | 0 | 2.1% |
| `fetch` | 1,782 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 911 | 35 | 0 | 3.8% |
| `get_issue_comments` | 903 | 1 | 11 | 0.1% |
| `get_pr` | 873 | 10 | 2 | 1.1% |
| `get_issue` | 856 | 15 | 7 | 1.8% |
| `load_skill` | 826 | 9 | 0 | 1.1% |
| `list` | 813 | 8 | 0 | 1% |
| `glob` | 663 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 632 | 4 | 0 | 0.6% |
| `commit_and_push` | 565 | 33 | 0 | 5.8% |
| `get_branch` | 549 | 0 | 0 | 0% |
| `write` | 496 | 8 | 0 | 1.6% |
| `create_pr` | 447 | 89 | 0 | 19.9% |
| `get_pr_diff` | 378 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 341 | 0 | 0 | 0% |
| `request_close_issue` | 299 | 3 | 0 | 1% |
| `search_issues` | 298 | 0 | 3 | 0% |
| `merge_pr` | 249 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 206 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 75 | 0 | 0 | 0% |
| `launch_sub_agent` | 73 | 2 | 0 | 2.7% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `update_pr` | 66 | 7 | 0 | 10.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 56 | 1 | 0 | 1.8% |
| `merge_base_into_branch` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 38 | 13 | 0 | 34.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 26 | 1 | 0 | 3.8% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 16,381 | 74.9% |
| `search` | 1,980 | 9.1% |
| `edit` | 1,840 | 8.4% |
| `open` | 860 | 3.9% |
| `verify` | 802 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 398 | 38.4% |
| `japanese` | 306 | 29.5% |
| `project/conventions` | 241 | 23.3% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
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
