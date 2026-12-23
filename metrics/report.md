# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,218 | 2.2% | 45 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,804 | 3.3% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,638 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,638 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,406 |
| `failed` | 179 |
| `stopped` | 37 |
| `context_limit` | 16 |

## Last 7 days

831 sessions.

**Ran to an end without a report:** 192 of 820 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**724,017,772 tokens** over 1,225 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,203 of 1,225 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 351,112 | 1,304,908 | 3,600,761 | 9,592,390 | 724,017,772 |
| messages per session | 51 | 144 | 279 | 345 | 57,024 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 280 | 33.7% |
| `reviewer` | 280 | 33.7% |
| `atomaton` | 202 | 24.3% |
| `architect` | 69 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,503 | 327 | 117 | 4.4% |
| `read` | 4,137 | 101 | 3 | 2.4% |
| `grep` | 2,702 | 220 | 7 | 8.1% |
| `check_merge_readiness` | 870 | 43 | 1 | 4.9% |
| `edit` | 716 | 16 | 0 | 2.2% |
| `get_issue_comments` | 582 | 17 | 1 | 2.9% |
| `commit_and_push` | 572 | 64 | 1 | 11.2% |
| `load_skill` | 541 | 15 | 1 | 2.8% |
| `create_pr` | 469 | 136 | 2 | 29% |
| `merge_base_into_branch` | 390 | 70 | 9 | 17.9% |
| `get_issue` | 387 | 4 | 0 | 1% |
| `list_workflow_runs` | 365 | 18 | 0 | 4.9% |
| `get_pr` | 334 | 9 | 1 | 2.7% |
| `get_pr_diff` | 310 | 2 | 0 | 0.6% |
| `search_issues` | 272 | 0 | 0 | 0% |
| `request_close_issue` | 243 | 4 | 0 | 1.6% |
| `get_workflow_run` | 240 | 9 | 3 | 3.8% |
| `delegate` | 237 | 1 | 0 | 0.4% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `get_check_runs` | 188 | 11 | 0 | 5.9% |
| `fetch` | 172 | 6 | 0 | 3.5% |
| `get_branch` | 170 | 5 | 1 | 2.9% |
| `search_code` | 151 | 0 | 0 | 0% |
| `write` | 149 | 3 | 0 | 2% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `update_pr` | 142 | 6 | 0 | 4.2% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 77 | 0 | 0 | 0% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 57 | 0 | 0 | 0% |
| `get_pr_reviews` | 49 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 23 | 3 | 0 | 13% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,089 | 67.8% |
| `edit` | 1,231 | 16.4% |
| `open` | 593 | 7.9% |
| `search` | 396 | 5.3% |
| `verify` | 194 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 340 | 62.8% |
| `conventions` | 171 | 31.6% |
| `invariant-shape` | 22 | 4.1% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,972 sessions.

**Ran to an end without a report:** 518 of 1,922 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,976,848,885 tokens** over 2,368 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,344 of 2,368 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,915,700 | 9,337,047 | 35,882,108 | 2,976,848,885 |
| messages per session | 81 | 223 | 340 | 598 | 202,603 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 697 | 35.3% |
| `engineer` | 665 | 33.7% |
| `atomaton` | 516 | 26.2% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,070 | 974 | 547 | 2.7% |
| `read` | 21,718 | 246 | 20 | 1.1% |
| `grep` | 11,342 | 326 | 26 | 2.9% |
| `edit` | 5,832 | 140 | 1 | 2.4% |
| `load_skill` | 1,801 | 16 | 3 | 0.9% |
| `check_merge_readiness` | 1,724 | 53 | 1 | 3.1% |
| `get_issue_comments` | 1,598 | 18 | 3 | 1.1% |
| `fetch` | 1,485 | 102 | 1 | 6.9% |
| `commit_and_push` | 1,349 | 121 | 2 | 9% |
| `get_pr` | 1,335 | 15 | 4 | 1.1% |
| `get_issue` | 1,230 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,214 | 50 | 0 | 4.1% |
| `create_pr` | 1,014 | 197 | 3 | 19.4% |
| `get_pr_diff` | 823 | 3 | 0 | 0.4% |
| `write` | 811 | 13 | 0 | 1.6% |
| `get_branch` | 743 | 9 | 1 | 1.2% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 627 | 8 | 0 | 1.3% |
| `search_issues` | 542 | 1 | 0 | 0.2% |
| `merge_pr` | 532 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 498 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 483 | 82 | 9 | 17% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 368 | 26 | 0 | 7.1% |
| `list_workflow_runs` | 365 | 18 | 0 | 4.9% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 300 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_workflow_run` | 240 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 204 | 17 | 1 | 8.3% |
| `list_prs` | 176 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 103 | 0 | 0 | 0% |
| `sync_branch` | 67 | 22 | 0 | 32.8% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,944 | 71.9% |
| `edit` | 4,213 | 11.7% |
| `search` | 2,939 | 8.1% |
| `open` | 1,766 | 4.9% |
| `verify` | 1,208 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 869 | 48.3% |
| `conventions` | 854 | 47.4% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,295 sessions.

**Ran to an end without a report:** 580 of 2,232 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,111,293,977 tokens** over 2,777 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,751 of 2,777 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,311,047 | 11,546,188 | 73,718,100 | 4,111,293,977 |
| messages per session | 87 | 236 | 400 | 731 | 256,164 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 832 | 36.3% |
| `engineer` | 772 | 33.6% |
| `atomaton` | 596 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,647 | 1,146 | 670 | 2.6% |
| `read` | 28,210 | 280 | 20 | 1% |
| `grep` | 16,323 | 438 | 46 | 2.7% |
| `edit` | 8,065 | 178 | 1 | 2.2% |
| `fetch` | 2,546 | 200 | 1 | 7.9% |
| `get_issue_comments` | 1,960 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,946 | 53 | 1 | 2.7% |
| `load_skill` | 1,902 | 25 | 3 | 1.3% |
| `get_pr` | 1,700 | 24 | 4 | 1.4% |
| `get_issue` | 1,597 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,569 | 63 | 0 | 4% |
| `commit_and_push` | 1,557 | 131 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,196 | 255 | 3 | 21.3% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,016 | 15 | 0 | 1.5% |
| `get_pr_diff` | 966 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 956 | 9 | 1 | 0.9% |
| `request_close_issue` | 739 | 9 | 0 | 1.2% |
| `search_issues` | 676 | 1 | 3 | 0.1% |
| `merge_pr` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 590 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 488 | 82 | 9 | 16.8% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 368 | 26 | 0 | 7.1% |
| `list_workflow_runs` | 365 | 18 | 0 | 4.9% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 329 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 244 | 0 | 4 | 0% |
| `get_workflow_run` | 240 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 119 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,791 | 73.4% |
| `edit` | 4,886 | 10.9% |
| `search` | 3,476 | 7.8% |
| `open` | 2,039 | 4.6% |
| `verify` | 1,455 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 869 | 41.1% |
| `conventions` | 854 | 40.4% |
| `project/conventions` | 241 | 11.4% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,422 sessions.

**Ran to an end without a report:** 580 of 2,232 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 127 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,111,293,977 tokens** over 2,777 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,751 of 2,777 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,311,047 | 11,546,188 | 73,718,100 | 4,111,293,977 |
| messages per session | 82 | 233 | 397 | 731 | 256,703 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 864 | 35.7% |
| `reviewer` | 842 | 34.8% |
| `atomaton` | 620 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,647 | 1,146 | 670 | 2.6% |
| `read` | 28,210 | 280 | 20 | 1% |
| `grep` | 16,323 | 438 | 46 | 2.7% |
| `edit` | 8,065 | 178 | 1 | 2.2% |
| `fetch` | 2,546 | 200 | 1 | 7.9% |
| `get_issue_comments` | 1,960 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,946 | 53 | 1 | 2.7% |
| `load_skill` | 1,902 | 25 | 3 | 1.3% |
| `get_pr` | 1,700 | 24 | 4 | 1.4% |
| `get_issue` | 1,597 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,569 | 63 | 0 | 4% |
| `commit_and_push` | 1,557 | 131 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,196 | 255 | 3 | 21.3% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,016 | 15 | 0 | 1.5% |
| `get_pr_diff` | 966 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 956 | 9 | 1 | 0.9% |
| `request_close_issue` | 739 | 9 | 0 | 1.2% |
| `search_issues` | 676 | 1 | 3 | 0.1% |
| `merge_pr` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 590 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 488 | 82 | 9 | 16.8% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 368 | 26 | 0 | 7.1% |
| `list_workflow_runs` | 365 | 18 | 0 | 4.9% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 329 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 244 | 0 | 4 | 0% |
| `get_workflow_run` | 240 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 119 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,791 | 73.4% |
| `edit` | 4,886 | 10.9% |
| `search` | 3,476 | 7.8% |
| `open` | 2,039 | 4.6% |
| `verify` | 1,455 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 869 | 41.1% |
| `conventions` | 854 | 40.4% |
| `project/conventions` | 241 | 11.4% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 7172 |
| Atomaton Check | `run list` | 2568 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1772 |
| Atomaton Check | `api graphql` | 700 |
| Atomaton Check | `api repos/:repo/issues/:n` | 442 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 374 |
| Atomaton Check | `issue list` | 357 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 151 |
| Atomaton Check | `pr list` | 136 |
| Atomaton Check | `api repos/:repo/collaborators` | 119 |
| Atomaton Check | `issue create` | 119 |
| Atomaton Check | `workflow run` | 52 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 51 |
| Atomaton Check | `pr view` | 36 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 34 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 34 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 18 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 18 |
| Atomaton Check | `api rate_limit` | 17 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 17 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 17 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 17 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 17 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Check | `issue close` | 17 |
| Atomaton Check | `issue comment` | 17 |
| Atomaton Check | `release download` | 17 |
| Atomaton Check | `api user` | 2 |
| Atomaton Check | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/929bca399563844cd1f9ba380c4cca042d419ff8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 1 |
| **Atomaton Runner** | (all) | 5081 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 1147 |
| Atomaton Runner | `api graphql` | 902 |
| Atomaton Runner | `run list` | 561 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 557 |
| Atomaton Runner | `pr view` | 342 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 143 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 129 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 109 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 107 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 90 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 83 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 81 |
| Atomaton Runner | `api rate_limit` | 72 |
| Atomaton Runner | `issue view` | 58 |
| Atomaton Runner | `pr list` | 53 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 47 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 46 |
| Atomaton Runner | `api repos/:repo/collaborators` | 45 |
| Atomaton Runner | `workflow run` | 35 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 33 |
| Atomaton Runner | `label create` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 17 |
| Atomaton Runner | `issue comment` | 17 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 16 |
| Atomaton Runner | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...477c50546495ad39337674561fff7e3da93f8658` | 10 |
| Atomaton Runner | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 8 |
| Atomaton Runner | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/issues` | 7 |
| Atomaton Runner | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...430c69b1f3133c3e41312165755bc3b785c7ff54` | 6 |
| Atomaton Runner | `pr edit` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...05b59edf1e9ef60d060e75557d1514cc99305cc2` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...9096b033d745e6b74f9627e57bfcc61e39be442b` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...26deea27b4aa5ceb960bb23139ac3c6c7d7a376f` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...09434f76d9f67a8659e141394b3a17195e91da2c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...1266216c99f85afd05c39bde5215c7235442799c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...168b2e1bc6ae2a1dd764608bfa2730411b60c447` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3498df06d39b1b2855a97a1fa5ff96f64515b75d` | 4 |
| Atomaton Runner | `issue close` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...07bbda99d52c1456a92962addc00afd405d5de28` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...a96fe9389dbd048fcfce7f1b01f47de3efc5b475` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...d1276cfe7dcaca33c9efc897cf31b8919a42dfc2` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `api repos/:repo/branches/main` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...08baa155af029d02c8a9ef494de89faf403e373e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...17a4777385aa48ed141041f67980f2ef87c5bcce` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2232` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-update.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2163` | 1 |
| Atomaton Runner | `api repos/:repo/commits/004ba367d8b937c65553d94d26228d68a38037a0/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5e876ca/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/73d522ccb09ad6233ec7099944504f51b48e2bee/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2163/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e40dfc733437a35fbda10d47ed2d5df9e73f5c38/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...e40dfc733437a35fbda10d47ed2d5df9e73f5c38` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2232` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 1082 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 301 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 261 |
| Atomaton Patrol | `api graphql` | 237 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 80 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 75 |
| Atomaton Patrol | `pr view` | 24 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 13 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `run list` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Patrol | `label create` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `issue comment` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...3a754113edb12da94b489ff60e7bb1493e80456d` | 1 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton Validate PR** | (all) | 1040 |
| Atomaton Validate PR | `pr view` | 137 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 131 |
| Atomaton Validate PR | `run list` | 104 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 95 |
| Atomaton Validate PR | `api graphql` | 72 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 52 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 47 |
| Atomaton Validate PR | `release download` | 36 |
| Atomaton Validate PR | `workflow run` | 35 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 34 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 31 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 31 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 18 |
| Atomaton Validate PR | `workflow view` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/74b6418431b16c92f67b53d23b4dcab520d655e3...51cff499944af257b0044b7feac3df6e94750d53` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...430c69b1f3133c3e41312165755bc3b785c7ff54` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...477c50546495ad39337674561fff7e3da93f8658` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35...480583a091c88fded56f68cb724816e72094dfda` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/47a2d9fa5814b7e32888cc5e808b41dfe9d273de/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/929bca399563844cd1f9ba380c4cca042d419ff8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...17a4777385aa48ed141041f67980f2ef87c5bcce` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/74b6418431b16c92f67b53d23b4dcab520d655e3...e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...09434f76d9f67a8659e141394b3a17195e91da2c` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...1266216c99f85afd05c39bde5215c7235442799c` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...3498df06d39b1b2855a97a1fa5ff96f64515b75d` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...08baa155af029d02c8a9ef494de89faf403e373e` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...3c394836b890f74d317d8f3f38f583d0c928ac62` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...4ffe94462048b8d0a5bdb4e92d703587ad2fbe09` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b445f314dc5945413d3137ab0741c6c8518d052f...26deea27b4aa5ceb960bb23139ac3c6c7d7a376f` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...480583a091c88fded56f68cb724816e72094dfda` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 286 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 71 |
| Atomaton Manual Comment | `api graphql` | 59 |
| Atomaton Manual Comment | `run list` | 51 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `issue view` | 4 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2048` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 177 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 52 |
| Atomaton PR Closed | `api graphql` | 35 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 34 |
| Atomaton PR Closed | `pr view` | 20 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 8 |
| Atomaton PR Closed | `workflow run` | 8 |
| Atomaton PR Closed | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 39 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 17 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Deploy | `api repos/:repo/compare/main...b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0524aeba26403b85c66cda0631f91be8c812052d...73d522ccb09ad6233ec7099944504f51b48e2bee` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...f7bd5ae781524ba6d5ca2e975f57609ff42b75d4` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/0c2e15cb95393721c1c04484d3aceb387565f079...47e83d40ec2cc59309efcfe411e0fdee11c0af35` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/46303529a1a1917a9c166e9b10fa5efea5780f1a...b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/47e83d40ec2cc59309efcfe411e0fdee11c0af35...0524aeba26403b85c66cda0631f91be8c812052d` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...46303529a1a1917a9c166e9b10fa5efea5780f1a` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4...f7cfbb8535cf348e93ae52f41feeb049cf2cfd35` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35...39c0abf2fe00c2ae0f18a88b95d04697b451f3ae` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/480583a091c88fded56f68cb724816e72094dfda` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 12 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton Sub-Issue Closed | `api graphql` | 1 |
| **Atomaton Deploy Entry** | (all) | 8 |
| Atomaton Deploy Entry | `workflow run` | 8 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 14918 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 18:00 | 128 | 9024 | 0 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | 0 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 110 | 10359 | 1062 | Atomaton Validate PR: 715, Atomaton PR Closed: 108, Atomaton Manual Comment: 272, Atomaton Check: 4621, Atomaton Deploy: 24, Atomaton Runner: 3511, Atomaton Deploy Entry: 5, Atomaton Patrol: 1082, Atomaton New Release: 3, Atomaton Update: 18 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51464437783#1** |  |  | 12 | 1 |  |  |
| 51464437783 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 2 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464437783 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51464551644#1** |  |  | 9 | 1 |  |  |
| 51464551644 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51464551644 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51464551644 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51464551644 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51464551644 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51464516487#1** |  |  | 13 | 1 |  |  |
| 51464516487 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 2 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51464516487 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51464547411#1** |  |  | 13 | 1 |  |  |
| 51464547411 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 2 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51464547411 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51464566556#1** |  |  | 41 | 7 |  |  |
| 51464566556 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...17a4777385aa48ed141041f67980f2ef87c5bcce` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 2 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...17a4777385aa48ed141041f67980f2ef87c5bcce` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51464566556 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51458704515#1** |  |  | 252 | 29 | -1159 | -575 |
| 51458704515 | Atomaton Runner / run | `api graphql` | 106 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 96 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51458704515 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51458704515 | Atomaton Runner / run | `issue view` | 6 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |  |  |
| 51458704515 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51458704515 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51463600756#1** |  |  | 124 | 28 | 205 | 91 |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51463600756 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51463600756 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 4 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/compare/main...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51463600756 | Atomaton Runner / run | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 1 |  |  |  |
| 51463600756 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51464760801#1** |  |  | 122 | 0 | 143 | 24 |
| 51464760801 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 111 |  |  |  |
| 51464760801 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 7 |  |  |  |
| 51464760801 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51464760801 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 2 |  |  |  |
| **51465055828#1** |  |  | 22 | 2 |  |  |
| 51465055828 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51465055828 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51465055828 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51465055828 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51465055828 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51465055828 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51464678820#1** |  |  | 8 | 1 |  |  |
| 51464678820 | Atomaton Validate PR / validate | `api repos/:repo/commits/47a2d9fa5814b7e32888cc5e808b41dfe9d273de/check-runs` | 2 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51464678820 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51464935664#1** |  |  | 10 | 1 |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 1 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464935664 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51464811293#1** |  |  | 10 | 1 |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 2 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 1 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51464811293 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51465258086#1** |  |  | 14 | 1 |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51465258086 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51465193135#1** |  |  | 9 | 1 |  |  |
| 51465193135 | Atomaton Validate PR / validate | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 2 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51465193135 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51465342317#1** |  |  | 21 | 6 |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 2 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...4ffe94462048b8d0a5bdb4e92d703587ad2fbe09` | 1 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51465342317 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51465543180#1** |  |  | 39 | 7 |  |  |
| 51465543180 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 1 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51465543180 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51465648509#1** |  |  | 10 | 1 |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 2 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 1 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51465648509 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51466068897#1** |  |  | 12 | 0 |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51466068897 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51466225123#1** |  |  | 19 | 2 |  |  |
| 51466225123 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51466225123 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51466225123 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51466225123 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51466225123 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| **51466030869#1** |  |  | 20 | 2 |  |  |
| 51466030869 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 2 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51466030869 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
