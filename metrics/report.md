# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 723 | 4.8% | 255 | 4,828 | 16 | 13.7 |
| Last 30 days | 1,275 | 8.6% | 227 | 5,064 | 14 | 13.7 |
| Last year | 1,901 | 7.5% | 241 | 10,246 | 14 | 15.3 |
| All time | 1,901 | 7.5% | 241 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,759 |
| `failed` | 124 |
| `stopped` | 15 |
| `context_limit` | 3 |

## Last 7 days

342 sessions.

**Ran to an end without a report:** 96 of 330 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**716,279,246 tokens** over 323 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,424,718 | 5,141,427 | 11,128,319 | 12,578,255 | 716,279,246 |
| messages per session | 115 | 249 | 458 | 598 | 47,555 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 138 | 40.4% |
| `atomaton` | 105 | 30.7% |
| `engineer` | 96 | 28.1% |
| `architect` | 2 | 0.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,392 | 184 | 149 | 2.2% |
| `read` | 6,538 | 66 | 9 | 1% |
| `grep` | 3,084 | 29 | 11 | 0.9% |
| `edit` | 1,784 | 41 | 0 | 2.3% |
| `fetch` | 450 | 32 | 0 | 7.1% |
| `load_skill` | 449 | 0 | 0 | 0% |
| `get_issue_comments` | 351 | 1 | 1 | 0.3% |
| `get_check_runs` | 345 | 8 | 0 | 2.3% |
| `get_pr` | 327 | 0 | 2 | 0% |
| `get_issue` | 295 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 284 | 4 | 0 | 1.4% |
| `list` | 275 | 0 | 0 | 0% |
| `commit_and_push` | 231 | 16 | 0 | 6.9% |
| `get_branch` | 225 | 0 | 0 | 0% |
| `glob` | 224 | 0 | 0 | 0% |
| `write` | 188 | 3 | 0 | 1.6% |
| `create_pr` | 163 | 14 | 0 | 8.6% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `get_pr_diff` | 150 | 0 | 0 | 0% |
| `search_issues` | 120 | 0 | 0 | 0% |
| `request_close_issue` | 111 | 2 | 0 | 1.8% |
| `merge_pr` | 106 | 0 | 0 | 0% |
| `list_pr_review_comments` | 87 | 0 | 0 | 0% |
| `search_code` | 74 | 0 | 2 | 0% |
| `search_remote_code` | 61 | 16 | 0 | 26.2% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `create_sub_issue` | 53 | 3 | 0 | 5.7% |
| `list_prs` | 53 | 0 | 4 | 0% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `delegate` | 18 | 1 | 0 | 5.6% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `list_issues` | 14 | 2 | 0 | 14.3% |
| `delegate_large` | 12 | 1 | 0 | 8.3% |
| `open_base_edit_pr` | 12 | 12 | 0 | 100% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,033 | 71.9% |
| `search` | 907 | 10.8% |
| `edit` | 663 | 7.9% |
| `verify` | 420 | 5% |
| `open` | 369 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 53.7% |
| `japanese` | 192 | 42.8% |
| `web-search` | 8 | 1.8% |
| `invariant-shape` | 3 | 0.7% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

561 sessions.

**Ran to an end without a report:** 154 of 544 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,123,108,020 tokens** over 553 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 551 of 553 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 4,879,775 | 11,546,188 | 13,863,651 | 1,123,108,020 |
| messages per session | 112 | 256 | 403 | 598 | 76,522 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 40.8% |
| `engineer` | 170 | 30.3% |
| `atomaton` | 158 | 28.2% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,625 | 294 | 228 | 2.2% |
| `read` | 10,032 | 88 | 9 | 0.9% |
| `grep` | 5,670 | 66 | 27 | 1.2% |
| `edit` | 2,888 | 69 | 0 | 2.4% |
| `fetch` | 1,009 | 82 | 0 | 8.1% |
| `load_skill` | 736 | 0 | 0 | 0% |
| `get_check_runs` | 570 | 16 | 0 | 2.8% |
| `get_pr` | 549 | 1 | 2 | 0.2% |
| `get_issue_comments` | 543 | 1 | 1 | 0.2% |
| `list` | 523 | 5 | 0 | 1% |
| `get_issue` | 474 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 432 | 4 | 0 | 0.9% |
| `glob` | 418 | 0 | 0 | 0% |
| `commit_and_push` | 372 | 22 | 0 | 5.9% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `write` | 306 | 4 | 0 | 1.3% |
| `create_pr` | 290 | 45 | 0 | 15.5% |
| `get_pr_reviews` | 257 | 0 | 0 | 0% |
| `get_pr_diff` | 229 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `search_issues` | 174 | 0 | 0 | 0% |
| `merge_pr` | 173 | 0 | 0 | 0% |
| `search_code` | 171 | 0 | 2 | 0% |
| `list_pr_review_comments` | 150 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 4 | 0% |
| `search_remote_code` | 79 | 27 | 0 | 34.2% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `launch_sub_agent` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 25 | 1 | 0 | 4% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `list_issues` | 19 | 2 | 0 | 10.5% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `other` | 10,141 | 74.4% |
| `edit` | 1,232 | 9% |
| `search` | 1,214 | 8.9% |
| `open` | 519 | 3.8% |
| `verify` | 519 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 350 | 47.5% |
| `japanese` | 282 | 38.3% |
| `project/conventions` | 45 | 6.1% |
| `writing/japanese` | 33 | 4.5% |
| `web-search` | 9 | 1.2% |
| `research/web-search` | 7 | 0.9% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

813 sessions.

**Ran to an end without a report:** 203 of 786 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,046,447,181 tokens** over 874 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 872 of 874 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,246,133 | 16,895,165 | 73,718,100 | 2,046,447,181 |
| messages per session | 114 | 281 | 528 | 731 | 117,920 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 332 | 40.8% |
| `engineer` | 251 | 30.9% |
| `atomaton` | 226 | 27.8% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,927 | 424 | 322 | 2.1% |
| `read` | 15,051 | 113 | 9 | 0.8% |
| `grep` | 9,289 | 162 | 35 | 1.7% |
| `edit` | 4,780 | 99 | 0 | 2.1% |
| `fetch` | 1,702 | 135 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 850 | 28 | 0 | 3.3% |
| `get_issue_comments` | 847 | 1 | 11 | 0.1% |
| `get_pr` | 832 | 10 | 2 | 1.2% |
| `list` | 805 | 8 | 0 | 1% |
| `get_issue` | 791 | 15 | 7 | 1.9% |
| `load_skill` | 752 | 9 | 0 | 1.2% |
| `glob` | 649 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 602 | 4 | 0 | 0.7% |
| `commit_and_push` | 531 | 30 | 0 | 5.6% |
| `get_branch` | 506 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 427 | 89 | 0 | 20.8% |
| `get_pr_diff` | 347 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 319 | 0 | 0 | 0% |
| `search_issues` | 291 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 230 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_code` | 201 | 0 | 2 | 0% |
| `list_pr_review_comments` | 196 | 0 | 0 | 0% |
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
| `delegate` | 51 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 22 | 1 | 0 | 4.5% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 15,092 | 75.7% |
| `edit` | 1,705 | 8.6% |
| `search` | 1,668 | 8.4% |
| `verify` | 751 | 3.8% |
| `open` | 711 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 350 | 36.4% |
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

857 sessions.

**Ran to an end without a report:** 203 of 786 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 44 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,046,447,181 tokens** over 874 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 872 of 874 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,246,133 | 16,895,165 | 73,718,100 | 2,046,447,181 |
| messages per session | 110 | 276 | 528 | 731 | 118,127 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 339 | 39.6% |
| `engineer` | 277 | 32.3% |
| `atomaton` | 237 | 27.7% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,927 | 424 | 322 | 2.1% |
| `read` | 15,051 | 113 | 9 | 0.8% |
| `grep` | 9,289 | 162 | 35 | 1.7% |
| `edit` | 4,780 | 99 | 0 | 2.1% |
| `fetch` | 1,702 | 135 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 850 | 28 | 0 | 3.3% |
| `get_issue_comments` | 847 | 1 | 11 | 0.1% |
| `get_pr` | 832 | 10 | 2 | 1.2% |
| `list` | 805 | 8 | 0 | 1% |
| `get_issue` | 791 | 15 | 7 | 1.9% |
| `load_skill` | 752 | 9 | 0 | 1.2% |
| `glob` | 649 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 602 | 4 | 0 | 0.7% |
| `commit_and_push` | 531 | 30 | 0 | 5.6% |
| `get_branch` | 506 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 427 | 89 | 0 | 20.8% |
| `get_pr_diff` | 347 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 319 | 0 | 0 | 0% |
| `search_issues` | 291 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 230 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_code` | 201 | 0 | 2 | 0% |
| `list_pr_review_comments` | 196 | 0 | 0 | 0% |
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
| `delegate` | 51 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 22 | 1 | 0 | 4.5% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 15,092 | 75.7% |
| `edit` | 1,705 | 8.6% |
| `search` | 1,668 | 8.4% |
| `verify` | 751 | 3.8% |
| `open` | 711 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 350 | 36.4% |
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
