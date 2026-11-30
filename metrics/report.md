# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 327 | 11.3% | 149 | 3,219 | 10 | 11.2 |
| Last 30 days | 716 | 11.3% | 217 | 6,099 | 11 | 16.3 |
| Last year | 1,156 | 9.3% | 235 | 10,246 | 12 | 16.9 |
| All time | 1,156 | 9.3% | 235 | 10,246 | 12 | 16.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,049 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

152 sessions.

**Ran to an end without a report:** 46 of 150 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**181,507,705 tokens** over 136 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 884,958 | 2,819,192 | 6,301,416 | 8,244,501 | 181,507,705 |
| messages per session | 91 | 219 | 293 | 315 | 16,926 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 60 | 39.5% |
| `engineer` | 48 | 31.6% |
| `atomaton` | 44 | 28.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,997 | 67 | 51 | 2.2% |
| `read` | 2,057 | 13 | 0 | 0.6% |
| `grep` | 1,246 | 21 | 4 | 1.7% |
| `edit` | 762 | 20 | 0 | 2.6% |
| `load_skill` | 208 | 0 | 0 | 0% |
| `fetch` | 168 | 5 | 0 | 3% |
| `get_check_runs` | 141 | 7 | 0 | 5% |
| `get_issue_comments` | 140 | 0 | 0 | 0% |
| `get_issue` | 137 | 0 | 0 | 0% |
| `get_pr` | 135 | 1 | 0 | 0.7% |
| `list` | 132 | 3 | 0 | 2.3% |
| `glob` | 99 | 0 | 0 | 0% |
| `check_merge_readiness` | 92 | 0 | 0 | 0% |
| `commit_and_push` | 90 | 4 | 0 | 4.4% |
| `create_pr` | 81 | 16 | 0 | 19.8% |
| `search_code` | 76 | 0 | 0 | 0% |
| `get_pr_reviews` | 67 | 0 | 0 | 0% |
| `write` | 67 | 1 | 0 | 1.5% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `request_close_issue` | 59 | 0 | 0 | 0% |
| `get_pr_diff` | 53 | 0 | 0 | 0% |
| `merge_pr` | 50 | 0 | 0 | 0% |
| `list_pr_review_comments` | 41 | 0 | 0 | 0% |
| `search_issues` | 40 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 7 | 0 | 58.3% |
| `launch_sub_agent` | 11 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,229 | 74.4% |
| `edit` | 360 | 12% |
| `search` | 252 | 8.4% |
| `verify` | 85 | 2.8% |
| `open` | 71 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 112 | 53.8% |
| `japanese` | 92 | 44.2% |
| `on-demand-audit` | 1 | 0.5% |
| `pipeline-setup` | 1 | 0.5% |
| `project/conventions` | 1 | 0.5% |
| `web-search` | 1 | 0.5% |

## Last 30 days

282 sessions.

**Ran to an end without a report:** 65 of 273 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**657,758,507 tokens** over 304 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 302 of 304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,052,101 | 5,175,119 | 17,629,142 | 29,805,044 | 657,758,507 |
| messages per session | 110 | 279 | 408 | 439 | 38,949 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 113 | 40.1% |
| `engineer` | 99 | 35.1% |
| `atomaton` | 69 | 24.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,227 | 166 | 110 | 2.3% |
| `read` | 4,521 | 25 | 0 | 0.6% |
| `grep` | 3,401 | 64 | 17 | 1.9% |
| `edit` | 1,486 | 34 | 0 | 2.3% |
| `fetch` | 779 | 63 | 0 | 8.1% |
| `load_skill` | 306 | 7 | 0 | 2.3% |
| `list` | 284 | 5 | 0 | 1.8% |
| `get_check_runs` | 281 | 10 | 0 | 3.6% |
| `get_pr` | 281 | 1 | 0 | 0.4% |
| `get_issue_comments` | 251 | 0 | 0 | 0% |
| `glob` | 249 | 0 | 0 | 0% |
| `get_issue` | 231 | 1 | 0 | 0.4% |
| `commit_and_push` | 186 | 6 | 0 | 3.2% |
| `check_merge_readiness` | 184 | 0 | 0 | 0% |
| `create_pr` | 161 | 42 | 0 | 26.1% |
| `write` | 160 | 2 | 0 | 1.3% |
| `get_branch` | 136 | 0 | 0 | 0% |
| `get_pr_reviews` | 121 | 0 | 0 | 0% |
| `request_close_issue` | 107 | 0 | 0 | 0% |
| `get_pr_diff` | 105 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `list_pr_review_comments` | 80 | 0 | 0 | 0% |
| `search_issues` | 66 | 0 | 0 | 0% |
| `list_prs` | 44 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 37 | 18 | 0 | 48.6% |
| `delegate_readonly` | 29 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,829 | 80.7% |
| `edit` | 708 | 9.8% |
| `search` | 391 | 5.4% |
| `open` | 191 | 2.6% |
| `verify` | 108 | 1.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 112 | 32.5% |
| `japanese` | 92 | 26.7% |
| `project/conventions` | 88 | 25.5% |
| `writing/japanese` | 33 | 9.6% |
| `research/web-search` | 7 | 2% |
| `delivery/pipeline-setup` | 3 | 0.9% |
| `docs/customer-doc` | 3 | 0.9% |
| `engineering/secrets-in-a-check` | 3 | 0.9% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

473 sessions.

**Ran to an end without a report:** 107 of 458 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,315,750,170 tokens** over 544 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 542 of 544 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,525 | 5,530,003 | 21,812,397 | 73,718,100 | 1,315,750,170 |
| messages per session | 111 | 293 | 571 | 731 | 70,301 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 194 | 41% |
| `engineer` | 154 | 32.6% |
| `atomaton` | 124 | 26.2% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,527 | 239 | 179 | 2.1% |
| `read` | 8,528 | 47 | 8 | 0.6% |
| `grep` | 6,216 | 133 | 25 | 2.1% |
| `edit` | 2,992 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,224 | 103 | 0 | 8.4% |
| `list` | 523 | 8 | 0 | 1.5% |
| `get_issue` | 502 | 14 | 5 | 2.8% |
| `get_issue_comments` | 501 | 0 | 10 | 0% |
| `get_pr` | 499 | 10 | 3 | 2% |
| `get_check_runs` | 495 | 20 | 0 | 4% |
| `glob` | 430 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 313 | 0 | 0 | 0% |
| `load_skill` | 308 | 9 | 0 | 2.9% |
| `commit_and_push` | 297 | 14 | 0 | 4.7% |
| `get_branch` | 279 | 0 | 0 | 0% |
| `write` | 272 | 3 | 0 | 1.1% |
| `create_pr` | 262 | 74 | 0 | 28.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 196 | 3 | 0 | 1.5% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 170 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 158 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 121 | 0 | 0 | 0% |
| `list_pr_review_comments` | 109 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 24 | 0 | 40% |
| `delegate_readonly` | 50 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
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
| `other` | 9,031 | 78.3% |
| `edit` | 1,031 | 8.9% |
| `search` | 789 | 6.8% |
| `open` | 344 | 3% |
| `verify` | 332 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 46.5% |
| `conventions` | 112 | 21.6% |
| `japanese` | 92 | 17.8% |
| `writing/japanese` | 33 | 6.4% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.4% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

496 sessions.

**Ran to an end without a report:** 107 of 458 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,315,750,170 tokens** over 544 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 542 of 544 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,525 | 5,530,003 | 21,812,397 | 73,718,100 | 1,315,750,170 |
| messages per session | 108 | 292 | 571 | 731 | 70,440 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 200 | 40.3% |
| `engineer` | 167 | 33.7% |
| `atomaton` | 128 | 25.8% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,527 | 239 | 179 | 2.1% |
| `read` | 8,528 | 47 | 8 | 0.6% |
| `grep` | 6,216 | 133 | 25 | 2.1% |
| `edit` | 2,992 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,224 | 103 | 0 | 8.4% |
| `list` | 523 | 8 | 0 | 1.5% |
| `get_issue` | 502 | 14 | 5 | 2.8% |
| `get_issue_comments` | 501 | 0 | 10 | 0% |
| `get_pr` | 499 | 10 | 3 | 2% |
| `get_check_runs` | 495 | 20 | 0 | 4% |
| `glob` | 430 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 313 | 0 | 0 | 0% |
| `load_skill` | 308 | 9 | 0 | 2.9% |
| `commit_and_push` | 297 | 14 | 0 | 4.7% |
| `get_branch` | 279 | 0 | 0 | 0% |
| `write` | 272 | 3 | 0 | 1.1% |
| `create_pr` | 262 | 74 | 0 | 28.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 196 | 3 | 0 | 1.5% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 170 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 158 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 121 | 0 | 0 | 0% |
| `list_pr_review_comments` | 109 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 24 | 0 | 40% |
| `delegate_readonly` | 50 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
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
| `other` | 9,031 | 78.3% |
| `edit` | 1,031 | 8.9% |
| `search` | 789 | 6.8% |
| `open` | 344 | 3% |
| `verify` | 332 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 46.5% |
| `conventions` | 112 | 21.6% |
| `japanese` | 92 | 17.8% |
| `writing/japanese` | 33 | 6.4% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.4% |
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
