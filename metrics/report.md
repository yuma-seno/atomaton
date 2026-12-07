# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 800 | 4.3% | 256 | 4,828 | 16 | 13.7 |
| Last 30 days | 1,269 | 8.6% | 227 | 5,064 | 14 | 13.7 |
| Last year | 1,895 | 7.4% | 241 | 10,246 | 14 | 15.3 |
| All time | 1,895 | 7.4% | 241 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,754 |
| `failed` | 124 |
| `stopped` | 14 |
| `context_limit` | 3 |

## Last 7 days

377 sessions.

**Ran to an end without a report:** 107 of 366 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**752,309,970 tokens** over 352 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,379,249 | 4,883,044 | 11,128,319 | 12,578,255 | 752,309,970 |
| messages per session | 112 | 246 | 458 | 598 | 51,121 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 154 | 40.8% |
| `atomaton` | 111 | 29.4% |
| `engineer` | 109 | 28.9% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,013 | 205 | 161 | 2.3% |
| `read` | 7,012 | 70 | 9 | 1% |
| `grep` | 3,296 | 31 | 11 | 0.9% |
| `edit` | 1,955 | 44 | 0 | 2.3% |
| `fetch` | 504 | 33 | 0 | 6.5% |
| `load_skill` | 499 | 0 | 0 | 0% |
| `get_check_runs` | 391 | 10 | 0 | 2.6% |
| `get_issue_comments` | 378 | 1 | 1 | 0.3% |
| `get_pr` | 366 | 0 | 2 | 0% |
| `list` | 325 | 1 | 0 | 0.3% |
| `get_issue` | 314 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 310 | 4 | 0 | 1.3% |
| `glob` | 258 | 0 | 0 | 0% |
| `commit_and_push` | 252 | 16 | 0 | 6.3% |
| `get_branch` | 243 | 0 | 0 | 0% |
| `write` | 206 | 3 | 0 | 1.5% |
| `create_pr` | 186 | 20 | 0 | 10.8% |
| `get_pr_reviews` | 179 | 0 | 0 | 0% |
| `get_pr_diff` | 160 | 0 | 0 | 0% |
| `request_close_issue` | 126 | 2 | 0 | 1.6% |
| `merge_pr` | 120 | 0 | 0 | 0% |
| `search_issues` | 120 | 0 | 0 | 0% |
| `list_pr_review_comments` | 98 | 0 | 0 | 0% |
| `search_code` | 77 | 0 | 2 | 0% |
| `search_remote_code` | 66 | 19 | 0 | 28.8% |
| `list_prs` | 59 | 0 | 4 | 0% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `create_sub_issue` | 53 | 3 | 0 | 5.7% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 1 | 0 | 4% |
| `delegate_readonly` | 24 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 13 | 0 | 92.9% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,490 | 72% |
| `search` | 946 | 10.5% |
| `edit` | 749 | 8.3% |
| `verify` | 449 | 5% |
| `open` | 379 | 4.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 270 | 54.1% |
| `japanese` | 213 | 42.7% |
| `web-search` | 8 | 1.6% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

559 sessions.

**Ran to an end without a report:** 153 of 543 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,120,385,062 tokens** over 550 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 548 of 550 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 4,883,044 | 11,546,188 | 13,863,651 | 1,120,385,062 |
| messages per session | 112 | 257 | 403 | 598 | 76,296 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 40.8% |
| `engineer` | 170 | 30.4% |
| `atomaton` | 157 | 28.1% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,598 | 294 | 227 | 2.2% |
| `read` | 9,990 | 88 | 9 | 0.9% |
| `grep` | 5,654 | 66 | 27 | 1.2% |
| `edit` | 2,884 | 69 | 0 | 2.4% |
| `fetch` | 1,006 | 82 | 0 | 8.2% |
| `load_skill` | 735 | 0 | 0 | 0% |
| `get_check_runs` | 567 | 16 | 0 | 2.8% |
| `get_pr` | 546 | 1 | 2 | 0.2% |
| `get_issue_comments` | 540 | 1 | 1 | 0.2% |
| `list` | 523 | 5 | 0 | 1% |
| `get_issue` | 472 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 429 | 4 | 0 | 0.9% |
| `glob` | 418 | 0 | 0 | 0% |
| `commit_and_push` | 371 | 22 | 0 | 5.9% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `write` | 306 | 4 | 0 | 1.3% |
| `create_pr` | 289 | 45 | 0 | 15.6% |
| `get_pr_reviews` | 255 | 0 | 0 | 0% |
| `get_pr_diff` | 227 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `merge_pr` | 172 | 0 | 0 | 0% |
| `search_issues` | 172 | 0 | 0 | 0% |
| `search_code` | 171 | 0 | 2 | 0% |
| `list_pr_review_comments` | 149 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 4 | 0% |
| `search_remote_code` | 79 | 27 | 0 | 34.2% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `launch_sub_agent` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `list_issues` | 19 | 2 | 0 | 10.5% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `atoma_builtin__load_skill` | 1 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,122 | 74.4% |
| `edit` | 1,231 | 9.1% |
| `search` | 1,211 | 8.9% |
| `open` | 517 | 3.8% |
| `verify` | 517 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 349 | 47.4% |
| `japanese` | 282 | 38.3% |
| `project/conventions` | 45 | 6.1% |
| `writing/japanese` | 33 | 4.5% |
| `web-search` | 9 | 1.2% |
| `research/web-search` | 7 | 1% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

811 sessions.

**Ran to an end without a report:** 202 of 785 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,043,724,223 tokens** over 871 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 869 of 871 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,246,133 | 16,895,165 | 73,718,100 | 2,043,724,223 |
| messages per session | 115 | 281 | 528 | 731 | 117,694 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 331 | 40.8% |
| `engineer` | 251 | 30.9% |
| `atomaton` | 225 | 27.7% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,900 | 424 | 321 | 2.1% |
| `read` | 15,009 | 113 | 9 | 0.8% |
| `grep` | 9,273 | 162 | 35 | 1.7% |
| `edit` | 4,776 | 99 | 0 | 2.1% |
| `fetch` | 1,699 | 135 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 847 | 28 | 0 | 3.3% |
| `get_issue_comments` | 844 | 1 | 11 | 0.1% |
| `get_pr` | 829 | 10 | 2 | 1.2% |
| `list` | 805 | 8 | 0 | 1% |
| `get_issue` | 789 | 15 | 7 | 1.9% |
| `load_skill` | 751 | 9 | 0 | 1.2% |
| `glob` | 649 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 599 | 4 | 0 | 0.7% |
| `commit_and_push` | 530 | 30 | 0 | 5.7% |
| `get_branch` | 504 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 426 | 89 | 0 | 20.9% |
| `get_pr_diff` | 345 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 317 | 0 | 0 | 0% |
| `search_issues` | 289 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 229 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_code` | 201 | 0 | 2 | 0% |
| `list_pr_review_comments` | 195 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 86 | 3 | 0 | 3.5% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 67 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `other` | 15,073 | 75.7% |
| `edit` | 1,704 | 8.6% |
| `search` | 1,665 | 8.4% |
| `verify` | 749 | 3.8% |
| `open` | 709 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 349 | 36.3% |
| `japanese` | 282 | 29.3% |
| `project/conventions` | 241 | 25.1% |
| `writing/japanese` | 33 | 3.4% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

854 sessions.

**Ran to an end without a report:** 202 of 785 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 43 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,043,724,223 tokens** over 871 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 869 of 871 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,246,133 | 16,895,165 | 73,718,100 | 2,043,724,223 |
| messages per session | 110 | 276 | 528 | 731 | 117,898 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 338 | 39.6% |
| `engineer` | 277 | 32.4% |
| `atomaton` | 235 | 27.5% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,900 | 424 | 321 | 2.1% |
| `read` | 15,009 | 113 | 9 | 0.8% |
| `grep` | 9,273 | 162 | 35 | 1.7% |
| `edit` | 4,776 | 99 | 0 | 2.1% |
| `fetch` | 1,699 | 135 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 847 | 28 | 0 | 3.3% |
| `get_issue_comments` | 844 | 1 | 11 | 0.1% |
| `get_pr` | 829 | 10 | 2 | 1.2% |
| `list` | 805 | 8 | 0 | 1% |
| `get_issue` | 789 | 15 | 7 | 1.9% |
| `load_skill` | 751 | 9 | 0 | 1.2% |
| `glob` | 649 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 599 | 4 | 0 | 0.7% |
| `commit_and_push` | 530 | 30 | 0 | 5.7% |
| `get_branch` | 504 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 426 | 89 | 0 | 20.9% |
| `get_pr_diff` | 345 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 317 | 0 | 0 | 0% |
| `search_issues` | 289 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 229 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_code` | 201 | 0 | 2 | 0% |
| `list_pr_review_comments` | 195 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 86 | 3 | 0 | 3.5% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 67 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `other` | 15,073 | 75.7% |
| `edit` | 1,704 | 8.6% |
| `search` | 1,665 | 8.4% |
| `verify` | 749 | 3.8% |
| `open` | 709 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 349 | 36.3% |
| `japanese` | 282 | 29.3% |
| `project/conventions` | 241 | 25.1% |
| `writing/japanese` | 33 | 3.4% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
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
| 2026-12-07 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-07 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
