# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 282 | 13.1% | 135 | 3,219 | 9 | 9.3 |
| Last 30 days | 670 | 12.1% | 215 | 6,099 | 10 | 17.0 |
| Last year | 1,110 | 9.6% | 235 | 10,246 | 12 | 17.2 |
| All time | 1,110 | 9.6% | 235 | 10,246 | 12 | 17.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,003 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

122 sessions.

**Ran to an end without a report:** 35 of 120 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**163,535,968 tokens** over 120 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 860,048 | 3,174,001 | 6,301,416 | 8,244,501 | 163,535,968 |
| messages per session | 98 | 235 | 293 | 315 | 14,152 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 47 | 38.5% |
| `atomaton` | 38 | 31.1% |
| `engineer` | 37 | 30.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,504 | 49 | 44 | 2% |
| `read` | 1,632 | 10 | 0 | 0.6% |
| `grep` | 1,089 | 21 | 4 | 1.9% |
| `edit` | 675 | 19 | 0 | 2.8% |
| `load_skill` | 159 | 0 | 0 | 0% |
| `fetch` | 142 | 4 | 0 | 2.8% |
| `get_issue` | 113 | 0 | 0 | 0% |
| `get_issue_comments` | 112 | 0 | 0 | 0% |
| `get_pr` | 109 | 1 | 0 | 0.9% |
| `get_check_runs` | 108 | 5 | 0 | 4.6% |
| `list` | 106 | 2 | 0 | 1.9% |
| `commit_and_push` | 78 | 4 | 0 | 5.1% |
| `glob` | 76 | 0 | 0 | 0% |
| `check_merge_readiness` | 74 | 0 | 0 | 0% |
| `search_code` | 74 | 0 | 0 | 0% |
| `create_pr` | 66 | 13 | 0 | 19.7% |
| `write` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 52 | 0 | 0 | 0% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `request_close_issue` | 48 | 0 | 0 | 0% |
| `get_pr_diff` | 44 | 0 | 0 | 0% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_pr_review_comments` | 33 | 0 | 0 | 0% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `create_sub_issue` | 11 | 0 | 0 | 0% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,858 | 74.2% |
| `edit` | 296 | 11.8% |
| `search` | 211 | 8.4% |
| `verify` | 73 | 2.9% |
| `open` | 66 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 85 | 53.5% |
| `japanese` | 69 | 43.4% |
| `project/conventions` | 2 | 1.3% |
| `on-demand-audit` | 1 | 0.6% |
| `pipeline-setup` | 1 | 0.6% |
| `web-search` | 1 | 0.6% |

## Last 30 days

251 sessions.

**Ran to an end without a report:** 53 of 242 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**639,786,770 tokens** over 288 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 286 of 288 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,052,101 | 6,056,423 | 20,308,488 | 29,805,044 | 639,786,770 |
| messages per session | 119 | 286 | 408 | 439 | 36,007 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 100 | 39.8% |
| `engineer` | 87 | 34.7% |
| `atomaton` | 63 | 25.1% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,677 | 147 | 102 | 2.2% |
| `read` | 4,089 | 22 | 0 | 0.5% |
| `grep` | 3,244 | 64 | 17 | 2% |
| `edit` | 1,383 | 33 | 0 | 2.4% |
| `fetch` | 751 | 62 | 0 | 8.3% |
| `list` | 258 | 4 | 0 | 1.6% |
| `load_skill` | 256 | 7 | 0 | 2.7% |
| `get_pr` | 254 | 1 | 0 | 0.4% |
| `get_check_runs` | 248 | 8 | 0 | 3.2% |
| `glob` | 226 | 0 | 0 | 0% |
| `get_issue_comments` | 223 | 0 | 0 | 0% |
| `get_issue` | 207 | 1 | 0 | 0.5% |
| `commit_and_push` | 173 | 6 | 0 | 3.5% |
| `check_merge_readiness` | 166 | 0 | 0 | 0% |
| `create_pr` | 144 | 38 | 0 | 26.4% |
| `write` | 144 | 2 | 0 | 1.4% |
| `get_branch` | 122 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `search_code` | 102 | 0 | 0 | 0% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `request_close_issue` | 95 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `list_pr_review_comments` | 72 | 0 | 0 | 0% |
| `search_issues` | 61 | 0 | 0 | 0% |
| `list_prs` | 40 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 31 | 14 | 0 | 45.2% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 21 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,408 | 81% |
| `edit` | 639 | 9.6% |
| `search` | 349 | 5.2% |
| `open` | 185 | 2.8% |
| `verify` | 96 | 1.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 29.8% |
| `conventions` | 85 | 28.8% |
| `japanese` | 69 | 23.4% |
| `writing/japanese` | 33 | 11.2% |
| `research/web-search` | 7 | 2.4% |
| `delivery/pipeline-setup` | 3 | 1% |
| `docs/customer-doc` | 3 | 1% |
| `engineering/secrets-in-a-check` | 3 | 1% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

442 sessions.

**Ran to an end without a report:** 95 of 427 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,297,778,433 tokens** over 528 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 526 of 528 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 5,707,358 | 21,812,397 | 73,718,100 | 1,297,778,433 |
| messages per session | 119 | 301 | 571 | 731 | 67,359 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 181 | 41% |
| `engineer` | 142 | 32.1% |
| `atomaton` | 118 | 26.7% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,977 | 220 | 171 | 2% |
| `read` | 8,096 | 44 | 8 | 0.5% |
| `grep` | 6,059 | 133 | 25 | 2.2% |
| `edit` | 2,889 | 57 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 497 | 7 | 0 | 1.4% |
| `get_issue` | 478 | 14 | 5 | 2.9% |
| `get_issue_comments` | 473 | 0 | 10 | 0% |
| `get_pr` | 472 | 10 | 3 | 2.1% |
| `get_check_runs` | 462 | 18 | 0 | 3.9% |
| `glob` | 407 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 295 | 0 | 0 | 0% |
| `commit_and_push` | 284 | 14 | 0 | 4.9% |
| `get_branch` | 265 | 0 | 0 | 0% |
| `load_skill` | 258 | 9 | 0 | 3.5% |
| `write` | 256 | 3 | 0 | 1.2% |
| `create_pr` | 245 | 70 | 0 | 28.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 187 | 3 | 0 | 1.6% |
| `search_issues` | 169 | 0 | 3 | 0% |
| `request_close_issue` | 158 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 143 | 0 | 0 | 0% |
| `search_code` | 126 | 0 | 0 | 0% |
| `merge_pr` | 111 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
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
| `other` | 8,610 | 78.4% |
| `edit` | 962 | 8.8% |
| `search` | 747 | 6.8% |
| `open` | 338 | 3.1% |
| `verify` | 320 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 51.5% |
| `conventions` | 85 | 18.2% |
| `japanese` | 69 | 14.7% |
| `writing/japanese` | 33 | 7.1% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

465 sessions.

**Ran to an end without a report:** 95 of 427 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,297,778,433 tokens** over 528 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 526 of 528 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 5,707,358 | 21,812,397 | 73,718,100 | 1,297,778,433 |
| messages per session | 110 | 293 | 571 | 731 | 67,498 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 187 | 40.2% |
| `engineer` | 155 | 33.3% |
| `atomaton` | 122 | 26.2% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,977 | 220 | 171 | 2% |
| `read` | 8,096 | 44 | 8 | 0.5% |
| `grep` | 6,059 | 133 | 25 | 2.2% |
| `edit` | 2,889 | 57 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 497 | 7 | 0 | 1.4% |
| `get_issue` | 478 | 14 | 5 | 2.9% |
| `get_issue_comments` | 473 | 0 | 10 | 0% |
| `get_pr` | 472 | 10 | 3 | 2.1% |
| `get_check_runs` | 462 | 18 | 0 | 3.9% |
| `glob` | 407 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 295 | 0 | 0 | 0% |
| `commit_and_push` | 284 | 14 | 0 | 4.9% |
| `get_branch` | 265 | 0 | 0 | 0% |
| `load_skill` | 258 | 9 | 0 | 3.5% |
| `write` | 256 | 3 | 0 | 1.2% |
| `create_pr` | 245 | 70 | 0 | 28.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 187 | 3 | 0 | 1.6% |
| `search_issues` | 169 | 0 | 3 | 0% |
| `request_close_issue` | 158 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 143 | 0 | 0 | 0% |
| `search_code` | 126 | 0 | 0 | 0% |
| `merge_pr` | 111 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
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
| `other` | 8,610 | 78.4% |
| `edit` | 962 | 8.8% |
| `search` | 747 | 6.8% |
| `open` | 338 | 3.1% |
| `verify` | 320 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 51.5% |
| `conventions` | 85 | 18.2% |
| `japanese` | 69 | 14.7% |
| `writing/japanese` | 33 | 7.1% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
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
