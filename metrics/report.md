# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-29.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 243 | 18.9% | 111 | 3,219 | 9 | 7.8 |
| Last 30 days | 597 | 13.6% | 230 | 6,099 | 11 | 18.3 |
| Last year | 1,035 | 10.3% | 244 | 10,246 | 13 | 18.0 |
| All time | 1,035 | 10.3% | 244 | 10,246 | 13 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 928 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

101 sessions.

**Ran to an end without a report:** 32 of 99 sessions whose last run the core recorded as `completed` — 32.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**139,866,314 tokens** over 96 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 904,960 | 3,376,434 | 8,244,501 | 8,244,501 | 139,866,314 |
| messages per session | 96 | 235 | 293 | 315 | 11,795 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 37 | 36.6% |
| `reviewer` | 37 | 36.6% |
| `atomaton` | 27 | 26.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,153 | 39 | 25 | 1.8% |
| `read` | 1,381 | 8 | 0 | 0.6% |
| `grep` | 867 | 18 | 4 | 2.1% |
| `edit` | 549 | 17 | 0 | 3.1% |
| `load_skill` | 117 | 0 | 0 | 0% |
| `fetch` | 108 | 3 | 0 | 2.8% |
| `get_issue_comments` | 98 | 0 | 0 | 0% |
| `get_issue` | 84 | 0 | 0 | 0% |
| `list` | 82 | 1 | 0 | 1.2% |
| `get_pr` | 77 | 1 | 0 | 1.3% |
| `get_check_runs` | 71 | 2 | 0 | 2.8% |
| `search_code` | 69 | 0 | 0 | 0% |
| `commit_and_push` | 63 | 3 | 0 | 4.8% |
| `check_merge_readiness` | 58 | 0 | 0 | 0% |
| `create_pr` | 55 | 12 | 0 | 21.8% |
| `glob` | 52 | 0 | 0 | 0% |
| `write` | 49 | 1 | 0 | 2% |
| `request_close_issue` | 40 | 0 | 0 | 0% |
| `get_pr_reviews` | 39 | 0 | 0 | 0% |
| `merge_pr` | 32 | 0 | 0 | 0% |
| `get_pr_diff` | 31 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `get_branch` | 28 | 0 | 0 | 0% |
| `list_pr_review_comments` | 22 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `list_prs` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 4 | 0 | 50% |
| `create_sub_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `merge_base_into_branch` | 4 | 0 | 0 | 0% |
| `launch_sub_agent` | 3 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,608 | 74.7% |
| `edit` | 278 | 12.9% |
| `search` | 165 | 7.7% |
| `open` | 52 | 2.4% |
| `verify` | 50 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 55 | 47% |
| `japanese` | 47 | 40.2% |
| `project/conventions` | 13 | 11.1% |
| `on-demand-audit` | 1 | 0.9% |
| `web-search` | 1 | 0.9% |

## Last 30 days

215 sessions.

**Ran to an end without a report:** 45 of 206 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**609,850,491 tokens** over 254 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 252 of 254 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,224,669 | 6,301,416 | 20,308,488 | 29,805,044 | 609,850,491 |
| messages per session | 125 | 293 | 408 | 439 | 32,563 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 82 | 38.1% |
| `engineer` | 80 | 37.2% |
| `atomaton` | 52 | 24.2% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,200 | 134 | 82 | 2.2% |
| `read` | 3,665 | 19 | 0 | 0.5% |
| `grep` | 2,908 | 61 | 17 | 2.1% |
| `edit` | 1,217 | 28 | 0 | 2.3% |
| `fetch` | 716 | 61 | 0 | 8.5% |
| `list` | 227 | 3 | 0 | 1.3% |
| `get_pr` | 211 | 1 | 0 | 0.5% |
| `get_issue_comments` | 205 | 0 | 0 | 0% |
| `get_check_runs` | 203 | 5 | 0 | 2.5% |
| `load_skill` | 203 | 7 | 0 | 3.4% |
| `glob` | 194 | 0 | 0 | 0% |
| `get_issue` | 178 | 1 | 0 | 0.6% |
| `commit_and_push` | 149 | 5 | 0 | 3.4% |
| `check_merge_readiness` | 139 | 0 | 0 | 0% |
| `write` | 137 | 2 | 0 | 1.5% |
| `create_pr` | 124 | 35 | 0 | 28.2% |
| `search_code` | 97 | 0 | 0 | 0% |
| `get_branch` | 93 | 0 | 0 | 0% |
| `get_pr_reviews` | 85 | 0 | 0 | 0% |
| `get_pr_diff` | 80 | 0 | 0 | 0% |
| `request_close_issue` | 80 | 0 | 0 | 0% |
| `merge_pr` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `search_issues` | 55 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 14 | 0 | 46.7% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `delegate_readonly` | 24 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 16 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,067 | 81.7% |
| `edit` | 610 | 9.8% |
| `search` | 294 | 4.7% |
| `open` | 162 | 2.6% |
| `verify` | 67 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 36.4% |
| `conventions` | 55 | 22.7% |
| `japanese` | 47 | 19.4% |
| `writing/japanese` | 33 | 13.6% |
| `research/web-search` | 7 | 2.9% |
| `delivery/pipeline-setup` | 3 | 1.2% |
| `docs/customer-doc` | 3 | 1.2% |
| `engineering/secrets-in-a-check` | 3 | 1.2% |
| `engineering/environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last year

406 sessions.

**Ran to an end without a report:** 87 of 391 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,267,200,508 tokens** over 492 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 490 of 492 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,813,909 | 27,846,035 | 73,718,100 | 1,267,200,508 |
| messages per session | 124 | 315 | 571 | 731 | 63,915 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 163 | 40.1% |
| `engineer` | 135 | 33.3% |
| `atomaton` | 107 | 26.4% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,500 | 207 | 151 | 2% |
| `read` | 7,672 | 41 | 8 | 0.5% |
| `grep` | 5,723 | 130 | 25 | 2.3% |
| `edit` | 2,723 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,161 | 101 | 0 | 8.7% |
| `list` | 466 | 6 | 0 | 1.3% |
| `get_issue_comments` | 455 | 0 | 10 | 0% |
| `get_issue` | 449 | 14 | 5 | 3.1% |
| `get_pr` | 429 | 10 | 3 | 2.3% |
| `get_check_runs` | 417 | 15 | 0 | 3.6% |
| `glob` | 375 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 268 | 0 | 0 | 0% |
| `commit_and_push` | 260 | 13 | 0 | 5% |
| `write` | 249 | 3 | 0 | 1.2% |
| `get_branch` | 236 | 0 | 0 | 0% |
| `create_pr` | 225 | 67 | 0 | 29.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `load_skill` | 205 | 9 | 0 | 4.4% |
| `get_pr_diff` | 171 | 3 | 0 | 1.8% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 143 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 122 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 97 | 0 | 0 | 0% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `list_prs` | 78 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `launch_sub_agent` | 29 | 2 | 0 | 6.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `other` | 8,269 | 78.8% |
| `edit` | 933 | 8.9% |
| `search` | 692 | 6.6% |
| `open` | 315 | 3% |
| `verify` | 291 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 58.1% |
| `conventions` | 55 | 13.3% |
| `japanese` | 47 | 11.3% |
| `writing/japanese` | 33 | 8% |
| `delivery/pipeline-setup` | 10 | 2.4% |
| `research/web-search` | 10 | 2.4% |
| `engineering/environment` | 7 | 1.7% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

429 sessions.

**Ran to an end without a report:** 87 of 391 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,267,200,508 tokens** over 492 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 490 of 492 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,813,909 | 27,846,035 | 73,718,100 | 1,267,200,508 |
| messages per session | 115 | 306 | 571 | 731 | 64,054 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 169 | 39.4% |
| `engineer` | 148 | 34.5% |
| `atomaton` | 111 | 25.9% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,500 | 207 | 151 | 2% |
| `read` | 7,672 | 41 | 8 | 0.5% |
| `grep` | 5,723 | 130 | 25 | 2.3% |
| `edit` | 2,723 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,161 | 101 | 0 | 8.7% |
| `list` | 466 | 6 | 0 | 1.3% |
| `get_issue_comments` | 455 | 0 | 10 | 0% |
| `get_issue` | 449 | 14 | 5 | 3.1% |
| `get_pr` | 429 | 10 | 3 | 2.3% |
| `get_check_runs` | 417 | 15 | 0 | 3.6% |
| `glob` | 375 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 268 | 0 | 0 | 0% |
| `commit_and_push` | 260 | 13 | 0 | 5% |
| `write` | 249 | 3 | 0 | 1.2% |
| `get_branch` | 236 | 0 | 0 | 0% |
| `create_pr` | 225 | 67 | 0 | 29.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `load_skill` | 205 | 9 | 0 | 4.4% |
| `get_pr_diff` | 171 | 3 | 0 | 1.8% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 143 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 122 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 97 | 0 | 0 | 0% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `list_prs` | 78 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `launch_sub_agent` | 29 | 2 | 0 | 6.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `other` | 8,269 | 78.8% |
| `edit` | 933 | 8.9% |
| `search` | 692 | 6.6% |
| `open` | 315 | 3% |
| `verify` | 291 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 58.1% |
| `conventions` | 55 | 13.3% |
| `japanese` | 47 | 11.3% |
| `writing/japanese` | 33 | 8% |
| `delivery/pipeline-setup` | 10 | 2.4% |
| `research/web-search` | 10 | 2.4% |
| `engineering/environment` | 7 | 1.7% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-29 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `pipeline-setup`
- `secrets-in-a-check`
