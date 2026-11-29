# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-29.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 256 | 18% | 111 | 3,219 | 9 | 7.8 |
| Last 30 days | 610 | 13.3% | 230 | 6,099 | 10 | 18.2 |
| Last year | 1,048 | 10.2% | 243 | 10,246 | 12 | 17.7 |
| All time | 1,048 | 10.2% | 243 | 10,246 | 12 | 17.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 941 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

106 sessions.

**Ran to an end without a report:** 34 of 104 sessions whose last run the core recorded as `completed` — 32.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**144,330,578 tokens** over 101 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 884,958 | 3,174,001 | 6,301,416 | 8,244,501 | 144,330,578 |
| messages per session | 96 | 236 | 293 | 315 | 12,438 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 39 | 36.8% |
| `reviewer` | 39 | 36.8% |
| `atomaton` | 28 | 26.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,315 | 44 | 28 | 1.9% |
| `read` | 1,423 | 8 | 0 | 0.6% |
| `grep` | 887 | 18 | 4 | 2% |
| `edit` | 563 | 17 | 0 | 3% |
| `load_skill` | 127 | 0 | 0 | 0% |
| `fetch` | 126 | 3 | 0 | 2.4% |
| `get_issue_comments` | 100 | 0 | 0 | 0% |
| `get_issue` | 90 | 0 | 0 | 0% |
| `get_pr` | 85 | 1 | 0 | 1.2% |
| `list` | 83 | 1 | 0 | 1.2% |
| `get_check_runs` | 80 | 3 | 0 | 3.8% |
| `search_code` | 69 | 0 | 0 | 0% |
| `commit_and_push` | 67 | 3 | 0 | 4.5% |
| `check_merge_readiness` | 61 | 0 | 0 | 0% |
| `create_pr` | 58 | 12 | 0 | 20.7% |
| `glob` | 53 | 0 | 0 | 0% |
| `write` | 51 | 1 | 0 | 2% |
| `request_close_issue` | 43 | 0 | 0 | 0% |
| `get_pr_reviews` | 42 | 0 | 0 | 0% |
| `get_branch` | 36 | 0 | 0 | 0% |
| `merge_pr` | 35 | 0 | 0 | 0% |
| `get_pr_diff` | 34 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_pr_review_comments` | 25 | 0 | 0 | 0% |
| `delegate_readonly` | 17 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 4 | 0 | 50% |
| `create_sub_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 5 | 0 | 0 | 0% |
| `merge_base_into_branch` | 5 | 1 | 0 | 20% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,756 | 75.9% |
| `edit` | 288 | 12.4% |
| `search` | 169 | 7.3% |
| `open` | 52 | 2.2% |
| `verify` | 50 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 60 | 47.2% |
| `japanese` | 52 | 40.9% |
| `project/conventions` | 13 | 10.2% |
| `on-demand-audit` | 1 | 0.8% |
| `web-search` | 1 | 0.8% |

## Last 30 days

220 sessions.

**Ran to an end without a report:** 47 of 211 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**614,314,755 tokens** over 259 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 257 of 259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 6,301,416 | 20,308,488 | 29,805,044 | 614,314,755 |
| messages per session | 125 | 293 | 408 | 439 | 33,206 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 84 | 38.2% |
| `engineer` | 82 | 37.3% |
| `atomaton` | 53 | 24.1% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,362 | 139 | 85 | 2.2% |
| `read` | 3,707 | 19 | 0 | 0.5% |
| `grep` | 2,928 | 61 | 17 | 2.1% |
| `edit` | 1,231 | 28 | 0 | 2.3% |
| `fetch` | 734 | 61 | 0 | 8.3% |
| `list` | 228 | 3 | 0 | 1.3% |
| `get_pr` | 219 | 1 | 0 | 0.5% |
| `load_skill` | 213 | 7 | 0 | 3.3% |
| `get_check_runs` | 212 | 6 | 0 | 2.8% |
| `get_issue_comments` | 207 | 0 | 0 | 0% |
| `glob` | 195 | 0 | 0 | 0% |
| `get_issue` | 184 | 1 | 0 | 0.5% |
| `commit_and_push` | 153 | 5 | 0 | 3.3% |
| `check_merge_readiness` | 142 | 0 | 0 | 0% |
| `write` | 139 | 2 | 0 | 1.4% |
| `create_pr` | 127 | 35 | 0 | 27.6% |
| `get_branch` | 101 | 0 | 0 | 0% |
| `search_code` | 97 | 0 | 0 | 0% |
| `get_pr_reviews` | 88 | 0 | 0 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `request_close_issue` | 83 | 0 | 0 | 0% |
| `merge_pr` | 63 | 0 | 0 | 0% |
| `list_pr_review_comments` | 59 | 0 | 0 | 0% |
| `search_issues` | 55 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `list_prs` | 37 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 14 | 0 | 46.7% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `delegate_readonly` | 25 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 18 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 7 | 1 | 0 | 14.3% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,215 | 82% |
| `edit` | 620 | 9.7% |
| `search` | 298 | 4.7% |
| `open` | 162 | 2.5% |
| `verify` | 67 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 34.9% |
| `conventions` | 60 | 23.8% |
| `japanese` | 52 | 20.6% |
| `writing/japanese` | 33 | 13.1% |
| `research/web-search` | 7 | 2.8% |
| `delivery/pipeline-setup` | 3 | 1.2% |
| `docs/customer-doc` | 3 | 1.2% |
| `engineering/secrets-in-a-check` | 3 | 1.2% |
| `engineering/environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last year

411 sessions.

**Ran to an end without a report:** 89 of 396 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,271,664,772 tokens** over 497 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 495 of 497 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,232,143 | 5,813,909 | 27,846,035 | 73,718,100 | 1,271,664,772 |
| messages per session | 123 | 307 | 571 | 731 | 64,558 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 165 | 40.1% |
| `engineer` | 137 | 33.3% |
| `atomaton` | 108 | 26.3% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,662 | 212 | 154 | 2% |
| `read` | 7,714 | 41 | 8 | 0.5% |
| `grep` | 5,743 | 130 | 25 | 2.3% |
| `edit` | 2,737 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,179 | 101 | 0 | 8.6% |
| `list` | 467 | 6 | 0 | 1.3% |
| `get_issue_comments` | 457 | 0 | 10 | 0% |
| `get_issue` | 455 | 14 | 5 | 3.1% |
| `get_pr` | 437 | 10 | 3 | 2.3% |
| `get_check_runs` | 426 | 16 | 0 | 3.8% |
| `glob` | 376 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 271 | 0 | 0 | 0% |
| `commit_and_push` | 264 | 13 | 0 | 4.9% |
| `write` | 251 | 3 | 0 | 1.2% |
| `get_branch` | 244 | 0 | 0 | 0% |
| `create_pr` | 228 | 67 | 0 | 29.4% |
| `load_skill` | 215 | 9 | 0 | 4.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 174 | 3 | 0 | 1.7% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 146 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 125 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 100 | 0 | 0 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `list_prs` | 81 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `launch_sub_agent` | 31 | 2 | 0 | 6.5% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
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
| `merge_base_into_branch` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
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
| `other` | 8,417 | 78.9% |
| `edit` | 943 | 8.8% |
| `search` | 696 | 6.5% |
| `open` | 315 | 3% |
| `verify` | 291 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 56.7% |
| `conventions` | 60 | 14.1% |
| `japanese` | 52 | 12.2% |
| `writing/japanese` | 33 | 7.8% |
| `delivery/pipeline-setup` | 10 | 2.4% |
| `research/web-search` | 10 | 2.4% |
| `engineering/environment` | 7 | 1.6% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

434 sessions.

**Ran to an end without a report:** 89 of 396 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,271,664,772 tokens** over 497 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 495 of 497 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,232,143 | 5,813,909 | 27,846,035 | 73,718,100 | 1,271,664,772 |
| messages per session | 115 | 303 | 571 | 731 | 64,697 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 171 | 39.4% |
| `engineer` | 150 | 34.6% |
| `atomaton` | 112 | 25.8% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,662 | 212 | 154 | 2% |
| `read` | 7,714 | 41 | 8 | 0.5% |
| `grep` | 5,743 | 130 | 25 | 2.3% |
| `edit` | 2,737 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,179 | 101 | 0 | 8.6% |
| `list` | 467 | 6 | 0 | 1.3% |
| `get_issue_comments` | 457 | 0 | 10 | 0% |
| `get_issue` | 455 | 14 | 5 | 3.1% |
| `get_pr` | 437 | 10 | 3 | 2.3% |
| `get_check_runs` | 426 | 16 | 0 | 3.8% |
| `glob` | 376 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 271 | 0 | 0 | 0% |
| `commit_and_push` | 264 | 13 | 0 | 4.9% |
| `write` | 251 | 3 | 0 | 1.2% |
| `get_branch` | 244 | 0 | 0 | 0% |
| `create_pr` | 228 | 67 | 0 | 29.4% |
| `load_skill` | 215 | 9 | 0 | 4.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 174 | 3 | 0 | 1.7% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 146 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 125 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 100 | 0 | 0 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `list_prs` | 81 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `launch_sub_agent` | 31 | 2 | 0 | 6.5% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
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
| `merge_base_into_branch` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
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
| `other` | 8,417 | 78.9% |
| `edit` | 943 | 8.8% |
| `search` | 696 | 6.5% |
| `open` | 315 | 3% |
| `verify` | 291 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 56.7% |
| `conventions` | 60 | 14.1% |
| `japanese` | 52 | 12.2% |
| `writing/japanese` | 33 | 7.8% |
| `delivery/pipeline-setup` | 10 | 2.4% |
| `research/web-search` | 10 | 2.4% |
| `engineering/environment` | 7 | 1.6% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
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
- `pipeline-setup`
- `secrets-in-a-check`
