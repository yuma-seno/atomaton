# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 781 | 5.4% | 230 | 4,828 | 14 | 13.5 |
| Last 30 days | 1,124 | 8.2% | 248 | 6,099 | 14 | 15.3 |
| Last year | 1,634 | 7.2% | 248 | 10,246 | 14 | 16.2 |
| All time | 1,634 | 7.2% | 248 | 10,246 | 14 | 16.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,516 |
| `failed` | 104 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

369 sessions.

**Ran to an end without a report:** 109 of 362 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**642,439,755 tokens** over 344 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,184,652 | 4,154,222 | 8,883,240 | 12,578,255 | 642,439,755 |
| messages per session | 107 | 245 | 395 | 543 | 47,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 147 | 39.8% |
| `engineer` | 114 | 30.9% |
| `atomaton` | 106 | 28.7% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,603 | 195 | 147 | 2.3% |
| `read` | 6,101 | 56 | 7 | 0.9% |
| `grep` | 3,111 | 50 | 9 | 1.6% |
| `edit` | 1,879 | 38 | 0 | 2% |
| `fetch` | 574 | 30 | 0 | 5.2% |
| `load_skill` | 507 | 0 | 0 | 0% |
| `get_check_runs` | 370 | 13 | 0 | 3.5% |
| `list` | 364 | 3 | 0 | 0.8% |
| `get_issue_comments` | 360 | 1 | 1 | 0.3% |
| `get_pr` | 350 | 1 | 2 | 0.3% |
| `get_issue` | 333 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 288 | 2 | 0 | 0.7% |
| `glob` | 260 | 0 | 0 | 0% |
| `commit_and_push` | 245 | 16 | 0 | 6.5% |
| `get_branch` | 224 | 0 | 0 | 0% |
| `write` | 218 | 4 | 0 | 1.8% |
| `create_pr` | 187 | 23 | 0 | 12.3% |
| `get_pr_reviews` | 171 | 0 | 0 | 0% |
| `get_pr_diff` | 142 | 0 | 0 | 0% |
| `search_issues` | 133 | 0 | 0 | 0% |
| `request_close_issue` | 130 | 1 | 0 | 0.8% |
| `merge_pr` | 118 | 0 | 0 | 0% |
| `search_code` | 100 | 0 | 1 | 0% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `search_remote_code` | 66 | 21 | 0 | 31.8% |
| `list_prs` | 60 | 0 | 4 | 0% |
| `create_sub_issue` | 46 | 3 | 0 | 6.5% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `merge_base_into_branch` | 33 | 2 | 0 | 6.1% |
| `create_root_issue` | 29 | 1 | 0 | 3.4% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 1 | 0 | 5.9% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,417 | 74.6% |
| `search` | 790 | 9.2% |
| `edit` | 786 | 9.1% |
| `open` | 305 | 3.5% |
| `verify` | 305 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 263 | 51.9% |
| `japanese` | 227 | 44.8% |
| `web-search` | 8 | 1.6% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

490 sessions.

**Ran to an end without a report:** 129 of 476 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,093,921,301 tokens** over 494 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 492 of 494 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 5,067,507 | 13,863,651 | 29,805,044 | 1,093,921,301 |
| messages per session | 114 | 268 | 408 | 543 | 68,409 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 197 | 40.2% |
| `engineer` | 163 | 33.3% |
| `atomaton` | 127 | 25.9% |
| `architect` | 2 | 0.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,701 | 281 | 197 | 2.2% |
| `read` | 8,457 | 67 | 7 | 0.8% |
| `grep` | 5,168 | 88 | 22 | 1.7% |
| `edit` | 2,562 | 52 | 0 | 2% |
| `fetch` | 1,169 | 88 | 0 | 7.5% |
| `load_skill` | 608 | 6 | 0 | 1% |
| `list` | 499 | 5 | 0 | 1% |
| `get_check_runs` | 497 | 15 | 0 | 3% |
| `get_pr` | 483 | 1 | 2 | 0.2% |
| `get_issue_comments` | 460 | 1 | 1 | 0.2% |
| `get_issue` | 423 | 2 | 1 | 0.5% |
| `glob` | 395 | 0 | 0 | 0% |
| `check_merge_readiness` | 371 | 2 | 0 | 0.5% |
| `commit_and_push` | 336 | 18 | 0 | 5.4% |
| `write` | 309 | 5 | 0 | 1.6% |
| `get_branch` | 284 | 0 | 0 | 0% |
| `create_pr` | 267 | 49 | 0 | 18.4% |
| `get_pr_reviews` | 221 | 0 | 0 | 0% |
| `get_pr_diff` | 189 | 0 | 0 | 0% |
| `request_close_issue` | 177 | 1 | 0 | 0.6% |
| `search_issues` | 158 | 0 | 0 | 0% |
| `merge_pr` | 150 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `search_code` | 127 | 0 | 1 | 0% |
| `search_remote_code` | 90 | 32 | 0 | 35.6% |
| `list_prs` | 83 | 0 | 4 | 0% |
| `create_sub_issue` | 60 | 3 | 0 | 5% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 41 | 1 | 0 | 2.4% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `merge_base_into_branch` | 36 | 2 | 0 | 5.6% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `atoma_builtin__load_skill` | 28 | 1 | 0 | 3.6% |
| `delegate` | 25 | 1 | 0 | 4% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 1 | 0 | 5.9% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,929 | 78.2% |
| `edit` | 1,121 | 8.8% |
| `search` | 914 | 7.2% |
| `open` | 415 | 3.3% |
| `verify` | 322 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 41.8% |
| `japanese` | 227 | 35.7% |
| `project/conventions` | 78 | 12.3% |
| `writing/japanese` | 33 | 5.2% |
| `web-search` | 8 | 1.3% |
| `research/web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `invariant-shape` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

697 sessions.

**Ran to an end without a report:** 173 of 677 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,784,734,462 tokens** over 759 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 757 of 759 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 5,246,133 | 17,629,142 | 73,718,100 | 1,784,734,462 |
| messages per session | 114 | 284 | 543 | 731 | 101,710 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 284 | 40.7% |
| `engineer` | 224 | 32.1% |
| `atomaton` | 186 | 26.7% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,339 | 370 | 270 | 2.1% |
| `read` | 12,671 | 90 | 7 | 0.7% |
| `grep` | 8,134 | 162 | 29 | 2% |
| `edit` | 4,126 | 77 | 0 | 1.9% |
| `fetch` | 1,653 | 129 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 757 | 8 | 0 | 1.1% |
| `get_check_runs` | 729 | 26 | 0 | 3.6% |
| `get_issue_comments` | 723 | 1 | 11 | 0.1% |
| `get_pr` | 719 | 10 | 2 | 1.4% |
| `get_issue` | 700 | 15 | 6 | 2.1% |
| `load_skill` | 611 | 9 | 0 | 1.5% |
| `glob` | 593 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 514 | 2 | 0 | 0.4% |
| `commit_and_push` | 459 | 26 | 0 | 5.7% |
| `get_branch` | 437 | 0 | 0 | 0% |
| `write` | 429 | 6 | 0 | 1.4% |
| `create_pr` | 377 | 84 | 0 | 22.3% |
| `get_pr_diff` | 287 | 3 | 0 | 1% |
| `search_issues` | 267 | 0 | 3 | 0% |
| `get_pr_reviews` | 265 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 192 | 0 | 0 | 0% |
| `list_pr_review_comments` | 162 | 0 | 0 | 0% |
| `search_code` | 152 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `search_remote_code` | 114 | 38 | 0 | 33.3% |
| `create_sub_issue` | 68 | 3 | 0 | 4.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `create_root_issue` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `delegate` | 46 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 2 | 0 | 5.3% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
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
| `other` | 13,405 | 77.3% |
| `edit` | 1,477 | 8.5% |
| `search` | 1,327 | 7.7% |
| `open` | 578 | 3.3% |
| `verify` | 552 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 32.4% |
| `project/conventions` | 241 | 29.4% |
| `japanese` | 227 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.9% |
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

730 sessions.

**Ran to an end without a report:** 173 of 677 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 33 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,784,734,462 tokens** over 759 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 757 of 759 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 5,246,133 | 17,629,142 | 73,718,100 | 1,784,734,462 |
| messages per session | 110 | 281 | 528 | 731 | 101,884 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 291 | 39.9% |
| `engineer` | 244 | 33.4% |
| `atomaton` | 192 | 26.3% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,339 | 370 | 270 | 2.1% |
| `read` | 12,671 | 90 | 7 | 0.7% |
| `grep` | 8,134 | 162 | 29 | 2% |
| `edit` | 4,126 | 77 | 0 | 1.9% |
| `fetch` | 1,653 | 129 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 757 | 8 | 0 | 1.1% |
| `get_check_runs` | 729 | 26 | 0 | 3.6% |
| `get_issue_comments` | 723 | 1 | 11 | 0.1% |
| `get_pr` | 719 | 10 | 2 | 1.4% |
| `get_issue` | 700 | 15 | 6 | 2.1% |
| `load_skill` | 611 | 9 | 0 | 1.5% |
| `glob` | 593 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 514 | 2 | 0 | 0.4% |
| `commit_and_push` | 459 | 26 | 0 | 5.7% |
| `get_branch` | 437 | 0 | 0 | 0% |
| `write` | 429 | 6 | 0 | 1.4% |
| `create_pr` | 377 | 84 | 0 | 22.3% |
| `get_pr_diff` | 287 | 3 | 0 | 1% |
| `search_issues` | 267 | 0 | 3 | 0% |
| `get_pr_reviews` | 265 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 192 | 0 | 0 | 0% |
| `list_pr_review_comments` | 162 | 0 | 0 | 0% |
| `search_code` | 152 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `search_remote_code` | 114 | 38 | 0 | 33.3% |
| `create_sub_issue` | 68 | 3 | 0 | 4.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `create_root_issue` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `delegate` | 46 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 2 | 0 | 5.3% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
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
| `other` | 13,405 | 77.3% |
| `edit` | 1,477 | 8.5% |
| `search` | 1,327 | 7.7% |
| `open` | 578 | 3.3% |
| `verify` | 552 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 32.4% |
| `project/conventions` | 241 | 29.4% |
| `japanese` | 227 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.9% |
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
