# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,024 | 3.1% | 163 | 5,108 | 14 | 11.5 |
| Last 30 days | 2,143 | 5.5% | 189 | 5,108 | 13 | 12.3 |
| Last year | 2,878 | 5.9% | 214 | 10,246 | 14 | 13.8 |
| All time | 2,878 | 5.9% | 214 | 10,246 | 14 | 13.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,709 |
| `failed` | 133 |
| `stopped` | 33 |
| `context_limit` | 3 |

## Last 7 days

446 sessions.

**Ran to an end without a report:** 136 of 424 sessions whose last run the core recorded as `completed` — 32.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,025,884,461 tokens** over 437 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,240,317 | 4,609,976 | 27,870,484 | 35,882,108 | 1,025,884,461 |
| messages per session | 117 | 258 | 340 | 464 | 60,867 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 155 | 34.8% |
| `reviewer` | 150 | 33.6% |
| `atomaton` | 135 | 30.3% |
| `architect` | 5 | 1.1% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,555 | 273 | 161 | 2.2% |
| `read` | 7,486 | 51 | 5 | 0.7% |
| `grep` | 3,664 | 38 | 5 | 1% |
| `edit` | 2,010 | 50 | 0 | 2.5% |
| `fetch` | 492 | 49 | 1 | 10% |
| `load_skill` | 470 | 0 | 0 | 0% |
| `get_issue_comments` | 422 | 0 | 0 | 0% |
| `get_check_runs` | 402 | 19 | 0 | 4.7% |
| `get_pr` | 395 | 1 | 0 | 0.3% |
| `check_merge_readiness` | 342 | 5 | 0 | 1.5% |
| `get_issue` | 316 | 0 | 0 | 0% |
| `commit_and_push` | 297 | 19 | 0 | 6.4% |
| `get_pr_diff` | 225 | 0 | 0 | 0% |
| `get_branch` | 217 | 4 | 0 | 1.8% |
| `write` | 216 | 4 | 0 | 1.9% |
| `create_pr` | 186 | 10 | 0 | 5.4% |
| `get_pr_reviews` | 181 | 0 | 0 | 0% |
| `request_close_issue` | 135 | 3 | 0 | 2.2% |
| `merge_pr` | 134 | 2 | 0 | 1.5% |
| `glob` | 131 | 0 | 1 | 0% |
| `list` | 125 | 0 | 0 | 0% |
| `update_pr` | 110 | 8 | 0 | 7.3% |
| `search_code` | 106 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `search_issues` | 99 | 0 | 0 | 0% |
| `create_sub_issue` | 66 | 2 | 0 | 3% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `search_remote_code` | 28 | 5 | 0 | 17.9% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,022 | 71.9% |
| `edit` | 1,286 | 10.2% |
| `search` | 1,218 | 9.7% |
| `open` | 576 | 4.6% |
| `verify` | 453 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 54.5% |
| `japanese` | 198 | 42.1% |
| `invariant-shape` | 7 | 1.5% |
| `web-search` | 5 | 1.1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

954 sessions.

**Ran to an end without a report:** 281 of 917 sessions whose last run the core recorded as `completed` — 30.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,990,332,313 tokens** over 926 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 924 of 926 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,612,012 | 16,096,532 | 35,882,108 | 1,990,332,313 |
| messages per session | 114 | 251 | 394 | 598 | 127,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 357 | 37.4% |
| `engineer` | 311 | 32.6% |
| `atomaton` | 276 | 28.9% |
| `architect` | 8 | 0.8% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,395 | 527 | 359 | 2.2% |
| `read` | 16,351 | 128 | 14 | 0.8% |
| `grep` | 8,401 | 92 | 22 | 1.1% |
| `edit` | 4,624 | 113 | 0 | 2.4% |
| `fetch` | 1,289 | 119 | 1 | 9.2% |
| `load_skill` | 1,141 | 0 | 0 | 0% |
| `get_issue_comments` | 910 | 1 | 1 | 0.1% |
| `get_check_runs` | 907 | 35 | 0 | 3.9% |
| `get_pr` | 878 | 2 | 2 | 0.2% |
| `get_issue` | 734 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 732 | 9 | 0 | 1.2% |
| `commit_and_push` | 629 | 39 | 0 | 6.2% |
| `list` | 580 | 3 | 0 | 0.5% |
| `get_branch` | 516 | 4 | 0 | 0.8% |
| `glob` | 493 | 0 | 1 | 0% |
| `write` | 481 | 8 | 0 | 1.7% |
| `create_pr` | 441 | 45 | 0 | 10.2% |
| `get_pr_diff` | 429 | 0 | 0 | 0% |
| `get_pr_reviews` | 414 | 0 | 0 | 0% |
| `request_close_issue` | 313 | 4 | 0 | 1.3% |
| `merge_pr` | 294 | 2 | 0 | 0.7% |
| `search_issues` | 252 | 0 | 0 | 0% |
| `search_code` | 246 | 0 | 2 | 0% |
| `list_pr_review_comments` | 235 | 0 | 0 | 0% |
| `update_pr` | 166 | 12 | 0 | 7.2% |
| `create_sub_issue` | 125 | 5 | 0 | 4% |
| `list_prs` | 110 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 32 | 0 | 29.9% |
| `merge_base_into_branch` | 71 | 4 | 0 | 5.6% |
| `launch_sub_agent` | 69 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `delegate` | 50 | 2 | 0 | 4% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 28 | 2 | 0 | 7.1% |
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
| `other` | 17,789 | 72.9% |
| `edit` | 2,352 | 9.6% |
| `search` | 2,305 | 9.4% |
| `open` | 1,013 | 4.2% |
| `verify` | 936 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 591 | 51.8% |
| `japanese` | 469 | 41.1% |
| `project/conventions` | 27 | 2.4% |
| `writing/japanese` | 17 | 1.5% |
| `web-search` | 13 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 4 | 0.4% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,236 sessions.

**Ran to an end without a report:** 333 of 1,188 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,024,004,402 tokens** over 1,291 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,289 of 1,291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,251,353 | 5,062,615 | 21,326,450 | 73,718,100 | 3,024,004,402 |
| messages per session | 115 | 274 | 459 | 731 | 175,705 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 472 | 38.2% |
| `engineer` | 402 | 32.5% |
| `atomaton` | 352 | 28.5% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,066 | 683 | 473 | 2.1% |
| `read` | 22,031 | 156 | 14 | 0.7% |
| `grep` | 12,681 | 200 | 39 | 1.6% |
| `edit` | 6,707 | 148 | 0 | 2.2% |
| `fetch` | 2,172 | 181 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,238 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,229 | 47 | 0 | 3.8% |
| `get_pr` | 1,204 | 11 | 2 | 0.9% |
| `load_skill` | 1,194 | 9 | 0 | 0.8% |
| `get_issue` | 1,079 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 925 | 9 | 0 | 1% |
| `list` | 914 | 8 | 0 | 0.9% |
| `commit_and_push` | 816 | 48 | 0 | 5.9% |
| `glob` | 776 | 1 | 2 | 0.1% |
| `get_branch` | 706 | 4 | 0 | 0.6% |
| `write` | 674 | 10 | 0 | 1.5% |
| `create_pr` | 605 | 99 | 0 | 16.4% |
| `get_pr_diff` | 560 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 487 | 0 | 0 | 0% |
| `request_close_issue` | 410 | 5 | 0 | 1.2% |
| `search_issues` | 377 | 0 | 3 | 0% |
| `merge_pr` | 356 | 2 | 0 | 0.6% |
| `search_code` | 293 | 0 | 2 | 0% |
| `list_pr_review_comments` | 291 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 169 | 0 | 4 | 0% |
| `update_pr` | 166 | 12 | 0 | 7.2% |
| `search_remote_code` | 148 | 44 | 0 | 29.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_sub_issue` | 145 | 5 | 0 | 3.4% |
| `launch_sub_agent` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `delegate` | 78 | 2 | 0 | 2.6% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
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
| `other` | 23,873 | 74.4% |
| `edit` | 2,959 | 9.2% |
| `search` | 2,809 | 8.8% |
| `open` | 1,252 | 3.9% |
| `verify` | 1,173 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 591 | 42.1% |
| `japanese` | 469 | 33.4% |
| `project/conventions` | 241 | 17.2% |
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

1,336 sessions.

**Ran to an end without a report:** 333 of 1,188 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 100 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,024,004,402 tokens** over 1,291 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,289 of 1,291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,251,353 | 5,062,615 | 21,326,450 | 73,718,100 | 3,024,004,402 |
| messages per session | 109 | 268 | 458 | 731 | 176,143 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 481 | 36% |
| `engineer` | 469 | 35.1% |
| `atomaton` | 376 | 28.1% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,066 | 683 | 473 | 2.1% |
| `read` | 22,031 | 156 | 14 | 0.7% |
| `grep` | 12,681 | 200 | 39 | 1.6% |
| `edit` | 6,707 | 148 | 0 | 2.2% |
| `fetch` | 2,172 | 181 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,238 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,229 | 47 | 0 | 3.8% |
| `get_pr` | 1,204 | 11 | 2 | 0.9% |
| `load_skill` | 1,194 | 9 | 0 | 0.8% |
| `get_issue` | 1,079 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 925 | 9 | 0 | 1% |
| `list` | 914 | 8 | 0 | 0.9% |
| `commit_and_push` | 816 | 48 | 0 | 5.9% |
| `glob` | 776 | 1 | 2 | 0.1% |
| `get_branch` | 706 | 4 | 0 | 0.6% |
| `write` | 674 | 10 | 0 | 1.5% |
| `create_pr` | 605 | 99 | 0 | 16.4% |
| `get_pr_diff` | 560 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 487 | 0 | 0 | 0% |
| `request_close_issue` | 410 | 5 | 0 | 1.2% |
| `search_issues` | 377 | 0 | 3 | 0% |
| `merge_pr` | 356 | 2 | 0 | 0.6% |
| `search_code` | 293 | 0 | 2 | 0% |
| `list_pr_review_comments` | 291 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 169 | 0 | 4 | 0% |
| `update_pr` | 166 | 12 | 0 | 7.2% |
| `search_remote_code` | 148 | 44 | 0 | 29.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_sub_issue` | 145 | 5 | 0 | 3.4% |
| `launch_sub_agent` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `delegate` | 78 | 2 | 0 | 2.6% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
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
| `other` | 23,873 | 74.4% |
| `edit` | 2,959 | 9.2% |
| `search` | 2,809 | 8.8% |
| `open` | 1,252 | 3.9% |
| `verify` | 1,173 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 591 | 42.1% |
| `japanese` | 469 | 33.4% |
| `project/conventions` | 241 | 17.2% |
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
