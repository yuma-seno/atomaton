# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 873 | 4.1% | 176 | 5,108 | 14 | 12.0 |
| Last 30 days | 1,986 | 6.1% | 202 | 5,108 | 14 | 12.6 |
| Last year | 2,670 | 6.3% | 225 | 10,246 | 14 | 14.0 |
| All time | 2,670 | 6.3% | 225 | 10,246 | 14 | 14.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,502 |
| `failed` | 133 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

387 sessions.

**Ran to an end without a report:** 123 of 365 sessions whose last run the core recorded as `completed` — 33.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**855,204,117 tokens** over 381 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,596,674 | 22,942,755 | 35,882,108 | 855,204,117 |
| messages per session | 116 | 253 | 337 | 403 | 52,092 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 135 | 34.9% |
| `reviewer` | 130 | 33.6% |
| `atomaton` | 117 | 30.2% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,483 | 213 | 128 | 2% |
| `read` | 6,642 | 45 | 2 | 0.7% |
| `grep` | 3,228 | 26 | 6 | 0.8% |
| `edit` | 1,751 | 36 | 0 | 2.1% |
| `load_skill` | 433 | 0 | 0 | 0% |
| `get_check_runs` | 360 | 18 | 0 | 5% |
| `fetch` | 348 | 32 | 0 | 9.2% |
| `get_pr` | 336 | 0 | 0 | 0% |
| `get_issue_comments` | 301 | 0 | 0 | 0% |
| `check_merge_readiness` | 298 | 5 | 0 | 1.7% |
| `commit_and_push` | 264 | 16 | 0 | 6.1% |
| `get_issue` | 258 | 0 | 0 | 0% |
| `get_pr_diff` | 198 | 0 | 0 | 0% |
| `get_branch` | 186 | 4 | 0 | 2.2% |
| `write` | 176 | 4 | 0 | 2.3% |
| `create_pr` | 172 | 13 | 0 | 7.6% |
| `get_pr_reviews` | 160 | 0 | 0 | 0% |
| `request_close_issue` | 123 | 2 | 0 | 1.6% |
| `merge_pr` | 122 | 2 | 0 | 1.6% |
| `glob` | 121 | 0 | 1 | 0% |
| `list` | 120 | 0 | 0 | 0% |
| `search_code` | 96 | 0 | 0 | 0% |
| `search_issues` | 94 | 0 | 0 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `update_pr` | 89 | 7 | 0 | 7.9% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `search_remote_code` | 26 | 4 | 0 | 15.4% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `delegate` | 23 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,650 | 73% |
| `edit` | 1,085 | 10.4% |
| `search` | 915 | 8.7% |
| `open` | 423 | 4% |
| `verify` | 410 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 238 | 55% |
| `japanese` | 182 | 42% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

881 sessions.

**Ran to an end without a report:** 259 of 844 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,848,096,173 tokens** over 863 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 861 of 863 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,230,830 | 4,883,044 | 12,751,838 | 35,882,108 | 1,848,096,173 |
| messages per session | 114 | 252 | 394 | 598 | 118,934 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 333 | 37.8% |
| `engineer` | 290 | 32.9% |
| `atomaton` | 249 | 28.3% |
| `architect` | 8 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,357 | 467 | 324 | 2.1% |
| `read` | 15,436 | 114 | 11 | 0.7% |
| `grep` | 8,074 | 85 | 21 | 1.1% |
| `edit` | 4,270 | 97 | 0 | 2.3% |
| `fetch` | 1,266 | 108 | 0 | 8.5% |
| `load_skill` | 1,091 | 0 | 0 | 0% |
| `get_check_runs` | 861 | 34 | 0 | 3.9% |
| `get_pr` | 818 | 1 | 2 | 0.1% |
| `get_issue_comments` | 779 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 682 | 9 | 0 | 1.3% |
| `get_issue` | 673 | 1 | 2 | 0.1% |
| `commit_and_push` | 593 | 34 | 0 | 5.7% |
| `list` | 571 | 5 | 0 | 0.9% |
| `glob` | 490 | 0 | 1 | 0% |
| `get_branch` | 477 | 4 | 0 | 0.8% |
| `write` | 442 | 8 | 0 | 1.8% |
| `create_pr` | 429 | 53 | 0 | 12.4% |
| `get_pr_diff` | 395 | 0 | 0 | 0% |
| `get_pr_reviews` | 389 | 0 | 0 | 0% |
| `request_close_issue` | 296 | 3 | 0 | 1% |
| `merge_pr` | 274 | 2 | 0 | 0.7% |
| `search_issues` | 244 | 0 | 0 | 0% |
| `search_code` | 230 | 0 | 2 | 0% |
| `list_pr_review_comments` | 222 | 0 | 0 | 0% |
| `update_pr` | 144 | 11 | 0 | 7.6% |
| `create_sub_issue` | 111 | 3 | 0 | 2.7% |
| `list_prs` | 107 | 0 | 4 | 0% |
| `search_remote_code` | 101 | 30 | 0 | 29.7% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 43 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 25 | 2 | 0 | 8% |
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
| `other` | 16,556 | 74.1% |
| `edit` | 2,168 | 9.7% |
| `search` | 1,958 | 8.8% |
| `open` | 858 | 3.8% |
| `verify` | 817 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 552 | 50.6% |
| `japanese` | 441 | 40.4% |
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

1,151 sessions.

**Ran to an end without a report:** 311 of 1,104 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,815,362,545 tokens** over 1,210 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,208 of 1,210 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,141,427 | 17,629,142 | 73,718,100 | 2,815,362,545 |
| messages per session | 115 | 275 | 459 | 731 | 163,836 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 442 | 38.4% |
| `engineer` | 377 | 32.8% |
| `atomaton` | 323 | 28.1% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,501 | 612 | 432 | 2.1% |
| `read` | 20,748 | 142 | 11 | 0.7% |
| `grep` | 11,996 | 188 | 38 | 1.6% |
| `edit` | 6,309 | 131 | 0 | 2.1% |
| `fetch` | 2,026 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,168 | 46 | 0 | 3.9% |
| `get_pr` | 1,127 | 10 | 2 | 0.9% |
| `load_skill` | 1,124 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,102 | 1 | 11 | 0.1% |
| `get_issue` | 1,009 | 15 | 7 | 1.5% |
| `list` | 895 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 868 | 9 | 0 | 1% |
| `commit_and_push` | 766 | 43 | 0 | 5.6% |
| `glob` | 751 | 1 | 2 | 0.1% |
| `get_branch` | 665 | 4 | 0 | 0.6% |
| `write` | 621 | 10 | 0 | 1.6% |
| `create_pr` | 577 | 99 | 0 | 17.2% |
| `get_pr_diff` | 519 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 457 | 0 | 0 | 0% |
| `request_close_issue` | 388 | 4 | 0 | 1% |
| `search_issues` | 369 | 0 | 3 | 0% |
| `merge_pr` | 335 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 274 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 144 | 11 | 0 | 7.6% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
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
| `other` | 22,238 | 75.4% |
| `edit` | 2,702 | 9.2% |
| `search` | 2,441 | 8.3% |
| `open` | 1,066 | 3.6% |
| `verify` | 1,054 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 552 | 41.4% |
| `japanese` | 441 | 33.1% |
| `project/conventions` | 241 | 18.1% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,240 sessions.

**Ran to an end without a report:** 311 of 1,104 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 89 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,815,362,545 tokens** over 1,210 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,208 of 1,210 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,141,427 | 17,629,142 | 73,718,100 | 2,815,362,545 |
| messages per session | 109 | 268 | 458 | 731 | 164,229 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 451 | 36.4% |
| `engineer` | 437 | 35.2% |
| `atomaton` | 343 | 27.7% |
| `architect` | 8 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,501 | 612 | 432 | 2.1% |
| `read` | 20,748 | 142 | 11 | 0.7% |
| `grep` | 11,996 | 188 | 38 | 1.6% |
| `edit` | 6,309 | 131 | 0 | 2.1% |
| `fetch` | 2,026 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,168 | 46 | 0 | 3.9% |
| `get_pr` | 1,127 | 10 | 2 | 0.9% |
| `load_skill` | 1,124 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,102 | 1 | 11 | 0.1% |
| `get_issue` | 1,009 | 15 | 7 | 1.5% |
| `list` | 895 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 868 | 9 | 0 | 1% |
| `commit_and_push` | 766 | 43 | 0 | 5.6% |
| `glob` | 751 | 1 | 2 | 0.1% |
| `get_branch` | 665 | 4 | 0 | 0.6% |
| `write` | 621 | 10 | 0 | 1.6% |
| `create_pr` | 577 | 99 | 0 | 17.2% |
| `get_pr_diff` | 519 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 457 | 0 | 0 | 0% |
| `request_close_issue` | 388 | 4 | 0 | 1% |
| `search_issues` | 369 | 0 | 3 | 0% |
| `merge_pr` | 335 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 274 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 144 | 11 | 0 | 7.6% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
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
| `other` | 22,238 | 75.4% |
| `edit` | 2,702 | 9.2% |
| `search` | 2,441 | 8.3% |
| `open` | 1,066 | 3.6% |
| `verify` | 1,054 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 552 | 41.4% |
| `japanese` | 441 | 33.1% |
| `project/conventions` | 241 | 18.1% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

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
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
