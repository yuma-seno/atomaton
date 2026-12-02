# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 505 | 7.7% | 189 | 3,219 | 12 | 11.5 |
| Last 30 days | 899 | 9.5% | 225 | 6,099 | 11 | 15.0 |
| Last year | 1,339 | 8.3% | 235 | 10,246 | 13 | 16.0 |
| All time | 1,339 | 8.3% | 235 | 10,246 | 13 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,228 |
| `failed` | 98 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

224 sessions.

**Ran to an end without a report:** 69 of 220 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**373,776,190 tokens** over 216 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,087,433 | 3,832,760 | 8,883,240 | 12,578,255 | 373,776,190 |
| messages per session | 109 | 236 | 343 | 395 | 28,158 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 91 | 40.6% |
| `engineer` | 71 | 31.7% |
| `atomaton` | 61 | 27.2% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,342 | 131 | 94 | 2.5% |
| `read` | 3,291 | 25 | 1 | 0.8% |
| `grep` | 1,870 | 29 | 5 | 1.6% |
| `edit` | 1,077 | 30 | 0 | 2.8% |
| `fetch` | 389 | 24 | 0 | 6.2% |
| `load_skill` | 308 | 0 | 0 | 0% |
| `get_pr` | 227 | 1 | 0 | 0.4% |
| `get_check_runs` | 225 | 9 | 0 | 4% |
| `get_issue_comments` | 220 | 0 | 0 | 0% |
| `list` | 215 | 3 | 0 | 1.4% |
| `get_issue` | 200 | 1 | 0 | 0.5% |
| `check_merge_readiness` | 163 | 0 | 0 | 0% |
| `glob` | 160 | 0 | 0 | 0% |
| `commit_and_push` | 158 | 11 | 0 | 7% |
| `write` | 140 | 4 | 0 | 2.9% |
| `create_pr` | 126 | 22 | 0 | 17.5% |
| `get_branch` | 112 | 0 | 0 | 0% |
| `get_pr_reviews` | 104 | 0 | 0 | 0% |
| `get_pr_diff` | 85 | 0 | 0 | 0% |
| `request_close_issue` | 83 | 1 | 0 | 1.2% |
| `search_code` | 83 | 0 | 0 | 0% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `search_issues` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 59 | 0 | 0 | 0% |
| `search_remote_code` | 48 | 17 | 0 | 35.4% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,920 | 73.4% |
| `edit` | 556 | 10.4% |
| `search` | 497 | 9.3% |
| `open` | 210 | 3.9% |
| `verify` | 159 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 157 | 51% |
| `japanese` | 140 | 45.5% |
| `web-search` | 6 | 1.9% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

356 sessions.

**Ran to an end without a report:** 89 of 345 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**850,229,619 tokens** over 385 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 383 of 385 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 5,490,451 | 17,629,142 | 29,805,044 | 850,229,619 |
| messages per session | 117 | 279 | 400 | 439 | 50,367 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 145 | 40.7% |
| `engineer` | 123 | 34.6% |
| `atomaton` | 86 | 24.2% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,619 | 230 | 153 | 2.4% |
| `read` | 5,776 | 37 | 1 | 0.6% |
| `grep` | 4,036 | 72 | 18 | 1.8% |
| `edit` | 1,804 | 44 | 0 | 2.4% |
| `fetch` | 1,005 | 82 | 0 | 8.2% |
| `load_skill` | 407 | 7 | 0 | 1.7% |
| `get_pr` | 374 | 1 | 0 | 0.3% |
| `list` | 368 | 5 | 0 | 1.4% |
| `get_check_runs` | 366 | 12 | 0 | 3.3% |
| `get_issue_comments` | 332 | 0 | 0 | 0% |
| `glob` | 311 | 0 | 0 | 0% |
| `get_issue` | 296 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 256 | 0 | 0 | 0% |
| `commit_and_push` | 255 | 13 | 0 | 5.1% |
| `write` | 233 | 5 | 0 | 2.1% |
| `create_pr` | 207 | 48 | 0 | 23.2% |
| `get_branch` | 182 | 0 | 0 | 0% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `get_pr_diff` | 137 | 0 | 0 | 0% |
| `request_close_issue` | 132 | 1 | 0 | 0.8% |
| `search_code` | 111 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `search_remote_code` | 73 | 28 | 0 | 38.4% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,565 | 78.6% |
| `edit` | 906 | 9.4% |
| `search` | 636 | 6.6% |
| `open` | 330 | 3.4% |
| `verify` | 182 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 157 | 35.2% |
| `japanese` | 140 | 31.4% |
| `project/conventions` | 88 | 19.7% |
| `writing/japanese` | 33 | 7.4% |
| `research/web-search` | 7 | 1.6% |
| `web-search` | 6 | 1.3% |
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

547 sessions.

**Ran to an end without a report:** 131 of 530 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,508,221,282 tokens** over 625 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 623 of 625 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 5,530,003 | 20,308,488 | 73,718,100 | 1,508,221,282 |
| messages per session | 117 | 292 | 557 | 731 | 81,719 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 226 | 41.3% |
| `engineer` | 178 | 32.5% |
| `atomaton` | 141 | 25.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,919 | 303 | 217 | 2.2% |
| `read` | 9,783 | 59 | 1 | 0.6% |
| `grep` | 6,851 | 141 | 25 | 2.1% |
| `edit` | 3,310 | 68 | 0 | 2.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 607 | 8 | 0 | 1.3% |
| `get_pr` | 592 | 10 | 0 | 1.7% |
| `get_issue_comments` | 582 | 0 | 10 | 0% |
| `get_check_runs` | 580 | 22 | 0 | 3.8% |
| `get_issue` | 567 | 15 | 5 | 2.6% |
| `glob` | 492 | 1 | 1 | 0.2% |
| `load_skill` | 409 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 385 | 0 | 0 | 0% |
| `commit_and_push` | 366 | 21 | 0 | 5.7% |
| `write` | 345 | 6 | 0 | 1.7% |
| `get_branch` | 325 | 0 | 0 | 0% |
| `create_pr` | 308 | 80 | 0 | 26% |
| `get_pr_diff` | 228 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 196 | 0 | 0 | 0% |
| `request_close_issue` | 195 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 141 | 0 | 0 | 0% |
| `search_code` | 135 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 96 | 34 | 0 | 35.4% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,767 | 77.4% |
| `edit` | 1,229 | 8.8% |
| `search` | 1,034 | 7.4% |
| `open` | 483 | 3.5% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.9% |
| `conventions` | 157 | 25.4% |
| `japanese` | 140 | 22.6% |
| `writing/japanese` | 33 | 5.3% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

572 sessions.

**Ran to an end without a report:** 131 of 530 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,508,221,282 tokens** over 625 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 623 of 625 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 5,530,003 | 20,308,488 | 73,718,100 | 1,508,221,282 |
| messages per session | 113 | 289 | 557 | 731 | 81,865 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 232 | 40.6% |
| `engineer` | 192 | 33.6% |
| `atomaton` | 146 | 25.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,919 | 303 | 217 | 2.2% |
| `read` | 9,783 | 59 | 1 | 0.6% |
| `grep` | 6,851 | 141 | 25 | 2.1% |
| `edit` | 3,310 | 68 | 0 | 2.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 607 | 8 | 0 | 1.3% |
| `get_pr` | 592 | 10 | 0 | 1.7% |
| `get_issue_comments` | 582 | 0 | 10 | 0% |
| `get_check_runs` | 580 | 22 | 0 | 3.8% |
| `get_issue` | 567 | 15 | 5 | 2.6% |
| `glob` | 492 | 1 | 1 | 0.2% |
| `load_skill` | 409 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 385 | 0 | 0 | 0% |
| `commit_and_push` | 366 | 21 | 0 | 5.7% |
| `write` | 345 | 6 | 0 | 1.7% |
| `get_branch` | 325 | 0 | 0 | 0% |
| `create_pr` | 308 | 80 | 0 | 26% |
| `get_pr_diff` | 228 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 196 | 0 | 0 | 0% |
| `request_close_issue` | 195 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 141 | 0 | 0 | 0% |
| `search_code` | 135 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 96 | 34 | 0 | 35.4% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,767 | 77.4% |
| `edit` | 1,229 | 8.8% |
| `search` | 1,034 | 7.4% |
| `open` | 483 | 3.5% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.9% |
| `conventions` | 157 | 25.4% |
| `japanese` | 140 | 22.6% |
| `writing/japanese` | 33 | 5.3% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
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
| 2026-12-02 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
