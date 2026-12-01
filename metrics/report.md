# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 434 | 8.5% | 172 | 3,219 | 11 | 12.0 |
| Last 30 days | 828 | 10% | 220 | 6,099 | 11 | 16.0 |
| Last year | 1,268 | 8.6% | 235 | 10,246 | 12 | 16.5 |
| All time | 1,268 | 8.6% | 235 | 10,246 | 12 | 16.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,159 |
| `failed` | 98 |
| `stopped` | 11 |

## Last 7 days

194 sessions.

**Ran to an end without a report:** 60 of 191 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**304,432,142 tokens** over 188 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,021,179 | 3,663,305 | 8,883,240 | 11,128,319 | 304,432,142 |
| messages per session | 102 | 235 | 343 | 395 | 23,635 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 78 | 40.2% |
| `engineer` | 60 | 30.9% |
| `atomaton` | 55 | 28.4% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,268 | 105 | 84 | 2.5% |
| `read` | 2,811 | 21 | 0 | 0.7% |
| `grep` | 1,627 | 24 | 5 | 1.5% |
| `edit` | 1,021 | 29 | 0 | 2.8% |
| `fetch` | 289 | 13 | 0 | 4.5% |
| `load_skill` | 276 | 0 | 0 | 0% |
| `get_pr` | 198 | 1 | 4 | 0.5% |
| `list` | 198 | 3 | 0 | 1.5% |
| `get_check_runs` | 195 | 7 | 0 | 3.6% |
| `get_issue_comments` | 192 | 0 | 0 | 0% |
| `get_issue` | 179 | 1 | 0 | 0.6% |
| `glob` | 146 | 0 | 0 | 0% |
| `check_merge_readiness` | 140 | 0 | 0 | 0% |
| `commit_and_push` | 136 | 11 | 0 | 8.1% |
| `write` | 123 | 4 | 0 | 3.3% |
| `create_pr` | 113 | 22 | 0 | 19.5% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 91 | 0 | 0 | 0% |
| `search_code` | 78 | 0 | 0 | 0% |
| `request_close_issue` | 75 | 1 | 0 | 1.3% |
| `get_pr_diff` | 72 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 52 | 0 | 0 | 0% |
| `search_issues` | 52 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 29 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `delegate` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 2 | 0 | 25% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,153 | 73.9% |
| `edit` | 469 | 11% |
| `search` | 357 | 8.4% |
| `verify` | 155 | 3.6% |
| `open` | 134 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 144 | 52.2% |
| `japanese` | 126 | 45.7% |
| `environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

326 sessions.

**Ran to an end without a report:** 80 of 316 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**780,885,571 tokens** over 357 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 355 of 357 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,135,642 | 5,490,451 | 17,629,142 | 29,805,044 | 780,885,571 |
| messages per session | 115 | 279 | 400 | 439 | 45,844 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 132 | 40.5% |
| `engineer` | 112 | 34.4% |
| `atomaton` | 80 | 24.5% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,545 | 204 | 143 | 2.4% |
| `read` | 5,296 | 33 | 0 | 0.6% |
| `grep` | 3,793 | 67 | 18 | 1.8% |
| `edit` | 1,748 | 43 | 0 | 2.5% |
| `fetch` | 905 | 71 | 0 | 7.8% |
| `load_skill` | 375 | 7 | 0 | 1.9% |
| `list` | 351 | 5 | 0 | 1.4% |
| `get_pr` | 345 | 1 | 4 | 0.3% |
| `get_check_runs` | 336 | 10 | 0 | 3% |
| `get_issue_comments` | 304 | 0 | 0 | 0% |
| `glob` | 297 | 0 | 0 | 0% |
| `get_issue` | 275 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 233 | 0 | 0 | 0% |
| `commit_and_push` | 233 | 13 | 0 | 5.6% |
| `write` | 216 | 5 | 0 | 2.3% |
| `create_pr` | 194 | 48 | 0 | 24.7% |
| `get_branch` | 173 | 0 | 0 | 0% |
| `get_pr_reviews` | 146 | 0 | 0 | 0% |
| `get_pr_diff` | 124 | 0 | 0 | 0% |
| `request_close_issue` | 124 | 1 | 0 | 0.8% |
| `search_code` | 106 | 0 | 0 | 0% |
| `merge_pr` | 99 | 0 | 0 | 0% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `search_issues` | 78 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 37 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 2 | 0 | 14.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 13 | 6 | 0 | 46.2% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,798 | 79.6% |
| `edit` | 819 | 9.6% |
| `search` | 496 | 5.8% |
| `open` | 254 | 3% |
| `verify` | 178 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 144 | 34.8% |
| `japanese` | 126 | 30.4% |
| `project/conventions` | 88 | 21.3% |
| `writing/japanese` | 33 | 8% |
| `research/web-search` | 7 | 1.7% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last year

517 sessions.

**Ran to an end without a report:** 122 of 501 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,438,877,234 tokens** over 597 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 595 of 597 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,530,003 | 21,812,397 | 73,718,100 | 1,438,877,234 |
| messages per session | 115 | 292 | 557 | 731 | 77,196 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 213 | 41.2% |
| `engineer` | 167 | 32.3% |
| `atomaton` | 135 | 26.1% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,845 | 277 | 212 | 2.2% |
| `read` | 9,303 | 55 | 8 | 0.6% |
| `grep` | 6,608 | 136 | 26 | 2.1% |
| `edit` | 3,254 | 67 | 0 | 2.1% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,350 | 111 | 0 | 8.2% |
| `list` | 590 | 8 | 0 | 1.4% |
| `get_pr` | 563 | 10 | 7 | 1.8% |
| `get_issue_comments` | 554 | 0 | 10 | 0% |
| `get_check_runs` | 550 | 20 | 0 | 3.6% |
| `get_issue` | 546 | 15 | 5 | 2.7% |
| `glob` | 478 | 1 | 1 | 0.2% |
| `load_skill` | 377 | 9 | 0 | 2.4% |
| `check_merge_readiness` | 362 | 0 | 0 | 0% |
| `commit_and_push` | 344 | 21 | 0 | 6.1% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 316 | 0 | 0 | 0% |
| `create_pr` | 295 | 80 | 0 | 27.1% |
| `get_pr_diff` | 215 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 187 | 2 | 0 | 1.1% |
| `search_issues` | 186 | 0 | 3 | 0% |
| `get_pr_reviews` | 183 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 136 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 121 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 24 | 9 | 0 | 37.5% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 2 | 0 | 12.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `other` | 10,000 | 77.9% |
| `edit` | 1,142 | 8.9% |
| `search` | 894 | 7% |
| `open` | 407 | 3.2% |
| `verify` | 402 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 41.1% |
| `conventions` | 144 | 24.5% |
| `japanese` | 126 | 21.5% |
| `writing/japanese` | 33 | 5.6% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

541 sessions.

**Ran to an end without a report:** 122 of 501 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,438,877,234 tokens** over 597 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 595 of 597 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,530,003 | 21,812,397 | 73,718,100 | 1,438,877,234 |
| messages per session | 111 | 289 | 557 | 731 | 77,338 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 219 | 40.5% |
| `engineer` | 180 | 33.3% |
| `atomaton` | 140 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,845 | 277 | 212 | 2.2% |
| `read` | 9,303 | 55 | 8 | 0.6% |
| `grep` | 6,608 | 136 | 26 | 2.1% |
| `edit` | 3,254 | 67 | 0 | 2.1% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,350 | 111 | 0 | 8.2% |
| `list` | 590 | 8 | 0 | 1.4% |
| `get_pr` | 563 | 10 | 7 | 1.8% |
| `get_issue_comments` | 554 | 0 | 10 | 0% |
| `get_check_runs` | 550 | 20 | 0 | 3.6% |
| `get_issue` | 546 | 15 | 5 | 2.7% |
| `glob` | 478 | 1 | 1 | 0.2% |
| `load_skill` | 377 | 9 | 0 | 2.4% |
| `check_merge_readiness` | 362 | 0 | 0 | 0% |
| `commit_and_push` | 344 | 21 | 0 | 6.1% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 316 | 0 | 0 | 0% |
| `create_pr` | 295 | 80 | 0 | 27.1% |
| `get_pr_diff` | 215 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 187 | 2 | 0 | 1.1% |
| `search_issues` | 186 | 0 | 3 | 0% |
| `get_pr_reviews` | 183 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 136 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 121 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 24 | 9 | 0 | 37.5% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 2 | 0 | 12.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `other` | 10,000 | 77.9% |
| `edit` | 1,142 | 8.9% |
| `search` | 894 | 7% |
| `open` | 407 | 3.2% |
| `verify` | 402 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 41.1% |
| `conventions` | 144 | 24.5% |
| `japanese` | 126 | 21.5% |
| `writing/japanese` | 33 | 5.6% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-01 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
