# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,314 | 2.3% | 46 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,911 | 3.4% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,745 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,745 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,507 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 20 |

## Last 7 days

842 sessions.

**Ran to an end without a report:** 198 of 830 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**764,100,171 tokens** over 1,265 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,242 of 1,265 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,379 | 1,356,440 | 3,600,761 | 9,592,390 | 764,100,171 |
| messages per session | 53 | 146 | 279 | 345 | 59,138 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 286 | 34% |
| `reviewer` | 284 | 33.7% |
| `atomaton` | 203 | 24.1% |
| `architect` | 69 | 8.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,827 | 348 | 124 | 4.4% |
| `read` | 4,293 | 99 | 3 | 2.3% |
| `grep` | 2,772 | 225 | 7 | 8.1% |
| `check_merge_readiness` | 922 | 41 | 1 | 4.4% |
| `edit` | 715 | 17 | 0 | 2.4% |
| `get_issue_comments` | 608 | 15 | 1 | 2.5% |
| `commit_and_push` | 590 | 64 | 3 | 10.8% |
| `load_skill` | 559 | 14 | 1 | 2.5% |
| `create_pr` | 473 | 132 | 2 | 27.9% |
| `merge_base_into_branch` | 411 | 66 | 9 | 16.1% |
| `get_issue` | 397 | 4 | 0 | 1% |
| `list_workflow_runs` | 379 | 18 | 0 | 4.7% |
| `get_pr` | 350 | 8 | 1 | 2.3% |
| `get_pr_diff` | 334 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 253 | 9 | 3 | 3.6% |
| `request_close_issue` | 248 | 4 | 0 | 1.6% |
| `get_job_log` | 241 | 8 | 1 | 3.3% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 197 | 11 | 0 | 5.6% |
| `merge_pr` | 193 | 2 | 0 | 1% |
| `fetch` | 175 | 8 | 0 | 4.6% |
| `get_branch` | 172 | 5 | 1 | 2.9% |
| `update_pr` | 155 | 6 | 0 | 3.9% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 81 | 0 | 0 | 0% |
| `delegate_readonly_large` | 76 | 0 | 0 | 0% |
| `list` | 65 | 2 | 0 | 3.1% |
| `list_prs` | 60 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 25 | 4 | 0 | 16% |
| `list_issues` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,301 | 67.7% |
| `edit` | 1,297 | 16.6% |
| `open` | 623 | 8% |
| `search` | 403 | 5.1% |
| `verify` | 203 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 355 | 63.5% |
| `conventions` | 173 | 30.9% |
| `invariant-shape` | 22 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,991 sessions.

**Ran to an end without a report:** 526 of 1,940 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,019,131,094 tokens** over 2,413 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,388 of 2,413 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 2,848,823 | 9,293,897 | 35,882,108 | 3,019,131,094 |
| messages per session | 82 | 223 | 340 | 598 | 205,117 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 705 | 35.4% |
| `engineer` | 672 | 33.8% |
| `atomaton` | 520 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,453 | 998 | 556 | 2.7% |
| `read` | 21,915 | 248 | 20 | 1.1% |
| `grep` | 11,427 | 333 | 26 | 2.9% |
| `edit` | 5,838 | 141 | 1 | 2.4% |
| `load_skill` | 1,819 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,780 | 51 | 1 | 2.9% |
| `get_issue_comments` | 1,625 | 16 | 3 | 1% |
| `fetch` | 1,490 | 104 | 1 | 7% |
| `commit_and_push` | 1,373 | 121 | 4 | 8.8% |
| `get_pr` | 1,353 | 14 | 4 | 1% |
| `get_issue` | 1,240 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,225 | 50 | 0 | 4.1% |
| `create_pr` | 1,026 | 196 | 3 | 19.1% |
| `get_pr_diff` | 848 | 3 | 0 | 0.4% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 746 | 9 | 1 | 1.2% |
| `request_close_issue` | 635 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 6 | 0 | 1% |
| `search_issues` | 549 | 1 | 0 | 0.2% |
| `merge_pr` | 536 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 504 | 78 | 9 | 15.5% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 381 | 26 | 0 | 6.8% |
| `list_workflow_runs` | 379 | 18 | 0 | 4.7% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 179 | 0 | 4 | 0% |
| `create_root_issue` | 133 | 1 | 0 | 0.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 105 | 0 | 0 | 0% |
| `sync_branch` | 69 | 23 | 0 | 33.3% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,201 | 71.9% |
| `edit` | 4,290 | 11.8% |
| `search` | 2,947 | 8.1% |
| `open` | 1,797 | 4.9% |
| `verify` | 1,218 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 884 | 48.6% |
| `conventions` | 856 | 47.1% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,314 sessions.

**Ran to an end without a report:** 588 of 2,250 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,153,576,186 tokens** over 2,822 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,795 of 2,822 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 639,900 | 3,251,688 | 11,486,057 | 73,718,100 | 4,153,576,186 |
| messages per session | 88 | 236 | 398 | 731 | 258,678 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 840 | 36.3% |
| `engineer` | 779 | 33.7% |
| `atomaton` | 600 | 25.9% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,030 | 1,170 | 679 | 2.6% |
| `read` | 28,407 | 282 | 20 | 1% |
| `grep` | 16,408 | 445 | 46 | 2.7% |
| `edit` | 8,071 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,002 | 51 | 1 | 2.5% |
| `get_issue_comments` | 1,987 | 16 | 13 | 0.8% |
| `load_skill` | 1,920 | 24 | 3 | 1.3% |
| `get_pr` | 1,718 | 23 | 4 | 1.3% |
| `get_issue` | 1,607 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,581 | 131 | 4 | 8.3% |
| `get_check_runs` | 1,580 | 63 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,208 | 254 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 991 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 959 | 9 | 1 | 0.9% |
| `request_close_issue` | 747 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 607 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 509 | 78 | 9 | 15.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 381 | 26 | 0 | 6.8% |
| `list_workflow_runs` | 379 | 18 | 0 | 4.7% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_prs` | 247 | 0 | 4 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 168 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_issues` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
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
| `other` | 33,048 | 73.4% |
| `edit` | 4,963 | 11% |
| `search` | 3,484 | 7.7% |
| `open` | 2,070 | 4.6% |
| `verify` | 1,465 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 884 | 41.5% |
| `conventions` | 856 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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

2,443 sessions.

**Ran to an end without a report:** 588 of 2,250 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,153,576,186 tokens** over 2,822 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,795 of 2,822 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 639,900 | 3,251,688 | 11,486,057 | 73,718,100 | 4,153,576,186 |
| messages per session | 83 | 233 | 397 | 731 | 259,245 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 872 | 35.7% |
| `reviewer` | 851 | 34.8% |
| `atomaton` | 624 | 25.5% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,030 | 1,170 | 679 | 2.6% |
| `read` | 28,407 | 282 | 20 | 1% |
| `grep` | 16,408 | 445 | 46 | 2.7% |
| `edit` | 8,071 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,002 | 51 | 1 | 2.5% |
| `get_issue_comments` | 1,987 | 16 | 13 | 0.8% |
| `load_skill` | 1,920 | 24 | 3 | 1.3% |
| `get_pr` | 1,718 | 23 | 4 | 1.3% |
| `get_issue` | 1,607 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,581 | 131 | 4 | 8.3% |
| `get_check_runs` | 1,580 | 63 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,208 | 254 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 991 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 959 | 9 | 1 | 0.9% |
| `request_close_issue` | 747 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 607 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 509 | 78 | 9 | 15.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 381 | 26 | 0 | 6.8% |
| `list_workflow_runs` | 379 | 18 | 0 | 4.7% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_prs` | 247 | 0 | 4 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 168 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_issues` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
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
| `other` | 33,048 | 73.4% |
| `edit` | 4,963 | 11% |
| `search` | 3,484 | 7.7% |
| `open` | 2,070 | 4.6% |
| `verify` | 1,465 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 884 | 41.5% |
| `conventions` | 856 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 2441 |
| Atomaton Check | `run list` | 898 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 594 |
| Atomaton Check | `api graphql` | 213 |
| Atomaton Check | `api repos/:repo/issues/:n` | 148 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 131 |
| Atomaton Check | `issue list` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 49 |
| Atomaton Check | `pr list` | 48 |
| Atomaton Check | `api repos/:repo/collaborators` | 42 |
| Atomaton Check | `issue create` | 42 |
| Atomaton Check | `workflow run` | 18 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 12 |
| Atomaton Check | `pr view` | 12 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 6 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `issue close` | 6 |
| Atomaton Check | `issue comment` | 6 |
| Atomaton Check | `api rate_limit` | 5 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Check | `release download` | 5 |
| Atomaton Check | `api user` | 4 |
| Atomaton Check | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/364d0cf70234e9b73d9cb00fb9737a7c59974b89/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1523 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 385 |
| Atomaton Runner | `api graphql` | 217 |
| Atomaton Runner | `run list` | 197 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 168 |
| Atomaton Runner | `pr view` | 103 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 45 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 33 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 29 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 26 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `pr list` | 18 |
| Atomaton Runner | `api repos/:repo/collaborators` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 13 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 11 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...7b603a762ad2db8f3b97cb613f41ea034706752b` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...88d5c8fbb85bb07918e446dcf5e2471767ec7c6d` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...c69a93f352336580a92bd89f0d4301e6b871d5be` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/364d0cf70234e9b73d9cb00fb9737a7c59974b89/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...364d0cf70234e9b73d9cb00fb9737a7c59974b89` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...45fbd934a0897c836fedf7065ac734fbd4420aeb` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/release.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Patrol** | (all) | 1078 |
| Atomaton Patrol | `api graphql` | 415 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 340 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 116 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 63 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 52 |
| Atomaton Patrol | `pr view` | 17 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 515 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 65 |
| Atomaton Validate PR | `run list` | 56 |
| Atomaton Validate PR | `pr view` | 55 |
| Atomaton Validate PR | `api graphql` | 50 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 44 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `workflow run` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 8 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 6 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/8fa810007457364548318c6944e6ad794ac015d2...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/364d0cf70234e9b73d9cb00fb9737a7c59974b89/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton PR Closed** | (all) | 53 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 26 |
| Atomaton Manual Comment | `run list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/88a56e82372c1258140d3bad89b2d35421df0b77...14a4cc33f59da0e68eb178f4469b60c374de4a4b` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d939002535c9c19e63633f149b2cd4742235dc7a...88a56e82372c1258140d3bad89b2d35421df0b77` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...14a4cc33f59da0e68eb178f4469b60c374de4a4b` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 5656 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 62 | 5618 | 665 | Atomaton Validate PR: 479, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 12, Atomaton Runner: 1523, Atomaton New Release: 2, Atomaton Check: 2439, Atomaton Deploy Entry: 2, Atomaton Patrol: 1078, Atomaton PR Entry: 4 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51490800927#1** |  |  | 150 | 29 | 83 | 49 |
| 51490800927 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51490800927 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51490800927 | Atomaton Runner / run | `pr view` | 16 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 7 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 7 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 5 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51490800927 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51490800927 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51490800927 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51491713976#1** |  |  | 12 | 1 |  |  |
| 51491713976 | Atomaton Validate PR / machinery | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 2 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51491713976 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51492047915#1** |  |  | 8 | 1 |  |  |
| 51492047915 | Atomaton Validate PR / validate | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 2 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51492047915 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51492089300#1** |  |  | 8 | 1 |  |  |
| 51492089300 | Atomaton Validate PR / validate | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51492089300 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51491197966#1** |  |  | 112 | 28 | 87 | 49 |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51491197966 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51491197966 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 3 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/compare/main...45fbd934a0897c836fedf7065ac734fbd4420aeb` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51491197966 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51489525903#1** |  |  | 198 | 32 | 195 | 161 |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 53 |  |  |  |
| 51489525903 | Atomaton Runner / run | `run list` | 31 |  |  |  |
| 51489525903 | Atomaton Runner / run | `pr view` | 18 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 9 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 6 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 4 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/compare/main...c69a93f352336580a92bd89f0d4301e6b871d5be` | 3 |  |  |  |
| 51489525903 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51489525903 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/commits/364d0cf70234e9b73d9cb00fb9737a7c59974b89/check-runs` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/compare/main...364d0cf70234e9b73d9cb00fb9737a7c59974b89` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51489525903 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51489525903 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51492246112#1** |  |  | 7 | 1 |  |  |
| 51492246112 | Atomaton Validate PR / validate | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 2 |  |  |  |
| 51492246112 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51492246112 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51492246112 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51492246112 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51492246112 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51492425254#1** |  |  | 0 | 0 |  |  |
| **51492315631#1** |  |  | 7 | 1 |  |  |
| 51492315631 | Atomaton Validate PR / validate | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |  |  |  |
| 51492315631 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51492315631 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51492315631 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51492315631 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51492315631 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51492458775#1** |  |  | 0 | 0 |  |  |
| **51492401669#1** |  |  | 46 | 7 |  |  |
| 51492401669 | Atomaton Validate PR / machinery | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 2 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51492401669 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51492655322#1** |  |  | 15 | 2 |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 2 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51492655322 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51492797463#1** |  |  | 154 | 0 | 96 | 43 |
| 51492797463 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 65 |  |  |  |
| 51492797463 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51492797463 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51492797463 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51492797463 | Atomaton Patrol / dashboard | `api graphql` | 80 |  |  |  |
| 51492797463 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51493116220#1** |  |  | 22 | 2 |  |  |
| 51493116220 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51493116220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51493116220 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51493116220 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51493116220 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51493116220 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51493001446#1** |  |  | 7 | 1 |  |  |
| 51493001446 | Atomaton Validate PR / validate | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |  |  |  |
| 51493001446 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51493001446 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51493001446 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51493001446 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51493001446 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51494081961#1** |  |  | 36 | 7 |  |  |
| 51494081961 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 2 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51494081961 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51494163017#1** |  |  | 36 | 7 |  |  |
| 51494163017 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51494163017 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51494470898#1** |  |  | 9 | 1 |  |  |
| 51494470898 | Atomaton Validate PR / validate | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51494470898 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51495409605#1** |  |  | 9 | 1 |  |  |
| 51495409605 | Atomaton Validate PR / validate | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 2 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51495409605 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51495580888#1** |  |  | 11 | 1 |  |  |
| 51495580888 | Atomaton Validate PR / validate | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51495580888 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
