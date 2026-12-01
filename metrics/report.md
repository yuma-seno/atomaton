# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 449 | 8.2% | 172 | 3,219 | 11 | 11.9 |
| Last 30 days | 843 | 9.8% | 215 | 6,099 | 11 | 15.7 |
| Last year | 1,283 | 8.5% | 235 | 10,246 | 13 | 16.3 |
| All time | 1,283 | 8.5% | 235 | 10,246 | 13 | 16.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,174 |
| `failed` | 98 |
| `stopped` | 11 |

## Last 7 days

202 sessions.

**Ran to an end without a report:** 62 of 199 sessions whose last run the core recorded as `completed` — 31.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**312,070,112 tokens** over 195 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 976,413 | 3,624,469 | 8,883,240 | 11,128,319 | 312,070,112 |
| messages per session | 102 | 232 | 315 | 395 | 24,550 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 82 | 40.6% |
| `engineer` | 63 | 31.2% |
| `atomaton` | 56 | 27.7% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,482 | 108 | 86 | 2.4% |
| `read` | 2,886 | 21 | 0 | 0.7% |
| `grep` | 1,674 | 24 | 5 | 1.4% |
| `edit` | 1,044 | 29 | 0 | 2.8% |
| `fetch` | 343 | 17 | 0 | 5% |
| `load_skill` | 283 | 0 | 0 | 0% |
| `get_check_runs` | 208 | 8 | 0 | 3.8% |
| `get_pr` | 208 | 1 | 4 | 0.5% |
| `list` | 202 | 3 | 0 | 1.5% |
| `get_issue_comments` | 200 | 0 | 0 | 0% |
| `get_issue` | 184 | 1 | 0 | 0.5% |
| `glob` | 149 | 0 | 0 | 0% |
| `check_merge_readiness` | 146 | 0 | 0 | 0% |
| `commit_and_push` | 143 | 11 | 0 | 7.7% |
| `write` | 126 | 4 | 0 | 3.2% |
| `create_pr` | 118 | 22 | 0 | 18.6% |
| `get_branch` | 105 | 0 | 0 | 0% |
| `get_pr_reviews` | 95 | 0 | 0 | 0% |
| `search_code` | 78 | 0 | 0 | 0% |
| `get_pr_diff` | 77 | 0 | 0 | 0% |
| `request_close_issue` | 76 | 1 | 0 | 1.3% |
| `merge_pr` | 67 | 0 | 0 | 0% |
| `list_pr_review_comments` | 55 | 0 | 0 | 0% |
| `search_issues` | 53 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 2 | 0 | 16.7% |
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
| `other` | 3,277 | 73.1% |
| `edit` | 480 | 10.7% |
| `search` | 395 | 8.8% |
| `open` | 173 | 3.9% |
| `verify` | 157 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 147 | 51.9% |
| `japanese` | 129 | 45.6% |
| `web-search` | 2 | 0.7% |
| `environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

334 sessions.

**Ran to an end without a report:** 82 of 324 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**788,523,541 tokens** over 364 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 362 of 364 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,131,976 | 5,175,119 | 17,629,142 | 29,805,044 | 788,523,541 |
| messages per session | 115 | 275 | 400 | 439 | 46,759 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 136 | 40.7% |
| `engineer` | 115 | 34.4% |
| `atomaton` | 81 | 24.3% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,759 | 207 | 145 | 2.4% |
| `read` | 5,371 | 33 | 0 | 0.6% |
| `grep` | 3,840 | 67 | 18 | 1.7% |
| `edit` | 1,771 | 43 | 0 | 2.4% |
| `fetch` | 959 | 75 | 0 | 7.8% |
| `load_skill` | 382 | 7 | 0 | 1.8% |
| `get_pr` | 355 | 1 | 4 | 0.3% |
| `list` | 355 | 5 | 0 | 1.4% |
| `get_check_runs` | 349 | 11 | 0 | 3.2% |
| `get_issue_comments` | 312 | 0 | 0 | 0% |
| `glob` | 300 | 0 | 0 | 0% |
| `get_issue` | 280 | 2 | 0 | 0.7% |
| `commit_and_push` | 240 | 13 | 0 | 5.4% |
| `check_merge_readiness` | 239 | 0 | 0 | 0% |
| `write` | 219 | 5 | 0 | 2.3% |
| `create_pr` | 199 | 48 | 0 | 24.1% |
| `get_branch` | 175 | 0 | 0 | 0% |
| `get_pr_reviews` | 150 | 0 | 0 | 0% |
| `get_pr_diff` | 129 | 0 | 0 | 0% |
| `request_close_issue` | 125 | 1 | 0 | 0.8% |
| `search_code` | 106 | 0 | 0 | 0% |
| `merge_pr` | 101 | 0 | 0 | 0% |
| `list_pr_review_comments` | 95 | 0 | 0 | 0% |
| `search_issues` | 79 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 38 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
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
| `other` | 6,922 | 79% |
| `edit` | 830 | 9.5% |
| `search` | 534 | 6.1% |
| `open` | 293 | 3.3% |
| `verify` | 180 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 147 | 34.9% |
| `japanese` | 129 | 30.6% |
| `project/conventions` | 88 | 20.9% |
| `writing/japanese` | 33 | 7.8% |
| `research/web-search` | 7 | 1.7% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `web-search` | 2 | 0.5% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

525 sessions.

**Ran to an end without a report:** 124 of 509 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,446,515,204 tokens** over 604 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 602 of 604 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 20,308,488 | 73,718,100 | 1,446,515,204 |
| messages per session | 115 | 292 | 557 | 731 | 78,111 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 217 | 41.3% |
| `engineer` | 170 | 32.4% |
| `atomaton` | 136 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,059 | 280 | 214 | 2.1% |
| `read` | 9,378 | 55 | 8 | 0.6% |
| `grep` | 6,655 | 136 | 26 | 2% |
| `edit` | 3,277 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,404 | 115 | 0 | 8.2% |
| `list` | 594 | 8 | 0 | 1.3% |
| `get_pr` | 573 | 10 | 7 | 1.7% |
| `get_check_runs` | 563 | 21 | 0 | 3.7% |
| `get_issue_comments` | 562 | 0 | 10 | 0% |
| `get_issue` | 551 | 15 | 5 | 2.7% |
| `glob` | 481 | 1 | 1 | 0.2% |
| `load_skill` | 384 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 368 | 0 | 0 | 0% |
| `commit_and_push` | 351 | 21 | 0 | 6% |
| `write` | 331 | 6 | 0 | 1.8% |
| `get_branch` | 318 | 0 | 0 | 0% |
| `create_pr` | 300 | 80 | 0 | 26.7% |
| `get_pr_diff` | 220 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 188 | 2 | 0 | 1.1% |
| `get_pr_reviews` | 187 | 0 | 0 | 0% |
| `search_issues` | 187 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 138 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 124 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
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
| `sync_branch` | 24 | 9 | 0 | 37.5% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 2 | 0 | 11.8% |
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
| `other` | 10,124 | 77.5% |
| `edit` | 1,153 | 8.8% |
| `search` | 932 | 7.1% |
| `open` | 446 | 3.4% |
| `verify` | 404 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 40.6% |
| `conventions` | 147 | 24.7% |
| `japanese` | 129 | 21.7% |
| `writing/japanese` | 33 | 5.6% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `web-search` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

549 sessions.

**Ran to an end without a report:** 124 of 509 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,446,515,204 tokens** over 604 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 602 of 604 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 20,308,488 | 73,718,100 | 1,446,515,204 |
| messages per session | 111 | 289 | 557 | 731 | 78,253 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 223 | 40.6% |
| `engineer` | 183 | 33.3% |
| `atomaton` | 141 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,059 | 280 | 214 | 2.1% |
| `read` | 9,378 | 55 | 8 | 0.6% |
| `grep` | 6,655 | 136 | 26 | 2% |
| `edit` | 3,277 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,404 | 115 | 0 | 8.2% |
| `list` | 594 | 8 | 0 | 1.3% |
| `get_pr` | 573 | 10 | 7 | 1.7% |
| `get_check_runs` | 563 | 21 | 0 | 3.7% |
| `get_issue_comments` | 562 | 0 | 10 | 0% |
| `get_issue` | 551 | 15 | 5 | 2.7% |
| `glob` | 481 | 1 | 1 | 0.2% |
| `load_skill` | 384 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 368 | 0 | 0 | 0% |
| `commit_and_push` | 351 | 21 | 0 | 6% |
| `write` | 331 | 6 | 0 | 1.8% |
| `get_branch` | 318 | 0 | 0 | 0% |
| `create_pr` | 300 | 80 | 0 | 26.7% |
| `get_pr_diff` | 220 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 188 | 2 | 0 | 1.1% |
| `get_pr_reviews` | 187 | 0 | 0 | 0% |
| `search_issues` | 187 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 138 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 124 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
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
| `sync_branch` | 24 | 9 | 0 | 37.5% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 2 | 0 | 11.8% |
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
| `other` | 10,124 | 77.5% |
| `edit` | 1,153 | 8.8% |
| `search` | 932 | 7.1% |
| `open` | 446 | 3.4% |
| `verify` | 404 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 40.6% |
| `conventions` | 147 | 24.7% |
| `japanese` | 129 | 21.7% |
| `writing/japanese` | 33 | 5.6% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `web-search` | 2 | 0.3% |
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
