# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 480 | 8.1% | 183 | 3,219 | 12 | 11.5 |
| Last 30 days | 874 | 9.7% | 222 | 6,099 | 11 | 15.3 |
| Last year | 1,314 | 8.4% | 235 | 10,246 | 13 | 16.1 |
| All time | 1,314 | 8.4% | 235 | 10,246 | 13 | 16.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,203 |
| `failed` | 98 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

214 sessions.

**Ran to an end without a report:** 66 of 210 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**353,065,285 tokens** over 208 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,061,030 | 3,832,760 | 8,883,240 | 12,578,255 | 353,065,285 |
| messages per session | 109 | 236 | 343 | 395 | 26,829 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 86 | 40.2% |
| `engineer` | 68 | 31.8% |
| `atomaton` | 59 | 27.6% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,069 | 126 | 91 | 2.5% |
| `read` | 3,115 | 24 | 1 | 0.8% |
| `grep` | 1,794 | 28 | 5 | 1.6% |
| `edit` | 1,067 | 29 | 0 | 2.7% |
| `fetch` | 368 | 21 | 0 | 5.7% |
| `load_skill` | 296 | 0 | 0 | 0% |
| `get_pr` | 218 | 1 | 0 | 0.5% |
| `get_check_runs` | 215 | 8 | 0 | 3.7% |
| `get_issue_comments` | 212 | 0 | 0 | 0% |
| `list` | 206 | 3 | 0 | 1.5% |
| `get_issue` | 197 | 1 | 0 | 0.5% |
| `check_merge_readiness` | 157 | 0 | 0 | 0% |
| `glob` | 154 | 0 | 0 | 0% |
| `commit_and_push` | 153 | 11 | 0 | 7.2% |
| `write` | 128 | 4 | 0 | 3.1% |
| `create_pr` | 123 | 22 | 0 | 17.9% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 99 | 0 | 0 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `search_code` | 82 | 0 | 0 | 0% |
| `request_close_issue` | 79 | 1 | 0 | 1.3% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `search_issues` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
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
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `update_pr` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,707 | 73.1% |
| `edit` | 522 | 10.3% |
| `search` | 482 | 9.5% |
| `open` | 199 | 3.9% |
| `verify` | 159 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 150 | 50.7% |
| `japanese` | 136 | 45.9% |
| `web-search` | 5 | 1.7% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

346 sessions.

**Ran to an end without a report:** 86 of 335 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**829,518,714 tokens** over 377 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 375 of 377 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,135,642 | 5,490,451 | 17,629,142 | 29,805,044 | 829,518,714 |
| messages per session | 119 | 279 | 400 | 439 | 49,038 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 140 | 40.5% |
| `engineer` | 120 | 34.7% |
| `atomaton` | 84 | 24.3% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,346 | 225 | 150 | 2.4% |
| `read` | 5,600 | 36 | 1 | 0.6% |
| `grep` | 3,960 | 71 | 18 | 1.8% |
| `edit` | 1,794 | 43 | 0 | 2.4% |
| `fetch` | 984 | 79 | 0 | 8% |
| `load_skill` | 395 | 7 | 0 | 1.8% |
| `get_pr` | 365 | 1 | 0 | 0.3% |
| `list` | 359 | 5 | 0 | 1.4% |
| `get_check_runs` | 356 | 11 | 0 | 3.1% |
| `get_issue_comments` | 324 | 0 | 0 | 0% |
| `glob` | 305 | 0 | 0 | 0% |
| `get_issue` | 293 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 250 | 0 | 0 | 0% |
| `commit_and_push` | 250 | 13 | 0 | 5.2% |
| `write` | 221 | 5 | 0 | 2.3% |
| `create_pr` | 204 | 48 | 0 | 23.5% |
| `get_branch` | 181 | 0 | 0 | 0% |
| `get_pr_reviews` | 154 | 0 | 0 | 0% |
| `get_pr_diff` | 135 | 0 | 0 | 0% |
| `request_close_issue` | 128 | 1 | 0 | 0.8% |
| `search_code` | 110 | 0 | 0 | 0% |
| `merge_pr` | 103 | 0 | 0 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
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
| `attach_file` | 5 | 5 | 0 | 100% |
| `update_pr` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,352 | 78.7% |
| `edit` | 872 | 9.3% |
| `search` | 621 | 6.6% |
| `open` | 319 | 3.4% |
| `verify` | 182 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 150 | 34.6% |
| `japanese` | 136 | 31.3% |
| `project/conventions` | 88 | 20.3% |
| `writing/japanese` | 33 | 7.6% |
| `research/web-search` | 7 | 1.6% |
| `web-search` | 5 | 1.2% |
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

537 sessions.

**Ran to an end without a report:** 128 of 520 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,487,510,377 tokens** over 617 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 615 of 617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,530,003 | 20,308,488 | 73,718,100 | 1,487,510,377 |
| messages per session | 119 | 292 | 557 | 731 | 80,390 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 221 | 41.2% |
| `engineer` | 175 | 32.6% |
| `atomaton` | 139 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,646 | 298 | 214 | 2.2% |
| `read` | 9,607 | 58 | 1 | 0.6% |
| `grep` | 6,775 | 140 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,429 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 583 | 10 | 0 | 1.7% |
| `get_issue_comments` | 574 | 0 | 10 | 0% |
| `get_check_runs` | 570 | 21 | 0 | 3.7% |
| `get_issue` | 564 | 15 | 5 | 2.7% |
| `glob` | 486 | 1 | 1 | 0.2% |
| `load_skill` | 397 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 379 | 0 | 0 | 0% |
| `commit_and_push` | 361 | 21 | 0 | 5.8% |
| `write` | 333 | 6 | 0 | 1.8% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `create_pr` | 305 | 80 | 0 | 26.2% |
| `get_pr_diff` | 226 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `get_pr_reviews` | 191 | 0 | 0 | 0% |
| `request_close_issue` | 191 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 140 | 0 | 0 | 0% |
| `search_code` | 134 | 0 | 0 | 0% |
| `list_pr_review_comments` | 125 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 0 | 0 | 0% |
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
| `other` | 10,554 | 77.3% |
| `edit` | 1,195 | 8.8% |
| `search` | 1,019 | 7.5% |
| `open` | 472 | 3.5% |
| `verify` | 406 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.7% |
| `conventions` | 150 | 24.7% |
| `japanese` | 136 | 22.4% |
| `writing/japanese` | 33 | 5.4% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 5 | 0.8% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

562 sessions.

**Ran to an end without a report:** 128 of 520 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,487,510,377 tokens** over 617 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 615 of 617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,530,003 | 20,308,488 | 73,718,100 | 1,487,510,377 |
| messages per session | 113 | 289 | 557 | 731 | 80,536 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 227 | 40.4% |
| `engineer` | 189 | 33.6% |
| `atomaton` | 144 | 25.6% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,646 | 298 | 214 | 2.2% |
| `read` | 9,607 | 58 | 1 | 0.6% |
| `grep` | 6,775 | 140 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,429 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 583 | 10 | 0 | 1.7% |
| `get_issue_comments` | 574 | 0 | 10 | 0% |
| `get_check_runs` | 570 | 21 | 0 | 3.7% |
| `get_issue` | 564 | 15 | 5 | 2.7% |
| `glob` | 486 | 1 | 1 | 0.2% |
| `load_skill` | 397 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 379 | 0 | 0 | 0% |
| `commit_and_push` | 361 | 21 | 0 | 5.8% |
| `write` | 333 | 6 | 0 | 1.8% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `create_pr` | 305 | 80 | 0 | 26.2% |
| `get_pr_diff` | 226 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `get_pr_reviews` | 191 | 0 | 0 | 0% |
| `request_close_issue` | 191 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 140 | 0 | 0 | 0% |
| `search_code` | 134 | 0 | 0 | 0% |
| `list_pr_review_comments` | 125 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `update_pr` | 4 | 0 | 0 | 0% |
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
| `other` | 10,554 | 77.3% |
| `edit` | 1,195 | 8.8% |
| `search` | 1,019 | 7.5% |
| `open` | 472 | 3.5% |
| `verify` | 406 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.7% |
| `conventions` | 150 | 24.7% |
| `japanese` | 136 | 22.4% |
| `writing/japanese` | 33 | 5.4% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 5 | 0.8% |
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
