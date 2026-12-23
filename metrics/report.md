# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,910 | 1.1% | 42 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,486 | 3% | 94 | 5,108 | 9 | 10.1 |
| Last year | 5,316 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,316 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,111 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

783 sessions.

**Ran to an end without a report:** 174 of 779 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**621,977,915 tokens** over 1,089 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,066 of 1,089 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 328,207 | 1,291,066 | 3,600,761 | 9,592,390 | 621,977,915 |
| messages per session | 48 | 132 | 258 | 345 | 49,580 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 260 | 33.2% |
| `reviewer` | 255 | 32.6% |
| `atomaton` | 198 | 25.3% |
| `architect` | 70 | 8.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,649 | 294 | 106 | 4.4% |
| `read` | 3,499 | 100 | 2 | 2.9% |
| `grep` | 2,370 | 201 | 7 | 8.5% |
| `edit` | 707 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 684 | 33 | 1 | 4.8% |
| `commit_and_push` | 511 | 62 | 1 | 12.1% |
| `create_pr` | 445 | 135 | 2 | 30.3% |
| `load_skill` | 442 | 14 | 2 | 3.2% |
| `get_issue_comments` | 422 | 14 | 2 | 3.3% |
| `get_issue` | 308 | 3 | 0 | 1% |
| `list_workflow_runs` | 296 | 13 | 0 | 4.4% |
| `merge_base_into_branch` | 295 | 75 | 9 | 25.4% |
| `get_pr` | 258 | 8 | 2 | 3.1% |
| `search_issues` | 245 | 0 | 0 | 0% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `delegate` | 228 | 1 | 0 | 0.4% |
| `get_pr_diff` | 224 | 2 | 0 | 0.9% |
| `get_workflow_run` | 220 | 6 | 3 | 2.7% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 151 | 8 | 0 | 5.3% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `get_check_runs` | 145 | 11 | 0 | 7.6% |
| `get_branch` | 137 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `update_pr` | 114 | 6 | 0 | 5.3% |
| `glob` | 113 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 100 | 16 | 1 | 16% |
| `create_root_issue` | 73 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 71 | 0 | 0 | 0% |
| `list` | 64 | 3 | 0 | 4.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,593 | 69.1% |
| `edit` | 1,032 | 15.5% |
| `open` | 507 | 7.6% |
| `search` | 361 | 5.4% |
| `verify` | 156 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 268 | 60.6% |
| `conventions` | 150 | 33.9% |
| `invariant-shape` | 18 | 4.1% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,921 sessions.

**Ran to an end without a report:** 500 of 1,878 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,871,489,697 tokens** over 2,225 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,201 of 2,225 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 3,035,123 | 9,427,728 | 35,882,108 | 2,871,489,697 |
| messages per session | 79 | 222 | 340 | 598 | 195,168 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 672 | 35% |
| `engineer` | 645 | 33.6% |
| `atomaton` | 510 | 26.5% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,242 | 941 | 534 | 2.7% |
| `read` | 21,099 | 245 | 19 | 1.2% |
| `grep` | 11,020 | 307 | 26 | 2.8% |
| `edit` | 5,826 | 141 | 1 | 2.4% |
| `load_skill` | 1,701 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,537 | 43 | 1 | 2.8% |
| `fetch` | 1,469 | 104 | 1 | 7.1% |
| `get_issue_comments` | 1,439 | 15 | 4 | 1% |
| `commit_and_push` | 1,287 | 119 | 2 | 9.2% |
| `get_pr` | 1,259 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,172 | 50 | 0 | 4.3% |
| `get_issue` | 1,153 | 4 | 2 | 0.3% |
| `create_pr` | 990 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 737 | 3 | 0 | 0.4% |
| `get_branch` | 708 | 11 | 0 | 1.6% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 603 | 8 | 0 | 1.3% |
| `merge_pr` | 525 | 4 | 0 | 0.8% |
| `search_issues` | 513 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `merge_base_into_branch` | 388 | 87 | 9 | 22.4% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 296 | 13 | 0 | 4.4% |
| `delegate` | 291 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `get_workflow_run` | 220 | 6 | 3 | 2.7% |
| `launch_sub_agent` | 201 | 18 | 1 | 9% |
| `list_prs` | 158 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly_large` | 99 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 45 | 2 | 0 | 4.4% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,480 | 72.3% |
| `edit` | 4,012 | 11.4% |
| `search` | 2,904 | 8.2% |
| `open` | 1,678 | 4.8% |
| `verify` | 1,168 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 832 | 48.9% |
| `japanese` | 796 | 46.8% |
| `invariant-shape` | 34 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `project/conventions` | 1 | 0.1% |

## Last year

2,242 sessions.

**Ran to an end without a report:** 561 of 2,186 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,005,732,162 tokens** over 2,633 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,607 of 2,633 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,005,732,162 |
| messages per session | 85 | 236 | 400 | 731 | 248,543 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 806 | 36% |
| `engineer` | 751 | 33.5% |
| `atomaton` | 590 | 26.3% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,772 | 1,113 | 657 | 2.5% |
| `read` | 27,570 | 279 | 19 | 1% |
| `grep` | 15,990 | 419 | 46 | 2.6% |
| `edit` | 8,056 | 179 | 1 | 2.2% |
| `fetch` | 2,525 | 202 | 1 | 8% |
| `load_skill` | 1,801 | 24 | 3 | 1.3% |
| `get_issue_comments` | 1,800 | 15 | 14 | 0.8% |
| `check_merge_readiness` | 1,758 | 43 | 1 | 2.4% |
| `get_pr` | 1,623 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,518 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,494 | 129 | 2 | 8.6% |
| `create_pr` | 1,171 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 921 | 11 | 0 | 1.2% |
| `get_pr_diff` | 880 | 6 | 0 | 0.7% |
| `request_close_issue` | 714 | 9 | 0 | 1.3% |
| `search_issues` | 647 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 393 | 87 | 9 | 22.1% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 320 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 296 | 13 | 0 | 4.4% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 220 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 106 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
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
| `other` | 32,282 | 73.8% |
| `edit` | 4,683 | 10.7% |
| `search` | 3,441 | 7.9% |
| `open` | 1,951 | 4.5% |
| `verify` | 1,415 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 832 | 41.4% |
| `japanese` | 796 | 39.6% |
| `project/conventions` | 241 | 12% |
| `invariant-shape` | 34 | 1.7% |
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
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,365 sessions.

**Ran to an end without a report:** 561 of 2,186 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,005,732,162 tokens** over 2,633 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,607 of 2,633 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,005,732,162 |
| messages per session | 80 | 233 | 398 | 731 | 249,055 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 840 | 35.5% |
| `reviewer` | 815 | 34.5% |
| `atomaton` | 614 | 26% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,772 | 1,113 | 657 | 2.5% |
| `read` | 27,570 | 279 | 19 | 1% |
| `grep` | 15,990 | 419 | 46 | 2.6% |
| `edit` | 8,056 | 179 | 1 | 2.2% |
| `fetch` | 2,525 | 202 | 1 | 8% |
| `load_skill` | 1,801 | 24 | 3 | 1.3% |
| `get_issue_comments` | 1,800 | 15 | 14 | 0.8% |
| `check_merge_readiness` | 1,758 | 43 | 1 | 2.4% |
| `get_pr` | 1,623 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,518 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,494 | 129 | 2 | 8.6% |
| `create_pr` | 1,171 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 921 | 11 | 0 | 1.2% |
| `get_pr_diff` | 880 | 6 | 0 | 0.7% |
| `request_close_issue` | 714 | 9 | 0 | 1.3% |
| `search_issues` | 647 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 393 | 87 | 9 | 22.1% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 320 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 296 | 13 | 0 | 4.4% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 220 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 106 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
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
| `other` | 32,282 | 73.8% |
| `edit` | 4,683 | 10.7% |
| `search` | 3,441 | 7.9% |
| `open` | 1,951 | 4.5% |
| `verify` | 1,415 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 832 | 41.4% |
| `japanese` | 796 | 39.6% |
| `project/conventions` | 241 | 12% |
| `invariant-shape` | 34 | 1.7% |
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
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 2 | 2 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 4720 |
| Atomaton Check | `run list` | 1806 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1186 |
| Atomaton Check | `api graphql` | 395 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 267 |
| Atomaton Check | `api repos/:repo/issues/:n` | 234 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 104 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `workflow run` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `issue comment` | 13 |
| **Atomaton Runner** | (all) | 2704 |
| Atomaton Runner | `api graphql` | 551 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 504 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 462 |
| Atomaton Runner | `run list` | 290 |
| Atomaton Runner | `pr view` | 160 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 86 |
| Atomaton Runner | `api rate_limit` | 58 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 52 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 49 |
| Atomaton Runner | `label create` | 49 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 34 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 32 |
| Atomaton Runner | `pr list` | 31 |
| Atomaton Runner | `api repos/:repo/collaborators` | 27 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 26 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 16 |
| Atomaton Runner | `workflow run` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Runner | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1886` | 11 |
| Atomaton Runner | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 9 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 7 |
| Atomaton Runner | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...2a640fc12e3ab8fc5f28a6e2948518e07ad63c41` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3fd469b00b07e876800e0ed2342c74c699079500` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...dec652f471f0bc29e0f15f7dc44194202e9a16f2` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 4 |
| Atomaton Runner | `api repos/:repo/merges` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...0a05e683763d4c1b84f26496b59732287fa89043` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...b7afc21b1e08afb0ccf56122b284d72bdec0e752` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...b8d003922471da315319900b09cb5de5d1ad50df` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2b60833f3dbf00c51df68b4570c6e41745ca131a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2208` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2209` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| **Atomaton Validate PR** | (all) | 1054 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 775 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 70 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 50 |
| Atomaton Validate PR | `pr view` | 37 |
| Atomaton Validate PR | `api graphql` | 22 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b05a360bcc7ccc39e15b41ea0b087bf0171fdb26/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cced66f278f6370fcdc38d798d13347c050e000d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/129b0ca2fea6d7db2fdec86dd48924e63147d23e...76730c9fc564a56ffaf7383a7d09c242f4a683be` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Manual Comment** | (all) | 539 |
| Atomaton Manual Comment | `api graphql` | 105 |
| Atomaton Manual Comment | `run list` | 105 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 83 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 68 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 64 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 18 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `workflow run` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Manual Comment | `pr view` | 9 |
| Atomaton Manual Comment | `api rate_limit` | 8 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2078` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `api repos/:repo/merges` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| **Atomaton Run Watch** | (all) | 370 |
| Atomaton Run Watch | `run list` | 110 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 66 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 50 |
| Atomaton Run Watch | `api graphql` | 46 |
| Atomaton Run Watch | `api rate_limit` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Run Watch | `label create` | 12 |
| Atomaton Run Watch | `pr view` | 8 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 271 |
| Atomaton Entry | `api graphql` | 76 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 53 |
| Atomaton Entry | `run list` | 36 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Entry | `api rate_limit` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Entry | `label create` | 6 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `workflow run` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| **Atomaton Patrol** | (all) | 165 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 147 |
| Atomaton Patrol | `api rate_limit` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Sub-Issue Closed** | (all) | 121 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 86 |
| Atomaton Sub-Issue Closed | `api graphql` | 13 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b05a360bcc7ccc39e15b41ea0b087bf0171fdb26/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton PR Entry** | (all) | 9 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/c71b025efb278d5c6aad6893ebe00e3df580ee7c...8fa810007457364548318c6944e6ad794ac015d2` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 9967 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 32 | 2245 | Atomaton Validate PR: 452, Atomaton Manual Comment: 104, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 119, Atomaton Runner: 358, Atomaton Check: 1100, Atomaton Patrol: 88 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51377172338#1** |  |  | 16 | 5 |
| 51377172338 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377172338 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51376193143#1** |  |  | 109 | 104 |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51376193143 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51376193143 | Atomaton Runner / run | `run list` | 12 |  |
| 51376193143 | Atomaton Runner / run | `pr view` | 11 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 5 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51376193143 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/compare/main...b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51376193143 | Atomaton Runner / run | `label create` | 2 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51376193143 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51376193143 | Atomaton Runner / run | `pr list` | 1 |  |
| 51376193143 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51377317995#1** |  |  | 0 |  |
| **51377199349#1** |  |  | 25 | 3 |
| 51377199349 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51377199349 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51377199349 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51377555658#1** |  |  | 0 |  |
| **51377603799#1** |  |  | 0 |  |
| **51377611808#1** |  |  | 16 |  |
| 51377611808 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51377712396#1** |  |  | 18 |  |
| 51377712396 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51377824000#1** |  |  | 25 | 5 |
| 51377824000 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51377824000 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51377824000 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51377824000 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |  |
| 51377824000 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51377824000 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51377756838#1** |  |  | 0 |  |
| **51376186614#1** |  |  | 119 | 170 |
| 51376186614 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51376186614 | Atomaton Runner / run | `pr view` | 12 |  |
| 51376186614 | Atomaton Runner / run | `run list` | 12 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 6 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1886` | 6 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51376186614 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1886...b7afc21b1e08afb0ccf56122b284d72bdec0e752` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51376186614 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51376186614 | Atomaton Runner / run | `label create` | 1 |  |
| 51376186614 | Atomaton Runner / run | `pr list` | 1 |  |
| **51377861517#1** |  |  | 25 | -1514 |
| 51377861517 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51377861517 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51377861517 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51377861517 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51377861517 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51377861517 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51376168280#1** |  |  | 130 | -1327 |
| 51376168280 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51376168280 | Atomaton Runner / run | `run list` | 12 |  |
| 51376168280 | Atomaton Runner / run | `pr view` | 11 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 5 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1886` | 5 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51376168280 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1886...0a05e683763d4c1b84f26496b59732287fa89043` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51376168280 | Atomaton Runner / run | `label create` | 2 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51376168280 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51376168280 | Atomaton Runner / run | `pr list` | 1 |  |
| 51376168280 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51377793083#1** |  |  | 2 |  |
| 51377793083 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |  |
| 51377793083 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51377931438#1** |  |  | 11 |  |
| 51377931438 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51377931438 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377931438 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51377931438 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377931438 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51377957136#1** |  |  | 0 |  |
| **51377920560#1** |  |  | 88 | 95 |
| 51377920560 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 81 |  |
| 51377920560 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51377920560 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51377920560 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51378273094#1** |  |  | 22 |  |
| 51378273094 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51378273094 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |
| 51378273094 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51378273094 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51378273094 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51378273094 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51378273094 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51378701195#1** |  |  | 16 |  |
| 51378701195 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51378701195 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51378701195 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51378701195 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51379071195#1** |  |  | 28 | 10 |
| 51379071195 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51379071195 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51379071195 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51379071195 | Atomaton Run Watch / watch | `pr view` | 1 |  |
