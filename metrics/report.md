# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 774 | 5.3% | 227 | 4,828 | 14 | 13.2 |
| Last 30 days | 1,120 | 8.1% | 245 | 6,099 | 13 | 15.3 |
| Last year | 1,622 | 7.2% | 247 | 10,246 | 14 | 16.0 |
| All time | 1,622 | 7.2% | 247 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,505 |
| `failed` | 103 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

364 sessions.

**Ran to an end without a report:** 109 of 358 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**640,736,774 tokens** over 343 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,184,652 | 4,154,222 | 8,883,240 | 12,578,255 | 640,736,774 |
| messages per session | 108 | 245 | 343 | 543 | 46,806 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 145 | 39.8% |
| `engineer` | 114 | 31.3% |
| `atomaton` | 104 | 28.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,504 | 188 | 142 | 2.2% |
| `read` | 6,007 | 55 | 6 | 0.9% |
| `grep` | 3,089 | 50 | 9 | 1.6% |
| `edit` | 1,842 | 38 | 0 | 2.1% |
| `fetch` | 574 | 29 | 0 | 5.1% |
| `load_skill` | 495 | 0 | 0 | 0% |
| `get_check_runs` | 370 | 13 | 0 | 3.5% |
| `list` | 358 | 3 | 0 | 0.8% |
| `get_issue_comments` | 353 | 1 | 1 | 0.3% |
| `get_pr` | 343 | 1 | 2 | 0.3% |
| `get_issue` | 322 | 1 | 0 | 0.3% |
| `check_merge_readiness` | 285 | 1 | 0 | 0.4% |
| `glob` | 257 | 0 | 0 | 0% |
| `commit_and_push` | 246 | 16 | 0 | 6.5% |
| `get_branch` | 220 | 0 | 0 | 0% |
| `write` | 216 | 4 | 0 | 1.9% |
| `create_pr` | 188 | 24 | 0 | 12.8% |
| `get_pr_reviews` | 168 | 0 | 0 | 0% |
| `get_pr_diff` | 135 | 0 | 0 | 0% |
| `request_close_issue` | 129 | 1 | 0 | 0.8% |
| `search_issues` | 125 | 0 | 0 | 0% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `search_code` | 98 | 0 | 1 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_remote_code` | 65 | 21 | 0 | 32.3% |
| `list_prs` | 57 | 0 | 4 | 0% |
| `create_sub_issue` | 44 | 3 | 0 | 6.8% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 2 | 0 | 6.3% |
| `create_root_issue` | 28 | 1 | 0 | 3.6% |
| `launch_sub_agent` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,354 | 74.7% |
| `edit` | 789 | 9.3% |
| `search` | 770 | 9.1% |
| `open` | 304 | 3.6% |
| `verify` | 287 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 259 | 52.3% |
| `japanese` | 220 | 44.4% |
| `web-search` | 7 | 1.4% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

484 sessions.

**Ran to an end without a report:** 128 of 471 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,088,430,581 tokens** over 491 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 489 of 491 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 5,067,507 | 13,863,651 | 29,805,044 | 1,088,430,581 |
| messages per session | 115 | 268 | 400 | 543 | 67,601 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 194 | 40.1% |
| `engineer` | 162 | 33.5% |
| `atomaton` | 126 | 26% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,546 | 273 | 194 | 2.2% |
| `read` | 8,349 | 66 | 6 | 0.8% |
| `grep` | 5,126 | 88 | 22 | 1.7% |
| `edit` | 2,526 | 52 | 0 | 2.1% |
| `fetch` | 1,167 | 87 | 0 | 7.5% |
| `load_skill` | 596 | 6 | 0 | 1% |
| `get_check_runs` | 493 | 15 | 0 | 3% |
| `list` | 492 | 5 | 0 | 1% |
| `get_pr` | 473 | 1 | 2 | 0.2% |
| `get_issue_comments` | 454 | 1 | 1 | 0.2% |
| `get_issue` | 413 | 2 | 0 | 0.5% |
| `glob` | 394 | 0 | 0 | 0% |
| `check_merge_readiness` | 365 | 1 | 0 | 0.3% |
| `commit_and_push` | 335 | 18 | 0 | 5.4% |
| `write` | 305 | 5 | 0 | 1.6% |
| `get_branch` | 281 | 0 | 0 | 0% |
| `create_pr` | 266 | 49 | 0 | 18.4% |
| `get_pr_reviews` | 217 | 0 | 0 | 0% |
| `get_pr_diff` | 181 | 0 | 0 | 0% |
| `request_close_issue` | 175 | 1 | 0 | 0.6% |
| `search_issues` | 150 | 0 | 0 | 0% |
| `merge_pr` | 146 | 0 | 0 | 0% |
| `list_pr_review_comments` | 126 | 0 | 0 | 0% |
| `search_code` | 126 | 0 | 1 | 0% |
| `search_remote_code` | 89 | 32 | 0 | 36% |
| `list_prs` | 80 | 0 | 4 | 0% |
| `create_sub_issue` | 61 | 3 | 0 | 4.9% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `update_pr` | 36 | 1 | 0 | 2.8% |
| `merge_base_into_branch` | 35 | 2 | 0 | 5.7% |
| `atoma_builtin__load_skill` | 29 | 1 | 0 | 3.4% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 18 | 1 | 0 | 5.6% |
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
| `other` | 9,820 | 78.3% |
| `edit` | 1,114 | 8.9% |
| `search` | 894 | 7.1% |
| `open` | 414 | 3.3% |
| `verify` | 304 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 41.9% |
| `japanese` | 220 | 35.2% |
| `project/conventions` | 79 | 12.6% |
| `writing/japanese` | 33 | 5.3% |
| `research/web-search` | 7 | 1.1% |
| `web-search` | 7 | 1.1% |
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

690 sessions.

**Ran to an end without a report:** 172 of 671 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,778,864,151 tokens** over 754 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 752 of 754 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 17,629,142 | 73,718,100 | 1,778,864,151 |
| messages per session | 115 | 284 | 543 | 731 | 100,788 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 281 | 40.7% |
| `engineer` | 223 | 32.3% |
| `atomaton` | 184 | 26.7% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,180 | 362 | 265 | 2.1% |
| `read` | 12,556 | 89 | 6 | 0.7% |
| `grep` | 8,085 | 162 | 29 | 2% |
| `edit` | 4,089 | 77 | 0 | 1.9% |
| `fetch` | 1,649 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 750 | 8 | 0 | 1.1% |
| `get_check_runs` | 725 | 26 | 0 | 3.6% |
| `get_issue_comments` | 715 | 1 | 11 | 0.1% |
| `get_pr` | 709 | 10 | 2 | 1.4% |
| `get_issue` | 689 | 15 | 5 | 2.2% |
| `load_skill` | 599 | 9 | 0 | 1.5% |
| `glob` | 590 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 508 | 1 | 0 | 0.2% |
| `commit_and_push` | 457 | 26 | 0 | 5.7% |
| `get_branch` | 433 | 0 | 0 | 0% |
| `write` | 425 | 6 | 0 | 1.4% |
| `create_pr` | 375 | 84 | 0 | 22.4% |
| `get_pr_diff` | 279 | 3 | 0 | 1.1% |
| `get_pr_reviews` | 261 | 0 | 0 | 0% |
| `search_issues` | 259 | 0 | 3 | 0% |
| `request_close_issue` | 243 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 188 | 0 | 0 | 0% |
| `list_pr_review_comments` | 160 | 0 | 0 | 0% |
| `search_code` | 150 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 38 | 0 | 33.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `delegate_readonly` | 65 | 0 | 0 | 0% |
| `create_root_issue` | 64 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 53 | 2 | 0 | 3.8% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 37 | 2 | 0 | 5.4% |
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
| `other` | 13,292 | 77.4% |
| `edit` | 1,470 | 8.6% |
| `search` | 1,307 | 7.6% |
| `open` | 577 | 3.4% |
| `verify` | 534 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 32.4% |
| `project/conventions` | 241 | 29.8% |
| `japanese` | 220 | 27.2% |
| `writing/japanese` | 33 | 4.1% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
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

723 sessions.

**Ran to an end without a report:** 172 of 671 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 33 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,778,864,151 tokens** over 754 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 752 of 754 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 17,629,142 | 73,718,100 | 1,778,864,151 |
| messages per session | 110 | 279 | 528 | 731 | 100,962 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 288 | 39.8% |
| `engineer` | 243 | 33.6% |
| `atomaton` | 190 | 26.3% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,180 | 362 | 265 | 2.1% |
| `read` | 12,556 | 89 | 6 | 0.7% |
| `grep` | 8,085 | 162 | 29 | 2% |
| `edit` | 4,089 | 77 | 0 | 1.9% |
| `fetch` | 1,649 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 750 | 8 | 0 | 1.1% |
| `get_check_runs` | 725 | 26 | 0 | 3.6% |
| `get_issue_comments` | 715 | 1 | 11 | 0.1% |
| `get_pr` | 709 | 10 | 2 | 1.4% |
| `get_issue` | 689 | 15 | 5 | 2.2% |
| `load_skill` | 599 | 9 | 0 | 1.5% |
| `glob` | 590 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 508 | 1 | 0 | 0.2% |
| `commit_and_push` | 457 | 26 | 0 | 5.7% |
| `get_branch` | 433 | 0 | 0 | 0% |
| `write` | 425 | 6 | 0 | 1.4% |
| `create_pr` | 375 | 84 | 0 | 22.4% |
| `get_pr_diff` | 279 | 3 | 0 | 1.1% |
| `get_pr_reviews` | 261 | 0 | 0 | 0% |
| `search_issues` | 259 | 0 | 3 | 0% |
| `request_close_issue` | 243 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 188 | 0 | 0 | 0% |
| `list_pr_review_comments` | 160 | 0 | 0 | 0% |
| `search_code` | 150 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 38 | 0 | 33.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `delegate_readonly` | 65 | 0 | 0 | 0% |
| `create_root_issue` | 64 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 53 | 2 | 0 | 3.8% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 37 | 2 | 0 | 5.4% |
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
| `other` | 13,292 | 77.4% |
| `edit` | 1,470 | 8.6% |
| `search` | 1,307 | 7.6% |
| `open` | 577 | 3.4% |
| `verify` | 534 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 32.4% |
| `project/conventions` | 241 | 29.8% |
| `japanese` | 220 | 27.2% |
| `writing/japanese` | 33 | 4.1% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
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
