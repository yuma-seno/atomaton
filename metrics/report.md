# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-04.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 797 | 4.8% | 237 | 4,828 | 14 | 13.5 |
| Last 30 days | 1,137 | 8.3% | 251 | 6,099 | 14 | 14.9 |
| Last year | 1,675 | 7.2% | 247 | 10,246 | 14 | 16.0 |
| All time | 1,675 | 7.2% | 247 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,554 |
| `failed` | 106 |
| `stopped` | 13 |
| `context_limit` | 2 |

## Last 7 days

381 sessions.

**Ran to an end without a report:** 113 of 373 sessions whose last run the core recorded as `completed` — 30.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**675,837,064 tokens** over 344 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 4,338,372 | 9,186,465 | 12,578,255 | 675,837,064 |
| messages per session | 109 | 246 | 458 | 598 | 50,411 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 153 | 40.2% |
| `engineer` | 115 | 30.2% |
| `atomaton` | 111 | 29.1% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,172 | 201 | 165 | 2.2% |
| `read` | 6,594 | 57 | 9 | 0.9% |
| `grep` | 3,290 | 48 | 11 | 1.5% |
| `edit` | 1,936 | 33 | 0 | 1.7% |
| `fetch` | 581 | 32 | 0 | 5.5% |
| `load_skill` | 520 | 0 | 0 | 0% |
| `get_check_runs` | 384 | 13 | 0 | 3.4% |
| `get_issue_comments` | 378 | 1 | 1 | 0.3% |
| `list` | 375 | 3 | 0 | 0.8% |
| `get_pr` | 366 | 1 | 2 | 0.3% |
| `get_issue` | 350 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 299 | 4 | 0 | 1.3% |
| `glob` | 271 | 0 | 0 | 0% |
| `commit_and_push` | 254 | 16 | 0 | 6.3% |
| `get_branch` | 236 | 0 | 0 | 0% |
| `write` | 214 | 4 | 0 | 1.9% |
| `create_pr` | 195 | 24 | 0 | 12.3% |
| `get_pr_reviews` | 177 | 0 | 0 | 0% |
| `get_pr_diff` | 148 | 0 | 0 | 0% |
| `search_issues` | 143 | 0 | 0 | 0% |
| `request_close_issue` | 134 | 1 | 0 | 0.7% |
| `merge_pr` | 123 | 0 | 0 | 0% |
| `search_code` | 111 | 0 | 2 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_remote_code` | 68 | 21 | 0 | 30.9% |
| `list_prs` | 61 | 0 | 4 | 0% |
| `create_sub_issue` | 49 | 3 | 0 | 6.1% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `merge_base_into_branch` | 38 | 2 | 0 | 5.3% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `launch_sub_agent` | 30 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 14 | 3 | 0 | 21.4% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,767 | 73.8% |
| `search` | 914 | 10% |
| `edit` | 813 | 8.9% |
| `verify` | 358 | 3.9% |
| `open` | 320 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 270 | 51.9% |
| `japanese` | 232 | 44.6% |
| `web-search` | 8 | 1.5% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

497 sessions.

**Ran to an end without a report:** 135 of 483 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,143,645,323 tokens** over 499 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 497 of 499 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,892,619 | 13,863,651 | 29,805,044 | 1,143,645,323 |
| messages per session | 116 | 277 | 439 | 598 | 71,183 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 202 | 40.6% |
| `engineer` | 163 | 32.8% |
| `atomaton` | 129 | 26% |
| `architect` | 2 | 0.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,263 | 287 | 211 | 2.2% |
| `read` | 8,924 | 69 | 9 | 0.8% |
| `grep` | 5,368 | 85 | 24 | 1.6% |
| `edit` | 2,631 | 51 | 0 | 1.9% |
| `fetch` | 1,148 | 87 | 0 | 7.6% |
| `load_skill` | 623 | 6 | 0 | 1% |
| `get_check_runs` | 513 | 15 | 0 | 2.9% |
| `list` | 502 | 5 | 0 | 1% |
| `get_pr` | 496 | 1 | 2 | 0.2% |
| `get_issue_comments` | 476 | 1 | 1 | 0.2% |
| `get_issue` | 436 | 2 | 2 | 0.5% |
| `glob` | 407 | 0 | 0 | 0% |
| `check_merge_readiness` | 383 | 4 | 0 | 1% |
| `commit_and_push` | 339 | 18 | 0 | 5.3% |
| `write` | 307 | 4 | 0 | 1.3% |
| `get_branch` | 291 | 0 | 0 | 0% |
| `create_pr` | 268 | 48 | 0 | 17.9% |
| `get_pr_reviews` | 226 | 0 | 0 | 0% |
| `get_pr_diff` | 188 | 0 | 0 | 0% |
| `request_close_issue` | 174 | 1 | 0 | 0.6% |
| `search_issues` | 167 | 0 | 0 | 0% |
| `merge_pr` | 154 | 0 | 0 | 0% |
| `search_code` | 138 | 0 | 2 | 0% |
| `list_pr_review_comments` | 131 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 81 | 0 | 4 | 0% |
| `create_sub_issue` | 55 | 3 | 0 | 5.5% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `create_root_issue` | 38 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `list_issues` | 19 | 1 | 0 | 5.3% |
| `sync_branch` | 17 | 5 | 0 | 29.4% |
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
| `other` | 10,285 | 77.5% |
| `edit` | 1,145 | 8.6% |
| `search` | 1,032 | 7.8% |
| `open` | 427 | 3.2% |
| `verify` | 374 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 275 | 42.8% |
| `japanese` | 232 | 36.1% |
| `project/conventions` | 73 | 11.4% |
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

714 sessions.

**Ran to an end without a report:** 179 of 693 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,842,707,245 tokens** over 773 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 771 of 773 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,490,451 | 17,629,142 | 73,718,100 | 1,842,707,245 |
| messages per session | 115 | 289 | 543 | 731 | 105,520 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 292 | 40.9% |
| `engineer` | 228 | 31.9% |
| `atomaton` | 191 | 26.8% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,089 | 383 | 288 | 2.1% |
| `read` | 13,243 | 92 | 9 | 0.7% |
| `grep` | 8,363 | 162 | 31 | 1.9% |
| `edit` | 4,249 | 78 | 0 | 1.8% |
| `fetch` | 1,660 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 769 | 8 | 0 | 1% |
| `get_check_runs` | 748 | 26 | 0 | 3.5% |
| `get_issue_comments` | 743 | 1 | 11 | 0.1% |
| `get_pr` | 738 | 10 | 2 | 1.4% |
| `get_issue` | 717 | 15 | 7 | 2.1% |
| `load_skill` | 626 | 9 | 0 | 1.4% |
| `glob` | 607 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 529 | 4 | 0 | 0.8% |
| `commit_and_push` | 472 | 26 | 0 | 5.5% |
| `get_branch` | 449 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 387 | 85 | 0 | 22% |
| `get_pr_diff` | 295 | 3 | 0 | 1% |
| `search_issues` | 277 | 0 | 3 | 0% |
| `get_pr_reviews` | 273 | 0 | 0 | 0% |
| `request_close_issue` | 251 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 198 | 0 | 0 | 0% |
| `list_pr_review_comments` | 167 | 0 | 0 | 0% |
| `search_code` | 163 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 56 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 33 | 1 | 0 | 3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `sync_branch` | 30 | 10 | 0 | 33.3% |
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
| `other` | 13,898 | 76.8% |
| `edit` | 1,542 | 8.5% |
| `search` | 1,451 | 8% |
| `verify` | 605 | 3.3% |
| `open` | 593 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 275 | 32.9% |
| `project/conventions` | 241 | 28.8% |
| `japanese` | 232 | 27.8% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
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

750 sessions.

**Ran to an end without a report:** 179 of 693 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 36 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,842,707,245 tokens** over 773 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 771 of 773 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,490,451 | 17,629,142 | 73,718,100 | 1,842,707,245 |
| messages per session | 111 | 284 | 543 | 731 | 105,703 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 299 | 39.9% |
| `engineer` | 251 | 33.5% |
| `atomaton` | 197 | 26.3% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,089 | 383 | 288 | 2.1% |
| `read` | 13,243 | 92 | 9 | 0.7% |
| `grep` | 8,363 | 162 | 31 | 1.9% |
| `edit` | 4,249 | 78 | 0 | 1.8% |
| `fetch` | 1,660 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 769 | 8 | 0 | 1% |
| `get_check_runs` | 748 | 26 | 0 | 3.5% |
| `get_issue_comments` | 743 | 1 | 11 | 0.1% |
| `get_pr` | 738 | 10 | 2 | 1.4% |
| `get_issue` | 717 | 15 | 7 | 2.1% |
| `load_skill` | 626 | 9 | 0 | 1.4% |
| `glob` | 607 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 529 | 4 | 0 | 0.8% |
| `commit_and_push` | 472 | 26 | 0 | 5.5% |
| `get_branch` | 449 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 387 | 85 | 0 | 22% |
| `get_pr_diff` | 295 | 3 | 0 | 1% |
| `search_issues` | 277 | 0 | 3 | 0% |
| `get_pr_reviews` | 273 | 0 | 0 | 0% |
| `request_close_issue` | 251 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 198 | 0 | 0 | 0% |
| `list_pr_review_comments` | 167 | 0 | 0 | 0% |
| `search_code` | 163 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 56 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 33 | 1 | 0 | 3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `sync_branch` | 30 | 10 | 0 | 33.3% |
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
| `other` | 13,898 | 76.8% |
| `edit` | 1,542 | 8.5% |
| `search` | 1,451 | 8% |
| `verify` | 605 | 3.3% |
| `open` | 593 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 275 | 32.9% |
| `project/conventions` | 241 | 28.8% |
| `japanese` | 232 | 27.8% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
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
