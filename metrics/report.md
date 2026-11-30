# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 349 | 10.6% | 157 | 3,219 | 10 | 11.5 |
| Last 30 days | 738 | 11% | 222 | 6,099 | 11 | 16.5 |
| Last year | 1,178 | 9.1% | 237 | 10,246 | 12 | 17.0 |
| All time | 1,178 | 9.1% | 237 | 10,246 | 12 | 17.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,071 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

159 sessions.

**Ran to an end without a report:** 47 of 157 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**202,298,160 tokens** over 147 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 922,717 | 2,879,093 | 6,301,416 | 8,244,501 | 202,298,160 |
| messages per session | 96 | 232 | 293 | 315 | 18,147 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 63 | 39.6% |
| `engineer` | 51 | 32.1% |
| `atomaton` | 45 | 28.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,265 | 76 | 58 | 2.3% |
| `read` | 2,146 | 15 | 0 | 0.7% |
| `grep` | 1,296 | 21 | 5 | 1.6% |
| `edit` | 841 | 20 | 0 | 2.4% |
| `load_skill` | 219 | 0 | 0 | 0% |
| `fetch` | 206 | 5 | 0 | 2.4% |
| `get_check_runs` | 154 | 7 | 0 | 4.5% |
| `get_issue` | 148 | 0 | 0 | 0% |
| `get_pr` | 147 | 1 | 1 | 0.7% |
| `get_issue_comments` | 145 | 0 | 0 | 0% |
| `list` | 143 | 3 | 0 | 2.1% |
| `glob` | 115 | 0 | 0 | 0% |
| `commit_and_push` | 102 | 6 | 0 | 5.9% |
| `check_merge_readiness` | 101 | 0 | 0 | 0% |
| `create_pr` | 89 | 18 | 0 | 20.2% |
| `search_code` | 76 | 0 | 0 | 0% |
| `get_branch` | 74 | 0 | 0 | 0% |
| `write` | 74 | 1 | 0 | 1.4% |
| `get_pr_reviews` | 71 | 0 | 0 | 0% |
| `request_close_issue` | 62 | 0 | 0 | 0% |
| `get_pr_diff` | 56 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `list_pr_review_comments` | 44 | 0 | 0 | 0% |
| `search_issues` | 42 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 8 | 0 | 57.1% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,427 | 74.3% |
| `edit` | 397 | 12.2% |
| `search` | 264 | 8.1% |
| `verify` | 98 | 3% |
| `open` | 79 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 117 | 53.4% |
| `japanese` | 98 | 44.7% |
| `on-demand-audit` | 1 | 0.5% |
| `pipeline-setup` | 1 | 0.5% |
| `project/conventions` | 1 | 0.5% |
| `web-search` | 1 | 0.5% |

## Last 30 days

289 sessions.

**Ran to an end without a report:** 66 of 280 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**678,548,962 tokens** over 315 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 313 of 315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,087,433 | 5,067,507 | 17,629,142 | 29,805,044 | 678,548,962 |
| messages per session | 113 | 281 | 408 | 439 | 40,170 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 116 | 40.1% |
| `engineer` | 102 | 35.3% |
| `atomaton` | 70 | 24.2% |
| `architect` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,495 | 175 | 117 | 2.3% |
| `read` | 4,610 | 27 | 0 | 0.6% |
| `grep` | 3,451 | 64 | 18 | 1.9% |
| `edit` | 1,565 | 34 | 0 | 2.2% |
| `fetch` | 817 | 63 | 0 | 7.7% |
| `load_skill` | 317 | 7 | 0 | 2.2% |
| `list` | 295 | 5 | 0 | 1.7% |
| `get_check_runs` | 294 | 10 | 0 | 3.4% |
| `get_pr` | 293 | 1 | 1 | 0.3% |
| `glob` | 265 | 0 | 0 | 0% |
| `get_issue_comments` | 256 | 0 | 0 | 0% |
| `get_issue` | 242 | 1 | 0 | 0.4% |
| `commit_and_push` | 198 | 8 | 0 | 4% |
| `check_merge_readiness` | 193 | 0 | 0 | 0% |
| `create_pr` | 169 | 44 | 0 | 26% |
| `write` | 167 | 2 | 0 | 1.2% |
| `get_branch` | 144 | 0 | 0 | 0% |
| `get_pr_reviews` | 125 | 0 | 0 | 0% |
| `request_close_issue` | 110 | 0 | 0 | 0% |
| `get_pr_diff` | 108 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `merge_pr` | 88 | 0 | 0 | 0% |
| `list_pr_review_comments` | 83 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `list_prs` | 47 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 39 | 19 | 0 | 48.7% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `launch_sub_agent` | 26 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,027 | 80.4% |
| `edit` | 745 | 9.9% |
| `search` | 403 | 5.4% |
| `open` | 199 | 2.7% |
| `verify` | 121 | 1.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 117 | 32.9% |
| `japanese` | 98 | 27.5% |
| `project/conventions` | 88 | 24.7% |
| `writing/japanese` | 33 | 9.3% |
| `research/web-search` | 7 | 2% |
| `delivery/pipeline-setup` | 3 | 0.8% |
| `docs/customer-doc` | 3 | 0.8% |
| `engineering/secrets-in-a-check` | 3 | 0.8% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

480 sessions.

**Ran to an end without a report:** 108 of 465 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,336,540,625 tokens** over 555 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 553 of 555 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,173,182 | 5,484,738 | 21,812,397 | 73,718,100 | 1,336,540,625 |
| messages per session | 115 | 293 | 571 | 731 | 71,522 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 197 | 41% |
| `engineer` | 157 | 32.7% |
| `atomaton` | 125 | 26% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,795 | 248 | 186 | 2.1% |
| `read` | 8,617 | 49 | 8 | 0.6% |
| `grep` | 6,266 | 133 | 26 | 2.1% |
| `edit` | 3,071 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,262 | 103 | 0 | 8.2% |
| `list` | 534 | 8 | 0 | 1.5% |
| `get_issue` | 513 | 14 | 5 | 2.7% |
| `get_pr` | 511 | 10 | 4 | 2% |
| `get_check_runs` | 508 | 20 | 0 | 3.9% |
| `get_issue_comments` | 506 | 0 | 10 | 0% |
| `glob` | 446 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 322 | 0 | 0 | 0% |
| `load_skill` | 319 | 9 | 0 | 2.8% |
| `commit_and_push` | 309 | 16 | 0 | 5.2% |
| `get_branch` | 287 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 270 | 76 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 199 | 3 | 0 | 1.5% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 162 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 112 | 0 | 0 | 0% |
| `list_prs` | 91 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 62 | 25 | 0 | 40.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 2 | 0 | 5.1% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_readonly_large` | 15 | 0 | 3 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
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
| `other` | 9,229 | 78.2% |
| `edit` | 1,068 | 9.1% |
| `search` | 801 | 6.8% |
| `open` | 352 | 3% |
| `verify` | 345 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.6% |
| `conventions` | 117 | 22.1% |
| `japanese` | 98 | 18.5% |
| `writing/japanese` | 33 | 6.2% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

503 sessions.

**Ran to an end without a report:** 108 of 465 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,336,540,625 tokens** over 555 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 553 of 555 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,173,182 | 5,484,738 | 21,812,397 | 73,718,100 | 1,336,540,625 |
| messages per session | 110 | 290 | 557 | 731 | 71,661 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 203 | 40.4% |
| `engineer` | 170 | 33.8% |
| `atomaton` | 129 | 25.6% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,795 | 248 | 186 | 2.1% |
| `read` | 8,617 | 49 | 8 | 0.6% |
| `grep` | 6,266 | 133 | 26 | 2.1% |
| `edit` | 3,071 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,262 | 103 | 0 | 8.2% |
| `list` | 534 | 8 | 0 | 1.5% |
| `get_issue` | 513 | 14 | 5 | 2.7% |
| `get_pr` | 511 | 10 | 4 | 2% |
| `get_check_runs` | 508 | 20 | 0 | 3.9% |
| `get_issue_comments` | 506 | 0 | 10 | 0% |
| `glob` | 446 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 322 | 0 | 0 | 0% |
| `load_skill` | 319 | 9 | 0 | 2.8% |
| `commit_and_push` | 309 | 16 | 0 | 5.2% |
| `get_branch` | 287 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 270 | 76 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 199 | 3 | 0 | 1.5% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 162 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 112 | 0 | 0 | 0% |
| `list_prs` | 91 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 62 | 25 | 0 | 40.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 2 | 0 | 5.1% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_readonly_large` | 15 | 0 | 3 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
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
| `other` | 9,229 | 78.2% |
| `edit` | 1,068 | 9.1% |
| `search` | 801 | 6.8% |
| `open` | 352 | 3% |
| `verify` | 345 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.6% |
| `conventions` | 117 | 22.1% |
| `japanese` | 98 | 18.5% |
| `writing/japanese` | 33 | 6.2% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-10-25 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `secrets-in-a-check`
