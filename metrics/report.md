# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 790 | 5.4% | 236 | 4,828 | 14 | 13.5 |
| Last 30 days | 1,127 | 8.3% | 252 | 6,099 | 14 | 15.2 |
| Last year | 1,643 | 7.2% | 248 | 10,246 | 14 | 16.1 |
| All time | 1,643 | 7.2% | 248 | 10,246 | 14 | 16.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,524 |
| `failed` | 104 |
| `stopped` | 13 |
| `context_limit` | 2 |

## Last 7 days

373 sessions.

**Ran to an end without a report:** 110 of 365 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**653,454,270 tokens** over 347 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 4,200,006 | 8,883,240 | 12,578,255 | 653,454,270 |
| messages per session | 108 | 249 | 458 | 598 | 48,910 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 148 | 39.7% |
| `engineer` | 115 | 30.8% |
| `atomaton` | 108 | 29% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,959 | 204 | 158 | 2.3% |
| `read` | 6,274 | 56 | 9 | 0.9% |
| `grep` | 3,157 | 50 | 11 | 1.6% |
| `edit` | 1,958 | 38 | 0 | 1.9% |
| `fetch` | 576 | 32 | 0 | 5.6% |
| `load_skill` | 511 | 0 | 0 | 0% |
| `get_check_runs` | 376 | 13 | 0 | 3.5% |
| `list` | 370 | 3 | 0 | 0.8% |
| `get_issue_comments` | 366 | 1 | 1 | 0.3% |
| `get_pr` | 360 | 1 | 2 | 0.3% |
| `get_issue` | 341 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 295 | 4 | 0 | 1.4% |
| `glob` | 265 | 0 | 0 | 0% |
| `commit_and_push` | 250 | 16 | 0 | 6.4% |
| `get_branch` | 226 | 0 | 0 | 0% |
| `write` | 218 | 4 | 0 | 1.8% |
| `create_pr` | 191 | 24 | 0 | 12.6% |
| `get_pr_reviews` | 174 | 0 | 0 | 0% |
| `get_pr_diff` | 147 | 0 | 0 | 0% |
| `search_issues` | 140 | 0 | 0 | 0% |
| `request_close_issue` | 130 | 1 | 0 | 0.8% |
| `merge_pr` | 120 | 0 | 0 | 0% |
| `search_code` | 101 | 0 | 2 | 0% |
| `list_pr_review_comments` | 93 | 0 | 0 | 0% |
| `search_remote_code` | 68 | 21 | 0 | 30.9% |
| `list_prs` | 61 | 0 | 4 | 0% |
| `create_sub_issue` | 48 | 3 | 0 | 6.3% |
| `update_pr` | 37 | 1 | 0 | 2.7% |
| `merge_base_into_branch` | 36 | 2 | 0 | 5.6% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `create_root_issue` | 29 | 1 | 0 | 3.4% |
| `launch_sub_agent` | 29 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 11 | 2 | 0 | 18.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,616 | 73.8% |
| `search` | 875 | 9.8% |
| `edit` | 799 | 8.9% |
| `verify` | 352 | 3.9% |
| `open` | 317 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 52.1% |
| `japanese` | 228 | 44.6% |
| `web-search` | 8 | 1.6% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

492 sessions.

**Ran to an end without a report:** 130 of 477 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,103,044,411 tokens** over 496 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 494 of 496 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,141,427 | 13,863,651 | 29,805,044 | 1,103,044,411 |
| messages per session | 115 | 275 | 439 | 598 | 69,788 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 198 | 40.2% |
| `engineer` | 163 | 33.1% |
| `atomaton` | 128 | 26% |
| `architect` | 2 | 0.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,025 | 289 | 208 | 2.2% |
| `read` | 8,616 | 67 | 9 | 0.8% |
| `grep` | 5,214 | 88 | 24 | 1.7% |
| `edit` | 2,640 | 52 | 0 | 2% |
| `fetch` | 1,168 | 90 | 0 | 7.7% |
| `load_skill` | 612 | 6 | 0 | 1% |
| `list` | 505 | 5 | 0 | 1% |
| `get_check_runs` | 503 | 15 | 0 | 3% |
| `get_pr` | 493 | 1 | 2 | 0.2% |
| `get_issue_comments` | 466 | 1 | 1 | 0.2% |
| `get_issue` | 431 | 2 | 2 | 0.5% |
| `glob` | 400 | 0 | 0 | 0% |
| `check_merge_readiness` | 378 | 4 | 0 | 1.1% |
| `commit_and_push` | 341 | 18 | 0 | 5.3% |
| `write` | 308 | 5 | 0 | 1.6% |
| `get_branch` | 285 | 0 | 0 | 0% |
| `create_pr` | 271 | 50 | 0 | 18.5% |
| `get_pr_reviews` | 224 | 0 | 0 | 0% |
| `get_pr_diff` | 194 | 0 | 0 | 0% |
| `request_close_issue` | 176 | 1 | 0 | 0.6% |
| `search_issues` | 165 | 0 | 0 | 0% |
| `merge_pr` | 152 | 0 | 0 | 0% |
| `list_pr_review_comments` | 129 | 0 | 0 | 0% |
| `search_code` | 128 | 0 | 2 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 83 | 0 | 4 | 0% |
| `create_sub_issue` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 41 | 1 | 0 | 2.4% |
| `merge_base_into_branch` | 39 | 2 | 0 | 5.1% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `update_pr` | 37 | 1 | 0 | 2.7% |
| `atoma_builtin__load_skill` | 27 | 1 | 0 | 3.7% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 1 | 0 | 5.9% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 6 | 0 | 37.5% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 14 | 5 | 0 | 35.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,111 | 77.6% |
| `edit` | 1,120 | 8.6% |
| `search` | 998 | 7.7% |
| `open` | 427 | 3.3% |
| `verify` | 369 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 269 | 42.1% |
| `japanese` | 228 | 35.7% |
| `project/conventions` | 78 | 12.2% |
| `writing/japanese` | 33 | 5.2% |
| `web-search` | 8 | 1.3% |
| `research/web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 2 | 0.3% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `invariant-shape` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

701 sessions.

**Ran to an end without a report:** 174 of 680 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,795,748,977 tokens** over 762 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 760 of 762 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 17,629,142 | 73,718,100 | 1,795,748,977 |
| messages per session | 115 | 286 | 543 | 731 | 103,189 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 285 | 40.7% |
| `engineer` | 225 | 32.1% |
| `atomaton` | 188 | 26.8% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,695 | 379 | 281 | 2.1% |
| `read` | 12,844 | 90 | 9 | 0.7% |
| `grep` | 8,180 | 162 | 31 | 2% |
| `edit` | 4,205 | 77 | 0 | 1.8% |
| `fetch` | 1,655 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 763 | 8 | 0 | 1% |
| `get_check_runs` | 735 | 26 | 0 | 3.5% |
| `get_issue_comments` | 729 | 1 | 11 | 0.1% |
| `get_pr` | 729 | 10 | 2 | 1.4% |
| `get_issue` | 708 | 15 | 7 | 2.1% |
| `load_skill` | 615 | 9 | 0 | 1.5% |
| `glob` | 598 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 521 | 4 | 0 | 0.8% |
| `commit_and_push` | 464 | 26 | 0 | 5.6% |
| `get_branch` | 439 | 0 | 0 | 0% |
| `write` | 429 | 6 | 0 | 1.4% |
| `create_pr` | 381 | 85 | 0 | 22.3% |
| `get_pr_diff` | 292 | 3 | 0 | 1% |
| `search_issues` | 274 | 0 | 3 | 0% |
| `get_pr_reviews` | 268 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 194 | 0 | 0 | 0% |
| `list_pr_review_comments` | 163 | 0 | 0 | 0% |
| `search_code` | 153 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 70 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `create_root_issue` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 55 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 37 | 1 | 0 | 2.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 27 | 9 | 0 | 33.3% |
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
| `other` | 13,604 | 76.9% |
| `edit` | 1,490 | 8.4% |
| `search` | 1,412 | 8% |
| `verify` | 599 | 3.4% |
| `open` | 590 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 269 | 32.6% |
| `project/conventions` | 241 | 29.2% |
| `japanese` | 228 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

735 sessions.

**Ran to an end without a report:** 174 of 680 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 34 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,795,748,977 tokens** over 762 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 760 of 762 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 17,629,142 | 73,718,100 | 1,795,748,977 |
| messages per session | 110 | 283 | 543 | 731 | 103,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 292 | 39.7% |
| `engineer` | 246 | 33.5% |
| `atomaton` | 194 | 26.4% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,695 | 379 | 281 | 2.1% |
| `read` | 12,844 | 90 | 9 | 0.7% |
| `grep` | 8,180 | 162 | 31 | 2% |
| `edit` | 4,205 | 77 | 0 | 1.8% |
| `fetch` | 1,655 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 763 | 8 | 0 | 1% |
| `get_check_runs` | 735 | 26 | 0 | 3.5% |
| `get_issue_comments` | 729 | 1 | 11 | 0.1% |
| `get_pr` | 729 | 10 | 2 | 1.4% |
| `get_issue` | 708 | 15 | 7 | 2.1% |
| `load_skill` | 615 | 9 | 0 | 1.5% |
| `glob` | 598 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 521 | 4 | 0 | 0.8% |
| `commit_and_push` | 464 | 26 | 0 | 5.6% |
| `get_branch` | 439 | 0 | 0 | 0% |
| `write` | 429 | 6 | 0 | 1.4% |
| `create_pr` | 381 | 85 | 0 | 22.3% |
| `get_pr_diff` | 292 | 3 | 0 | 1% |
| `search_issues` | 274 | 0 | 3 | 0% |
| `get_pr_reviews` | 268 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 194 | 0 | 0 | 0% |
| `list_pr_review_comments` | 163 | 0 | 0 | 0% |
| `search_code` | 153 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 70 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `create_root_issue` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 55 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 37 | 1 | 0 | 2.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 27 | 9 | 0 | 33.3% |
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
| `other` | 13,604 | 76.9% |
| `edit` | 1,490 | 8.4% |
| `search` | 1,412 | 8% |
| `verify` | 599 | 3.4% |
| `open` | 590 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 269 | 32.6% |
| `project/conventions` | 241 | 29.2% |
| `japanese` | 228 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
