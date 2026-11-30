# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 341 | 10.9% | 153 | 3,219 | 10 | 11.4 |
| Last 30 days | 730 | 11.1% | 220 | 6,099 | 11 | 16.3 |
| Last year | 1,170 | 9.1% | 236 | 10,246 | 12 | 16.9 |
| All time | 1,170 | 9.1% | 236 | 10,246 | 12 | 16.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,063 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

155 sessions.

**Ran to an end without a report:** 47 of 153 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**195,925,470 tokens** over 143 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 914,061 | 2,879,093 | 6,301,416 | 8,244,501 | 195,925,470 |
| messages per session | 95 | 232 | 293 | 315 | 17,630 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 61 | 39.4% |
| `engineer` | 50 | 32.3% |
| `atomaton` | 44 | 28.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,141 | 69 | 53 | 2.2% |
| `read` | 2,101 | 14 | 0 | 0.7% |
| `grep` | 1,264 | 21 | 4 | 1.7% |
| `edit` | 823 | 20 | 0 | 2.4% |
| `load_skill` | 211 | 0 | 0 | 0% |
| `fetch` | 198 | 5 | 0 | 2.5% |
| `get_check_runs` | 152 | 7 | 0 | 4.6% |
| `get_pr` | 142 | 1 | 0 | 0.7% |
| `list` | 142 | 3 | 0 | 2.1% |
| `get_issue` | 141 | 0 | 0 | 0% |
| `get_issue_comments` | 141 | 0 | 0 | 0% |
| `glob` | 101 | 0 | 0 | 0% |
| `check_merge_readiness` | 99 | 0 | 0 | 0% |
| `commit_and_push` | 96 | 4 | 0 | 4.2% |
| `create_pr` | 86 | 17 | 0 | 19.8% |
| `search_code` | 76 | 0 | 0 | 0% |
| `write` | 74 | 1 | 0 | 1.4% |
| `get_branch` | 69 | 0 | 0 | 0% |
| `get_pr_reviews` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 61 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `merge_pr` | 53 | 0 | 0 | 0% |
| `list_pr_review_comments` | 42 | 0 | 0 | 0% |
| `search_issues` | 40 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 7 | 0 | 58.3% |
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
| `other` | 2,344 | 74.6% |
| `edit` | 381 | 12.1% |
| `search` | 252 | 8% |
| `verify` | 91 | 2.9% |
| `open` | 73 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 113 | 53.6% |
| `japanese` | 94 | 44.5% |
| `on-demand-audit` | 1 | 0.5% |
| `pipeline-setup` | 1 | 0.5% |
| `project/conventions` | 1 | 0.5% |
| `web-search` | 1 | 0.5% |

## Last 30 days

285 sessions.

**Ran to an end without a report:** 66 of 276 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**672,176,272 tokens** over 311 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 309 of 311 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,061,030 | 5,067,507 | 17,629,142 | 29,805,044 | 672,176,272 |
| messages per session | 113 | 281 | 408 | 439 | 39,653 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 114 | 40% |
| `engineer` | 101 | 35.4% |
| `atomaton` | 69 | 24.2% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,371 | 168 | 112 | 2.3% |
| `read` | 4,565 | 26 | 0 | 0.6% |
| `grep` | 3,419 | 64 | 17 | 1.9% |
| `edit` | 1,547 | 34 | 0 | 2.2% |
| `fetch` | 809 | 63 | 0 | 7.8% |
| `load_skill` | 309 | 7 | 0 | 2.3% |
| `list` | 294 | 5 | 0 | 1.7% |
| `get_check_runs` | 292 | 10 | 0 | 3.4% |
| `get_pr` | 288 | 1 | 0 | 0.3% |
| `get_issue_comments` | 252 | 0 | 0 | 0% |
| `glob` | 251 | 0 | 0 | 0% |
| `get_issue` | 235 | 1 | 0 | 0.4% |
| `commit_and_push` | 192 | 6 | 0 | 3.1% |
| `check_merge_readiness` | 191 | 0 | 0 | 0% |
| `write` | 167 | 2 | 0 | 1.2% |
| `create_pr` | 166 | 43 | 0 | 25.9% |
| `get_branch` | 139 | 0 | 0 | 0% |
| `get_pr_reviews` | 122 | 0 | 0 | 0% |
| `request_close_issue` | 109 | 0 | 0 | 0% |
| `get_pr_diff` | 107 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `merge_pr` | 87 | 0 | 0 | 0% |
| `list_pr_review_comments` | 81 | 0 | 0 | 0% |
| `search_issues` | 66 | 0 | 0 | 0% |
| `list_prs` | 44 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 37 | 18 | 0 | 48.6% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 0 | 0 | 0% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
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
| `other` | 5,944 | 80.6% |
| `edit` | 729 | 9.9% |
| `search` | 391 | 5.3% |
| `open` | 193 | 2.6% |
| `verify` | 114 | 1.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 113 | 32.5% |
| `japanese` | 94 | 27% |
| `project/conventions` | 88 | 25.3% |
| `writing/japanese` | 33 | 9.5% |
| `research/web-search` | 7 | 2% |
| `delivery/pipeline-setup` | 3 | 0.9% |
| `docs/customer-doc` | 3 | 0.9% |
| `engineering/secrets-in-a-check` | 3 | 0.9% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

476 sessions.

**Ran to an end without a report:** 108 of 461 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,330,167,935 tokens** over 551 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 549 of 551 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,484,738 | 21,812,397 | 73,718,100 | 1,330,167,935 |
| messages per session | 114 | 293 | 571 | 731 | 71,005 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 195 | 41% |
| `engineer` | 156 | 32.8% |
| `atomaton` | 124 | 26.1% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,671 | 241 | 181 | 2.1% |
| `read` | 8,572 | 48 | 8 | 0.6% |
| `grep` | 6,234 | 133 | 25 | 2.1% |
| `edit` | 3,053 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,254 | 103 | 0 | 8.2% |
| `list` | 533 | 8 | 0 | 1.5% |
| `get_check_runs` | 506 | 20 | 0 | 4% |
| `get_issue` | 506 | 14 | 5 | 2.8% |
| `get_pr` | 506 | 10 | 3 | 2% |
| `get_issue_comments` | 502 | 0 | 10 | 0% |
| `glob` | 432 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 320 | 0 | 0 | 0% |
| `load_skill` | 311 | 9 | 0 | 2.9% |
| `commit_and_push` | 303 | 14 | 0 | 4.6% |
| `get_branch` | 282 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 267 | 75 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 198 | 3 | 0 | 1.5% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 172 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 124 | 0 | 0 | 0% |
| `list_pr_review_comments` | 110 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 24 | 0 | 40% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 38 | 2 | 0 | 5.3% |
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
| `other` | 9,146 | 78.4% |
| `edit` | 1,052 | 9% |
| `search` | 789 | 6.8% |
| `open` | 346 | 3% |
| `verify` | 338 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 46.3% |
| `conventions` | 113 | 21.7% |
| `japanese` | 94 | 18% |
| `writing/japanese` | 33 | 6.3% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

499 sessions.

**Ran to an end without a report:** 108 of 461 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,330,167,935 tokens** over 551 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 549 of 551 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,484,738 | 21,812,397 | 73,718,100 | 1,330,167,935 |
| messages per session | 110 | 292 | 571 | 731 | 71,144 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 201 | 40.3% |
| `engineer` | 169 | 33.9% |
| `atomaton` | 128 | 25.7% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,671 | 241 | 181 | 2.1% |
| `read` | 8,572 | 48 | 8 | 0.6% |
| `grep` | 6,234 | 133 | 25 | 2.1% |
| `edit` | 3,053 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,254 | 103 | 0 | 8.2% |
| `list` | 533 | 8 | 0 | 1.5% |
| `get_check_runs` | 506 | 20 | 0 | 4% |
| `get_issue` | 506 | 14 | 5 | 2.8% |
| `get_pr` | 506 | 10 | 3 | 2% |
| `get_issue_comments` | 502 | 0 | 10 | 0% |
| `glob` | 432 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 320 | 0 | 0 | 0% |
| `load_skill` | 311 | 9 | 0 | 2.9% |
| `commit_and_push` | 303 | 14 | 0 | 4.6% |
| `get_branch` | 282 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 267 | 75 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 198 | 3 | 0 | 1.5% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 172 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 124 | 0 | 0 | 0% |
| `list_pr_review_comments` | 110 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 24 | 0 | 40% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 38 | 2 | 0 | 5.3% |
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
| `other` | 9,146 | 78.4% |
| `edit` | 1,052 | 9% |
| `search` | 789 | 6.8% |
| `open` | 346 | 3% |
| `verify` | 338 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 46.3% |
| `conventions` | 113 | 21.7% |
| `japanese` | 94 | 18% |
| `writing/japanese` | 33 | 6.3% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-30 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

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
