# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 508 | 7.7% | 191 | 3,219 | 12 | 11.5 |
| Last 30 days | 902 | 9.4% | 225 | 6,099 | 11 | 15.0 |
| Last year | 1,342 | 8.3% | 237 | 10,246 | 13 | 16.0 |
| All time | 1,342 | 8.3% | 237 | 10,246 | 13 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,231 |
| `failed` | 98 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

227 sessions.

**Ran to an end without a report:** 70 of 223 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**386,589,950 tokens** over 218 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,125,200 | 4,154,222 | 9,186,465 | 12,578,255 | 386,589,950 |
| messages per session | 109 | 236 | 343 | 395 | 28,645 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 91 | 40.1% |
| `engineer` | 72 | 31.7% |
| `atomaton` | 63 | 27.8% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,427 | 131 | 94 | 2.4% |
| `read` | 3,388 | 28 | 1 | 0.8% |
| `grep` | 1,900 | 33 | 5 | 1.7% |
| `edit` | 1,096 | 30 | 0 | 2.7% |
| `fetch` | 389 | 24 | 0 | 6.2% |
| `load_skill` | 311 | 0 | 0 | 0% |
| `get_pr` | 227 | 1 | 0 | 0.4% |
| `get_check_runs` | 225 | 9 | 0 | 4% |
| `get_issue_comments` | 222 | 0 | 0 | 0% |
| `list` | 222 | 3 | 0 | 1.4% |
| `get_issue` | 202 | 1 | 0 | 0.5% |
| `check_merge_readiness` | 163 | 0 | 0 | 0% |
| `glob` | 162 | 0 | 0 | 0% |
| `commit_and_push` | 159 | 11 | 0 | 6.9% |
| `write` | 143 | 4 | 0 | 2.8% |
| `create_pr` | 127 | 22 | 0 | 17.3% |
| `get_branch` | 112 | 0 | 0 | 0% |
| `get_pr_reviews` | 104 | 0 | 0 | 0% |
| `get_pr_diff` | 85 | 0 | 0 | 0% |
| `search_code` | 84 | 0 | 0 | 0% |
| `request_close_issue` | 83 | 1 | 0 | 1.2% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `search_issues` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 59 | 0 | 0 | 0% |
| `search_remote_code` | 48 | 17 | 0 | 35.4% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 2 | 0 | 14.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_large` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,975 | 73.2% |
| `edit` | 557 | 10.3% |
| `search` | 520 | 9.6% |
| `open` | 216 | 4% |
| `verify` | 159 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 159 | 51.1% |
| `japanese` | 141 | 45.3% |
| `web-search` | 6 | 1.9% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

359 sessions.

**Ran to an end without a report:** 90 of 348 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**863,043,379 tokens** over 387 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 385 of 387 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,179,634 | 5,813,909 | 17,629,142 | 29,805,044 | 863,043,379 |
| messages per session | 117 | 279 | 400 | 439 | 50,854 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 145 | 40.4% |
| `engineer` | 124 | 34.5% |
| `atomaton` | 88 | 24.5% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,704 | 230 | 153 | 2.4% |
| `read` | 5,873 | 40 | 1 | 0.7% |
| `grep` | 4,066 | 76 | 18 | 1.9% |
| `edit` | 1,823 | 44 | 0 | 2.4% |
| `fetch` | 1,005 | 82 | 0 | 8.2% |
| `load_skill` | 410 | 7 | 0 | 1.7% |
| `list` | 375 | 5 | 0 | 1.3% |
| `get_pr` | 374 | 1 | 0 | 0.3% |
| `get_check_runs` | 366 | 12 | 0 | 3.3% |
| `get_issue_comments` | 334 | 0 | 0 | 0% |
| `glob` | 313 | 0 | 0 | 0% |
| `get_issue` | 298 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 256 | 0 | 0 | 0% |
| `commit_and_push` | 256 | 13 | 0 | 5.1% |
| `write` | 236 | 5 | 0 | 2.1% |
| `create_pr` | 208 | 48 | 0 | 23.1% |
| `get_branch` | 182 | 0 | 0 | 0% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `get_pr_diff` | 137 | 0 | 0 | 0% |
| `request_close_issue` | 132 | 1 | 0 | 0.8% |
| `search_code` | 112 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `search_remote_code` | 73 | 28 | 0 | 38.4% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 38 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 2 | 0 | 11.8% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,620 | 78.5% |
| `edit` | 907 | 9.3% |
| `search` | 659 | 6.8% |
| `open` | 336 | 3.5% |
| `verify` | 182 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 159 | 35.4% |
| `japanese` | 141 | 31.4% |
| `project/conventions` | 88 | 19.6% |
| `writing/japanese` | 33 | 7.3% |
| `research/web-search` | 7 | 1.6% |
| `web-search` | 6 | 1.3% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

550 sessions.

**Ran to an end without a report:** 132 of 533 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,521,035,042 tokens** over 627 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 625 of 627 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,211,508 | 5,619,407 | 20,308,488 | 73,718,100 | 1,521,035,042 |
| messages per session | 119 | 292 | 557 | 731 | 82,206 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 226 | 41.1% |
| `engineer` | 179 | 32.5% |
| `atomaton` | 143 | 26% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,004 | 303 | 217 | 2.2% |
| `read` | 9,880 | 62 | 1 | 0.6% |
| `grep` | 6,881 | 145 | 25 | 2.1% |
| `edit` | 3,329 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 614 | 8 | 0 | 1.3% |
| `get_pr` | 592 | 10 | 0 | 1.7% |
| `get_issue_comments` | 584 | 0 | 10 | 0% |
| `get_check_runs` | 580 | 22 | 0 | 3.8% |
| `get_issue` | 569 | 15 | 5 | 2.6% |
| `glob` | 494 | 1 | 1 | 0.2% |
| `load_skill` | 412 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 385 | 0 | 0 | 0% |
| `commit_and_push` | 367 | 21 | 0 | 5.7% |
| `write` | 348 | 6 | 0 | 1.7% |
| `get_branch` | 325 | 0 | 0 | 0% |
| `create_pr` | 309 | 80 | 0 | 25.9% |
| `get_pr_diff` | 228 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 196 | 0 | 0 | 0% |
| `request_close_issue` | 195 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 141 | 0 | 0 | 0% |
| `search_code` | 136 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 96 | 34 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 2 | 0 | 10.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,822 | 77.3% |
| `edit` | 1,230 | 8.8% |
| `search` | 1,057 | 7.5% |
| `open` | 489 | 3.5% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.7% |
| `conventions` | 159 | 25.6% |
| `japanese` | 141 | 22.7% |
| `writing/japanese` | 33 | 5.3% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

575 sessions.

**Ran to an end without a report:** 132 of 533 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,521,035,042 tokens** over 627 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 625 of 627 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,211,508 | 5,619,407 | 20,308,488 | 73,718,100 | 1,521,035,042 |
| messages per session | 113 | 289 | 557 | 731 | 82,352 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 232 | 40.3% |
| `engineer` | 193 | 33.6% |
| `atomaton` | 148 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,004 | 303 | 217 | 2.2% |
| `read` | 9,880 | 62 | 1 | 0.6% |
| `grep` | 6,881 | 145 | 25 | 2.1% |
| `edit` | 3,329 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 614 | 8 | 0 | 1.3% |
| `get_pr` | 592 | 10 | 0 | 1.7% |
| `get_issue_comments` | 584 | 0 | 10 | 0% |
| `get_check_runs` | 580 | 22 | 0 | 3.8% |
| `get_issue` | 569 | 15 | 5 | 2.6% |
| `glob` | 494 | 1 | 1 | 0.2% |
| `load_skill` | 412 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 385 | 0 | 0 | 0% |
| `commit_and_push` | 367 | 21 | 0 | 5.7% |
| `write` | 348 | 6 | 0 | 1.7% |
| `get_branch` | 325 | 0 | 0 | 0% |
| `create_pr` | 309 | 80 | 0 | 25.9% |
| `get_pr_diff` | 228 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 196 | 0 | 0 | 0% |
| `request_close_issue` | 195 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 141 | 0 | 0 | 0% |
| `search_code` | 136 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 96 | 34 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 2 | 0 | 10.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,822 | 77.3% |
| `edit` | 1,230 | 8.8% |
| `search` | 1,057 | 7.5% |
| `open` | 489 | 3.5% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.7% |
| `conventions` | 159 | 25.6% |
| `japanese` | 141 | 22.7% |
| `writing/japanese` | 33 | 5.3% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-02 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
