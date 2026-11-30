# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 347 | 10.7% | 155 | 3,219 | 10 | 11.5 |
| Last 30 days | 736 | 11% | 222 | 6,099 | 11 | 16.4 |
| Last year | 1,176 | 9.1% | 237 | 10,246 | 12 | 17.0 |
| All time | 1,176 | 9.1% | 237 | 10,246 | 12 | 17.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,069 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

158 sessions.

**Ran to an end without a report:** 47 of 156 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**198,509,253 tokens** over 145 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 916,962 | 2,879,093 | 6,301,416 | 8,244,501 | 198,509,253 |
| messages per session | 98 | 232 | 293 | 315 | 18,040 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 62 | 39.2% |
| `engineer` | 51 | 32.3% |
| `atomaton` | 45 | 28.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,251 | 74 | 57 | 2.3% |
| `read` | 2,133 | 15 | 0 | 0.7% |
| `grep` | 1,288 | 21 | 5 | 1.6% |
| `edit` | 841 | 20 | 0 | 2.4% |
| `load_skill` | 216 | 0 | 0 | 0% |
| `fetch` | 201 | 5 | 0 | 2.5% |
| `get_check_runs` | 154 | 7 | 0 | 4.5% |
| `get_issue` | 146 | 0 | 0 | 0% |
| `get_pr` | 145 | 1 | 1 | 0.7% |
| `get_issue_comments` | 144 | 0 | 0 | 0% |
| `list` | 142 | 3 | 0 | 2.1% |
| `glob` | 112 | 0 | 0 | 0% |
| `commit_and_push` | 101 | 6 | 0 | 5.9% |
| `check_merge_readiness` | 100 | 0 | 0 | 0% |
| `create_pr` | 89 | 18 | 0 | 20.2% |
| `search_code` | 76 | 0 | 0 | 0% |
| `write` | 74 | 1 | 0 | 1.4% |
| `get_branch` | 71 | 0 | 0 | 0% |
| `get_pr_reviews` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 62 | 0 | 0 | 0% |
| `get_pr_diff` | 55 | 0 | 0 | 0% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `list_pr_review_comments` | 43 | 0 | 0 | 0% |
| `search_issues` | 41 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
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
| `other` | 2,413 | 74.2% |
| `edit` | 397 | 12.2% |
| `search` | 264 | 8.1% |
| `verify` | 98 | 3% |
| `open` | 79 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 116 | 53.7% |
| `japanese` | 96 | 44.4% |
| `on-demand-audit` | 1 | 0.5% |
| `pipeline-setup` | 1 | 0.5% |
| `project/conventions` | 1 | 0.5% |
| `web-search` | 1 | 0.5% |

## Last 30 days

288 sessions.

**Ran to an end without a report:** 66 of 279 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**674,760,055 tokens** over 313 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 311 of 313 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,072,289 | 5,067,507 | 17,629,142 | 29,805,044 | 674,760,055 |
| messages per session | 114 | 281 | 408 | 439 | 40,063 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 115 | 39.9% |
| `engineer` | 102 | 35.4% |
| `atomaton` | 70 | 24.3% |
| `architect` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,481 | 173 | 116 | 2.3% |
| `read` | 4,597 | 27 | 0 | 0.6% |
| `grep` | 3,443 | 64 | 18 | 1.9% |
| `edit` | 1,565 | 34 | 0 | 2.2% |
| `fetch` | 812 | 63 | 0 | 7.8% |
| `load_skill` | 314 | 7 | 0 | 2.2% |
| `get_check_runs` | 294 | 10 | 0 | 3.4% |
| `list` | 294 | 5 | 0 | 1.7% |
| `get_pr` | 291 | 1 | 1 | 0.3% |
| `glob` | 262 | 0 | 0 | 0% |
| `get_issue_comments` | 255 | 0 | 0 | 0% |
| `get_issue` | 240 | 1 | 0 | 0.4% |
| `commit_and_push` | 197 | 8 | 0 | 4.1% |
| `check_merge_readiness` | 192 | 0 | 0 | 0% |
| `create_pr` | 169 | 44 | 0 | 26% |
| `write` | 167 | 2 | 0 | 1.2% |
| `get_branch` | 141 | 0 | 0 | 0% |
| `get_pr_reviews` | 124 | 0 | 0 | 0% |
| `request_close_issue` | 110 | 0 | 0 | 0% |
| `get_pr_diff` | 107 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `merge_pr` | 88 | 0 | 0 | 0% |
| `list_pr_review_comments` | 82 | 0 | 0 | 0% |
| `search_issues` | 67 | 0 | 0 | 0% |
| `list_prs` | 45 | 0 | 0 | 0% |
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
| `other` | 6,013 | 80.4% |
| `edit` | 745 | 10% |
| `search` | 403 | 5.4% |
| `open` | 199 | 2.7% |
| `verify` | 121 | 1.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 116 | 32.9% |
| `japanese` | 96 | 27.2% |
| `project/conventions` | 88 | 24.9% |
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

479 sessions.

**Ran to an end without a report:** 108 of 464 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,332,751,718 tokens** over 553 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 551 of 553 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 5,484,738 | 21,812,397 | 73,718,100 | 1,332,751,718 |
| messages per session | 115 | 293 | 571 | 731 | 71,415 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 196 | 40.9% |
| `engineer` | 157 | 32.8% |
| `atomaton` | 125 | 26.1% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,781 | 246 | 185 | 2.1% |
| `read` | 8,604 | 49 | 8 | 0.6% |
| `grep` | 6,258 | 133 | 26 | 2.1% |
| `edit` | 3,071 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,257 | 103 | 0 | 8.2% |
| `list` | 533 | 8 | 0 | 1.5% |
| `get_issue` | 511 | 14 | 5 | 2.7% |
| `get_pr` | 509 | 10 | 4 | 2% |
| `get_check_runs` | 508 | 20 | 0 | 3.9% |
| `get_issue_comments` | 505 | 0 | 10 | 0% |
| `glob` | 443 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 321 | 0 | 0 | 0% |
| `load_skill` | 316 | 9 | 0 | 2.8% |
| `commit_and_push` | 308 | 16 | 0 | 5.2% |
| `get_branch` | 284 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 270 | 76 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 198 | 3 | 0 | 1.5% |
| `search_issues` | 175 | 0 | 3 | 0% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 111 | 0 | 0 | 0% |
| `list_prs` | 89 | 0 | 0 | 0% |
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
| `other` | 9,215 | 78.2% |
| `edit` | 1,068 | 9.1% |
| `search` | 801 | 6.8% |
| `open` | 352 | 3% |
| `verify` | 345 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.8% |
| `conventions` | 116 | 22.1% |
| `japanese` | 96 | 18.3% |
| `writing/japanese` | 33 | 6.3% |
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

502 sessions.

**Ran to an end without a report:** 108 of 464 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,332,751,718 tokens** over 553 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 551 of 553 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 5,484,738 | 21,812,397 | 73,718,100 | 1,332,751,718 |
| messages per session | 110 | 290 | 557 | 731 | 71,554 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 202 | 40.2% |
| `engineer` | 170 | 33.9% |
| `atomaton` | 129 | 25.7% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,781 | 246 | 185 | 2.1% |
| `read` | 8,604 | 49 | 8 | 0.6% |
| `grep` | 6,258 | 133 | 26 | 2.1% |
| `edit` | 3,071 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,257 | 103 | 0 | 8.2% |
| `list` | 533 | 8 | 0 | 1.5% |
| `get_issue` | 511 | 14 | 5 | 2.7% |
| `get_pr` | 509 | 10 | 4 | 2% |
| `get_check_runs` | 508 | 20 | 0 | 3.9% |
| `get_issue_comments` | 505 | 0 | 10 | 0% |
| `glob` | 443 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 321 | 0 | 0 | 0% |
| `load_skill` | 316 | 9 | 0 | 2.8% |
| `commit_and_push` | 308 | 16 | 0 | 5.2% |
| `get_branch` | 284 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 270 | 76 | 0 | 28.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 198 | 3 | 0 | 1.5% |
| `search_issues` | 175 | 0 | 3 | 0% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 111 | 0 | 0 | 0% |
| `list_prs` | 89 | 0 | 0 | 0% |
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
| `other` | 9,215 | 78.2% |
| `edit` | 1,068 | 9.1% |
| `search` | 801 | 6.8% |
| `open` | 352 | 3% |
| `verify` | 345 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.8% |
| `conventions` | 116 | 22.1% |
| `japanese` | 96 | 18.3% |
| `writing/japanese` | 33 | 6.3% |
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
