# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-04.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 814 | 5.5% | 241 | 4,828 | 14 | 13.5 |
| Last 30 days | 1,158 | 8.7% | 254 | 6,099 | 14 | 14.9 |
| Last year | 1,696 | 7.5% | 248 | 10,246 | 14 | 16.0 |
| All time | 1,696 | 7.5% | 248 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,568 |
| `failed` | 112 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

385 sessions.

**Ran to an end without a report:** 113 of 374 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**672,614,243 tokens** over 347 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 4,251,358 | 9,186,465 | 12,578,255 | 672,614,243 |
| messages per session | 108 | 249 | 458 | 598 | 50,693 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 155 | 40.3% |
| `atomaton` | 114 | 29.6% |
| `engineer` | 114 | 29.6% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,284 | 204 | 169 | 2.2% |
| `read` | 6,548 | 57 | 9 | 0.9% |
| `grep` | 3,279 | 46 | 11 | 1.4% |
| `edit` | 1,932 | 34 | 0 | 1.8% |
| `fetch` | 583 | 32 | 0 | 5.5% |
| `load_skill` | 522 | 0 | 0 | 0% |
| `get_check_runs` | 389 | 13 | 0 | 3.3% |
| `get_issue_comments` | 373 | 1 | 1 | 0.3% |
| `get_pr` | 373 | 1 | 2 | 0.3% |
| `list` | 370 | 3 | 0 | 0.8% |
| `get_issue` | 355 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 308 | 4 | 0 | 1.3% |
| `glob` | 280 | 0 | 0 | 0% |
| `commit_and_push` | 259 | 16 | 0 | 6.2% |
| `get_branch` | 243 | 0 | 0 | 0% |
| `write` | 213 | 4 | 0 | 1.9% |
| `create_pr` | 199 | 25 | 0 | 12.6% |
| `get_pr_reviews` | 179 | 0 | 0 | 0% |
| `get_pr_diff` | 151 | 0 | 0 | 0% |
| `search_issues` | 135 | 0 | 0 | 0% |
| `request_close_issue` | 134 | 1 | 0 | 0.7% |
| `merge_pr` | 124 | 0 | 0 | 0% |
| `search_code` | 109 | 0 | 2 | 0% |
| `list_pr_review_comments` | 98 | 0 | 0 | 0% |
| `search_remote_code` | 68 | 21 | 0 | 30.9% |
| `list_prs` | 63 | 0 | 4 | 0% |
| `create_sub_issue` | 54 | 3 | 0 | 5.6% |
| `merge_base_into_branch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 17 | 3 | 0 | 17.6% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,861 | 73.9% |
| `search` | 910 | 9.8% |
| `edit` | 830 | 8.9% |
| `verify` | 360 | 3.9% |
| `open` | 323 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 273 | 52.3% |
| `japanese` | 232 | 44.4% |
| `web-search` | 8 | 1.5% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

504 sessions.

**Ran to an end without a report:** 136 of 487 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,146,869,866 tokens** over 504 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 502 of 504 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,813,909 | 13,477,611 | 29,805,044 | 1,146,869,866 |
| messages per session | 116 | 277 | 425 | 598 | 71,966 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 204 | 40.5% |
| `engineer` | 163 | 32.3% |
| `atomaton` | 134 | 26.6% |
| `architect` | 2 | 0.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,429 | 291 | 215 | 2.2% |
| `read` | 8,959 | 71 | 9 | 0.8% |
| `grep` | 5,406 | 85 | 24 | 1.6% |
| `edit` | 2,639 | 52 | 0 | 2% |
| `fetch` | 1,150 | 87 | 0 | 7.6% |
| `load_skill` | 630 | 6 | 0 | 1% |
| `get_check_runs` | 519 | 15 | 0 | 2.9% |
| `list` | 507 | 5 | 0 | 1% |
| `get_pr` | 505 | 1 | 2 | 0.2% |
| `get_issue_comments` | 483 | 1 | 1 | 0.2% |
| `get_issue` | 448 | 2 | 2 | 0.4% |
| `glob` | 416 | 0 | 0 | 0% |
| `check_merge_readiness` | 393 | 4 | 0 | 1% |
| `commit_and_push` | 345 | 18 | 0 | 5.2% |
| `write` | 307 | 4 | 0 | 1.3% |
| `get_branch` | 298 | 0 | 0 | 0% |
| `create_pr` | 272 | 49 | 0 | 18% |
| `get_pr_reviews` | 228 | 0 | 0 | 0% |
| `get_pr_diff` | 191 | 0 | 0 | 0% |
| `request_close_issue` | 175 | 1 | 0 | 0.6% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `merge_pr` | 155 | 0 | 0 | 0% |
| `search_code` | 142 | 0 | 2 | 0% |
| `list_pr_review_comments` | 133 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 84 | 0 | 4 | 0% |
| `create_sub_issue` | 60 | 3 | 0 | 5% |
| `merge_base_into_branch` | 44 | 2 | 0 | 4.5% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `create_root_issue` | 38 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `sync_branch` | 20 | 5 | 0 | 25% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,415 | 77.6% |
| `edit` | 1,163 | 8.7% |
| `search` | 1,042 | 7.8% |
| `open` | 433 | 3.2% |
| `verify` | 376 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 279 | 42.9% |
| `japanese` | 235 | 36.2% |
| `project/conventions` | 73 | 11.2% |
| `writing/japanese` | 33 | 5.1% |
| `web-search` | 8 | 1.2% |
| `research/web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `invariant-shape` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

721 sessions.

**Ran to an end without a report:** 180 of 697 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,845,931,788 tokens** over 778 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 776 of 778 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,251,353 | 5,490,451 | 17,629,142 | 73,718,100 | 1,845,931,788 |
| messages per session | 115 | 289 | 543 | 731 | 106,303 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 294 | 40.8% |
| `engineer` | 228 | 31.6% |
| `atomaton` | 196 | 27.2% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,255 | 387 | 292 | 2.1% |
| `read` | 13,278 | 94 | 9 | 0.7% |
| `grep` | 8,401 | 162 | 31 | 1.9% |
| `edit` | 4,257 | 79 | 0 | 1.9% |
| `fetch` | 1,662 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 774 | 8 | 0 | 1% |
| `get_check_runs` | 754 | 26 | 0 | 3.4% |
| `get_issue_comments` | 750 | 1 | 11 | 0.1% |
| `get_pr` | 747 | 10 | 2 | 1.3% |
| `get_issue` | 729 | 15 | 7 | 2.1% |
| `load_skill` | 633 | 9 | 0 | 1.4% |
| `glob` | 616 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 539 | 4 | 0 | 0.7% |
| `commit_and_push` | 478 | 26 | 0 | 5.4% |
| `get_branch` | 456 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 391 | 86 | 0 | 22% |
| `get_pr_diff` | 298 | 3 | 0 | 1% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `get_pr_reviews` | 275 | 0 | 0 | 0% |
| `request_close_issue` | 252 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 199 | 0 | 0 | 0% |
| `list_pr_review_comments` | 169 | 0 | 0 | 0% |
| `search_code` | 167 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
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
| `other` | 14,028 | 76.8% |
| `edit` | 1,560 | 8.5% |
| `search` | 1,461 | 8% |
| `verify` | 607 | 3.3% |
| `open` | 599 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 279 | 33.1% |
| `project/conventions` | 241 | 28.6% |
| `japanese` | 235 | 27.9% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

757 sessions.

**Ran to an end without a report:** 180 of 697 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 36 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,845,931,788 tokens** over 778 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 776 of 778 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,251,353 | 5,490,451 | 17,629,142 | 73,718,100 | 1,845,931,788 |
| messages per session | 110 | 284 | 543 | 731 | 106,486 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 301 | 39.8% |
| `engineer` | 251 | 33.2% |
| `atomaton` | 202 | 26.7% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,255 | 387 | 292 | 2.1% |
| `read` | 13,278 | 94 | 9 | 0.7% |
| `grep` | 8,401 | 162 | 31 | 1.9% |
| `edit` | 4,257 | 79 | 0 | 1.9% |
| `fetch` | 1,662 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 774 | 8 | 0 | 1% |
| `get_check_runs` | 754 | 26 | 0 | 3.4% |
| `get_issue_comments` | 750 | 1 | 11 | 0.1% |
| `get_pr` | 747 | 10 | 2 | 1.3% |
| `get_issue` | 729 | 15 | 7 | 2.1% |
| `load_skill` | 633 | 9 | 0 | 1.4% |
| `glob` | 616 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 539 | 4 | 0 | 0.7% |
| `commit_and_push` | 478 | 26 | 0 | 5.4% |
| `get_branch` | 456 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 391 | 86 | 0 | 22% |
| `get_pr_diff` | 298 | 3 | 0 | 1% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `get_pr_reviews` | 275 | 0 | 0 | 0% |
| `request_close_issue` | 252 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 199 | 0 | 0 | 0% |
| `list_pr_review_comments` | 169 | 0 | 0 | 0% |
| `search_code` | 167 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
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
| `other` | 14,028 | 76.8% |
| `edit` | 1,560 | 8.5% |
| `search` | 1,461 | 8% |
| `verify` | 607 | 3.3% |
| `open` | 599 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 279 | 33.1% |
| `project/conventions` | 241 | 28.6% |
| `japanese` | 235 | 27.9% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-04 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-04 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
