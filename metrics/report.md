# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 427 | 8.7% | 169 | 3,219 | 11 | 12.1 |
| Last 30 days | 821 | 10.1% | 217 | 6,099 | 11 | 16.0 |
| Last year | 1,261 | 8.6% | 235 | 10,246 | 12 | 16.5 |
| All time | 1,261 | 8.6% | 235 | 10,246 | 12 | 16.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,152 |
| `failed` | 98 |
| `stopped` | 11 |

## Last 7 days

190 sessions.

**Ran to an end without a report:** 58 of 187 sessions whose last run the core recorded as `completed` — 31%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**292,907,911 tokens** over 185 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 976,413 | 3,376,434 | 8,883,240 | 11,128,319 | 292,907,911 |
| messages per session | 102 | 236 | 343 | 395 | 23,129 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 77 | 40.5% |
| `engineer` | 58 | 30.5% |
| `atomaton` | 54 | 28.4% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,172 | 102 | 84 | 2.4% |
| `read` | 2,735 | 21 | 0 | 0.8% |
| `grep` | 1,597 | 24 | 5 | 1.5% |
| `edit` | 1,003 | 28 | 0 | 2.8% |
| `fetch` | 283 | 11 | 0 | 3.9% |
| `load_skill` | 270 | 0 | 0 | 0% |
| `list` | 197 | 3 | 0 | 1.5% |
| `get_pr` | 193 | 1 | 4 | 0.5% |
| `get_check_runs` | 190 | 7 | 0 | 3.7% |
| `get_issue_comments` | 187 | 0 | 0 | 0% |
| `get_issue` | 177 | 1 | 0 | 0.6% |
| `glob` | 146 | 0 | 0 | 0% |
| `check_merge_readiness` | 139 | 0 | 0 | 0% |
| `commit_and_push` | 133 | 11 | 0 | 8.3% |
| `write` | 123 | 4 | 0 | 3.3% |
| `create_pr` | 110 | 21 | 0 | 19.1% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `search_code` | 78 | 0 | 0 | 0% |
| `request_close_issue` | 73 | 1 | 0 | 1.4% |
| `get_pr_diff` | 70 | 0 | 0 | 0% |
| `merge_pr` | 64 | 0 | 0 | 0% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `search_issues` | 51 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 29 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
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
| `other` | 3,088 | 74% |
| `edit` | 465 | 11.1% |
| `search` | 339 | 8.1% |
| `verify` | 152 | 3.6% |
| `open` | 128 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 141 | 52.2% |
| `japanese` | 123 | 45.6% |
| `environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

322 sessions.

**Ran to an end without a report:** 78 of 312 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**769,361,340 tokens** over 354 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 352 of 354 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,131,976 | 5,175,119 | 17,629,142 | 29,805,044 | 769,361,340 |
| messages per session | 115 | 279 | 400 | 439 | 45,338 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 131 | 40.7% |
| `engineer` | 110 | 34.2% |
| `atomaton` | 79 | 24.5% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,449 | 201 | 143 | 2.4% |
| `read` | 5,220 | 33 | 0 | 0.6% |
| `grep` | 3,763 | 67 | 18 | 1.8% |
| `edit` | 1,730 | 42 | 0 | 2.4% |
| `fetch` | 899 | 69 | 0 | 7.7% |
| `load_skill` | 369 | 7 | 0 | 1.9% |
| `list` | 350 | 5 | 0 | 1.4% |
| `get_pr` | 340 | 1 | 4 | 0.3% |
| `get_check_runs` | 331 | 10 | 0 | 3% |
| `get_issue_comments` | 299 | 0 | 0 | 0% |
| `glob` | 297 | 0 | 0 | 0% |
| `get_issue` | 273 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 232 | 0 | 0 | 0% |
| `commit_and_push` | 230 | 13 | 0 | 5.7% |
| `write` | 216 | 5 | 0 | 2.3% |
| `create_pr` | 191 | 47 | 0 | 24.6% |
| `get_branch` | 173 | 0 | 0 | 0% |
| `get_pr_reviews` | 145 | 0 | 0 | 0% |
| `get_pr_diff` | 122 | 0 | 0 | 0% |
| `request_close_issue` | 122 | 1 | 0 | 0.8% |
| `search_code` | 106 | 0 | 0 | 0% |
| `merge_pr` | 98 | 0 | 0 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_issues` | 77 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 37 | 0 | 0 | 0% |
| `create_root_issue` | 31 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `merge_base_into_branch` | 13 | 2 | 0 | 15.4% |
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
| `other` | 6,733 | 79.7% |
| `edit` | 815 | 9.6% |
| `search` | 478 | 5.7% |
| `open` | 248 | 2.9% |
| `verify` | 175 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 141 | 34.6% |
| `japanese` | 123 | 30.1% |
| `project/conventions` | 88 | 21.6% |
| `writing/japanese` | 33 | 8.1% |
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

513 sessions.

**Ran to an end without a report:** 120 of 497 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,427,353,003 tokens** over 594 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the 592 of 594 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 21,812,397 | 73,718,100 | 1,427,353,003 |
| messages per session | 115 | 292 | 557 | 731 | 76,690 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 212 | 41.3% |
| `engineer` | 165 | 32.2% |
| `atomaton` | 134 | 26.1% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,749 | 274 | 212 | 2.1% |
| `read` | 9,227 | 55 | 8 | 0.6% |
| `grep` | 6,578 | 136 | 26 | 2.1% |
| `edit` | 3,236 | 66 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,344 | 109 | 0 | 8.1% |
| `list` | 589 | 8 | 0 | 1.4% |
| `get_pr` | 558 | 10 | 7 | 1.8% |
| `get_issue_comments` | 549 | 0 | 10 | 0% |
| `get_check_runs` | 545 | 20 | 0 | 3.7% |
| `get_issue` | 544 | 15 | 5 | 2.8% |
| `glob` | 478 | 1 | 1 | 0.2% |
| `load_skill` | 371 | 9 | 0 | 2.4% |
| `check_merge_readiness` | 361 | 0 | 0 | 0% |
| `commit_and_push` | 341 | 21 | 0 | 6.2% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 316 | 0 | 0 | 0% |
| `create_pr` | 292 | 79 | 0 | 27.1% |
| `get_pr_diff` | 213 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 185 | 2 | 0 | 1.1% |
| `search_issues` | 185 | 0 | 3 | 0% |
| `get_pr_reviews` | 182 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 135 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 120 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `create_root_issue` | 54 | 1 | 0 | 1.9% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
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
| `other` | 9,935 | 77.9% |
| `edit` | 1,138 | 8.9% |
| `search` | 876 | 6.9% |
| `open` | 401 | 3.1% |
| `verify` | 399 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 41.5% |
| `conventions` | 141 | 24.3% |
| `japanese` | 123 | 21.2% |
| `writing/japanese` | 33 | 5.7% |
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

537 sessions.

**Ran to an end without a report:** 120 of 497 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,427,353,003 tokens** over 594 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the 592 of 594 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 21,812,397 | 73,718,100 | 1,427,353,003 |
| messages per session | 111 | 290 | 557 | 731 | 76,832 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 218 | 40.6% |
| `engineer` | 178 | 33.1% |
| `atomaton` | 139 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,749 | 274 | 212 | 2.1% |
| `read` | 9,227 | 55 | 8 | 0.6% |
| `grep` | 6,578 | 136 | 26 | 2.1% |
| `edit` | 3,236 | 66 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,344 | 109 | 0 | 8.1% |
| `list` | 589 | 8 | 0 | 1.4% |
| `get_pr` | 558 | 10 | 7 | 1.8% |
| `get_issue_comments` | 549 | 0 | 10 | 0% |
| `get_check_runs` | 545 | 20 | 0 | 3.7% |
| `get_issue` | 544 | 15 | 5 | 2.8% |
| `glob` | 478 | 1 | 1 | 0.2% |
| `load_skill` | 371 | 9 | 0 | 2.4% |
| `check_merge_readiness` | 361 | 0 | 0 | 0% |
| `commit_and_push` | 341 | 21 | 0 | 6.2% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 316 | 0 | 0 | 0% |
| `create_pr` | 292 | 79 | 0 | 27.1% |
| `get_pr_diff` | 213 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 185 | 2 | 0 | 1.1% |
| `search_issues` | 185 | 0 | 3 | 0% |
| `get_pr_reviews` | 182 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 135 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 0 | 0% |
| `list_pr_review_comments` | 120 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `create_root_issue` | 54 | 1 | 0 | 1.9% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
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
| `other` | 9,935 | 77.9% |
| `edit` | 1,138 | 8.9% |
| `search` | 876 | 6.9% |
| `open` | 401 | 3.1% |
| `verify` | 399 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 41.5% |
| `conventions` | 141 | 24.3% |
| `japanese` | 123 | 21.2% |
| `writing/japanese` | 33 | 5.7% |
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
