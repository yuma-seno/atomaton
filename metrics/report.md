# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,649 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,085 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,890 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,890 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,693 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

720 sessions.

**Ran to an end without a report:** 163 of 717 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**481,796,258 tokens** over 931 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 909 of 931 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 273,678 | 1,139,278 | 3,909,043 | 9,592,390 | 481,796,258 |
| messages per session | 43 | 118 | 242 | 345 | 40,305 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 240 | 33.3% |
| `engineer` | 237 | 32.9% |
| `atomaton` | 180 | 25% |
| `architect` | 62 | 8.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,839 | 253 | 111 | 4.3% |
| `read` | 2,651 | 92 | 6 | 3.5% |
| `grep` | 1,760 | 161 | 7 | 9.1% |
| `edit` | 725 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 465 | 11 | 2 | 2.4% |
| `create_pr` | 431 | 130 | 3 | 30.2% |
| `commit_and_push` | 413 | 28 | 2 | 6.8% |
| `load_skill` | 271 | 7 | 3 | 2.6% |
| `request_close_issue` | 230 | 2 | 0 | 0.9% |
| `get_issue` | 209 | 2 | 0 | 1% |
| `get_issue_comments` | 209 | 7 | 2 | 3.3% |
| `get_pr` | 194 | 7 | 2 | 3.6% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `write` | 159 | 3 | 0 | 1.9% |
| `merge_base_into_branch` | 157 | 44 | 10 | 28% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `search_code` | 145 | 0 | 0 | 0% |
| `delegate` | 143 | 1 | 0 | 0.7% |
| `get_pr_diff` | 139 | 4 | 0 | 2.9% |
| `fetch` | 136 | 4 | 0 | 2.9% |
| `get_workflow_run` | 132 | 1 | 3 | 0.8% |
| `search_issues` | 132 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 125 | 2 | 0 | 1.6% |
| `get_branch` | 121 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `get_check_runs` | 108 | 3 | 0 | 2.8% |
| `glob` | 84 | 3 | 0 | 3.6% |
| `update_pr` | 72 | 3 | 0 | 4.2% |
| `delegate_large` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 60 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `reload_environment` | 20 | 1 | 0 | 5% |
| `get_pr_reviews` | 14 | 1 | 0 | 7.1% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,075 | 69.8% |
| `edit` | 909 | 15.6% |
| `open` | 389 | 6.7% |
| `search` | 327 | 5.6% |
| `verify` | 139 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 137 | 50.6% |
| `conventions` | 117 | 43.2% |
| `invariant-shape` | 9 | 3.3% |
| `reference-repos` | 3 | 1.1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,800 sessions.

**Ran to an end without a report:** 485 of 1,758 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,693,765,381 tokens** over 1,988 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,965 of 1,988 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,181,471 | 10,378,153 | 35,882,108 | 2,693,765,381 |
| messages per session | 77 | 224 | 342 | 598 | 182,664 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 637 | 35.4% |
| `engineer` | 604 | 33.6% |
| `atomaton` | 478 | 26.6% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,878 | 861 | 520 | 2.5% |
| `read` | 20,169 | 229 | 20 | 1.1% |
| `grep` | 10,377 | 260 | 26 | 2.5% |
| `edit` | 5,800 | 141 | 1 | 2.4% |
| `load_skill` | 1,513 | 7 | 3 | 0.5% |
| `fetch` | 1,415 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,285 | 21 | 2 | 1.6% |
| `get_issue_comments` | 1,201 | 8 | 3 | 0.7% |
| `get_pr` | 1,175 | 12 | 4 | 1% |
| `commit_and_push` | 1,155 | 81 | 2 | 7% |
| `get_check_runs` | 1,114 | 40 | 0 | 3.6% |
| `get_issue` | 1,040 | 3 | 2 | 0.3% |
| `create_pr` | 943 | 185 | 3 | 19.6% |
| `write` | 767 | 13 | 0 | 1.7% |
| `get_branch` | 667 | 7 | 0 | 1% |
| `get_pr_diff` | 637 | 5 | 0 | 0.8% |
| `list` | 613 | 6 | 0 | 1% |
| `glob` | 592 | 3 | 1 | 0.5% |
| `request_close_issue` | 591 | 6 | 0 | 1% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_code` | 401 | 0 | 2 | 0% |
| `search_issues` | 396 | 1 | 0 | 0.3% |
| `create_sub_issue` | 309 | 12 | 2 | 3.9% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 239 | 49 | 10 | 20.5% |
| `delegate` | 198 | 3 | 0 | 1.5% |
| `launch_sub_agent` | 195 | 16 | 1 | 8.2% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_workflow_run` | 132 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 125 | 2 | 0 | 1.6% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate_large` | 89 | 3 | 0 | 3.4% |
| `create_root_issue` | 78 | 1 | 0 | 1.3% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `sync_branch` | 59 | 22 | 0 | 37.3% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,645 | 72.7% |
| `edit` | 3,813 | 11.3% |
| `search` | 2,792 | 8.2% |
| `open` | 1,490 | 4.4% |
| `verify` | 1,138 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 783 | 51.8% |
| `japanese` | 659 | 43.6% |
| `invariant-shape` | 24 | 1.6% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 10 | 0.7% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,111 sessions.

**Ran to an end without a report:** 541 of 2,056 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,822,608,258 tokens** over 2,387 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,362 of 2,387 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,663,305 | 12,553,063 | 73,718,100 | 3,822,608,258 |
| messages per session | 85 | 238 | 401 | 731 | 235,233 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 766 | 36.3% |
| `engineer` | 705 | 33.4% |
| `atomaton` | 558 | 26.4% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,288 | 1,032 | 642 | 2.4% |
| `read` | 26,529 | 263 | 20 | 1% |
| `grep` | 15,286 | 372 | 46 | 2.4% |
| `edit` | 7,995 | 176 | 1 | 2.2% |
| `fetch` | 2,469 | 198 | 1 | 8% |
| `load_skill` | 1,604 | 16 | 3 | 1% |
| `get_issue_comments` | 1,559 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,531 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,498 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,405 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,117 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 916 | 4 | 2 | 0.4% |
| `get_branch` | 877 | 7 | 0 | 0.8% |
| `get_pr_diff` | 777 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 528 | 1 | 3 | 0.2% |
| `search_code` | 453 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 243 | 49 | 10 | 20.2% |
| `delegate` | 227 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_workflow_run` | 132 | 1 | 3 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 125 | 2 | 0 | 1.6% |
| `create_root_issue` | 112 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,353 | 74.1% |
| `edit` | 4,469 | 10.6% |
| `search` | 3,325 | 7.9% |
| `open` | 1,758 | 4.2% |
| `verify` | 1,383 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 783 | 43.2% |
| `japanese` | 659 | 36.3% |
| `project/conventions` | 241 | 13.3% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

2,233 sessions.

**Ran to an end without a report:** 541 of 2,056 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,822,608,258 tokens** over 2,387 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,362 of 2,387 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,663,305 | 12,553,063 | 73,718,100 | 3,822,608,258 |
| messages per session | 79 | 234 | 400 | 731 | 235,742 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 793 | 35.5% |
| `reviewer` | 775 | 34.7% |
| `atomaton` | 582 | 26.1% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,288 | 1,032 | 642 | 2.4% |
| `read` | 26,529 | 263 | 20 | 1% |
| `grep` | 15,286 | 372 | 46 | 2.4% |
| `edit` | 7,995 | 176 | 1 | 2.2% |
| `fetch` | 2,469 | 198 | 1 | 8% |
| `load_skill` | 1,604 | 16 | 3 | 1% |
| `get_issue_comments` | 1,559 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,531 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,498 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,405 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,117 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 916 | 4 | 2 | 0.4% |
| `get_branch` | 877 | 7 | 0 | 0.8% |
| `get_pr_diff` | 777 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 528 | 1 | 3 | 0.2% |
| `search_code` | 453 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 243 | 49 | 10 | 20.2% |
| `delegate` | 227 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_workflow_run` | 132 | 1 | 3 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 125 | 2 | 0 | 1.6% |
| `create_root_issue` | 112 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,353 | 74.1% |
| `edit` | 4,469 | 10.6% |
| `search` | 3,325 | 7.9% |
| `open` | 1,758 | 4.2% |
| `verify` | 1,383 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 783 | 43.2% |
| `japanese` | 659 | 36.3% |
| `project/conventions` | 241 | 13.3% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 3 | 2 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 3368 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 2539 |
| Atomaton Runner | `api graphql` | 443 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 78 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Runner | `run list` | 59 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 30 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `api repos/:repo/commits/c490adad0351745ba574a9035902ca77347ca1f5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 5 |
| Atomaton Runner | `pr list` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/34f8c9c0e2ed3b85ac9e42fc2452261169b5916f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...34f8c9c0e2ed3b85ac9e42fc2452261169b5916f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c490adad0351745ba574a9035902ca77347ca1f5` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/940f8b2c7c3595375226196f93c3c7bb92935cc7/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2114` | 1 |
| **Atomaton Check** | (all) | 1356 |
| Atomaton Check | `run list` | 488 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 356 |
| Atomaton Check | `api graphql` | 108 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 72 |
| Atomaton Check | `api repos/:repo/issues/:n` | 72 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 32 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `workflow run` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api repos/:repo/releases/latest` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| **Atomaton Validate PR** | (all) | 465 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 210 |
| Atomaton Validate PR | `release download` | 179 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 17 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 11 |
| Atomaton Validate PR | `pr view` | 11 |
| Atomaton Validate PR | `api graphql` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3622bdd4ef55f420b8a700aaeb8054b490ab78b1/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/06d5304e4779c81265cb5c0650ad11d02a343b71/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/34f8c9c0e2ed3b85ac9e42fc2452261169b5916f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/3622bdd4ef55f420b8a700aaeb8054b490ab78b1/status` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/8248e8f57aa0205e055bafb0da32388ade623e4c...3622bdd4ef55f420b8a700aaeb8054b490ab78b1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...3622bdd4ef55f420b8a700aaeb8054b490ab78b1` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/releases` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 74 |
| Atomaton Sub-Issue Closed | `api graphql` | 51 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2117` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2118` | 1 |
| **Atomaton Run Watch** | (all) | 59 |
| Atomaton Run Watch | `run list` | 17 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 12 |
| Atomaton Run Watch | `api graphql` | 10 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Run Watch | `api rate_limit` | 6 |
| Atomaton Run Watch | `api repos/:repo/commits/06d5304e4779c81265cb5c0650ad11d02a343b71/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Manual Comment** | (all) | 56 |
| Atomaton Manual Comment | `run list` | 24 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| **Atomaton Patrol** | (all) | 11 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/3622bdd4ef55f420b8a700aaeb8054b490ab78b1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/8248e8f57aa0205e055bafb0da32388ade623e4c...1f448eb4c4513a62fd3106ac8ab664f7503e7171` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |

Total: 5407 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 18:00 | 70 | 10996 | Atomaton Check: 1693, Atomaton Sub-Issue Closed: 195, Atomaton Manual Comment: 699, Atomaton Run Watch: 264, Atomaton PR Closed: 5, Atomaton Runner: 6963, Atomaton Validate PR: 507, Atomaton Entry: 657, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 19:00 | 43 | 10596 | Atomaton Deploy: 3, Atomaton Check: 2715, Atomaton Runner: 6015, Atomaton Validate PR: 1081, Atomaton Manual Comment: 728, Atomaton Run Watch: 38, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2 |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 6 | 153 | Atomaton Sub-Issue Closed: 54, Atomaton Validate PR: 65, Atomaton Run Watch: 16, Atomaton Manual Comment: 18 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51123901043#1** |  |  | 1 |  |
| 51123901043 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51111311144#1** |  |  | 1 |  |
| 51111311144 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51120281597#1** |  |  | 62 | 0 |
| 51120281597 | Atomaton Runner / run | `api graphql` | 44 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 6 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51120281597 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51120281597 | Atomaton Runner / run | `pr view` | 2 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51120281597 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 1 |  |
| **51120144813#1** |  |  | 62 | 0 |
| 51120144813 | Atomaton Runner / run | `api graphql` | 44 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 6 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51120144813 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51120144813 | Atomaton Runner / run | `pr view` | 2 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51120144813 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 1 |  |
| **51120643483#1** |  |  | 2 |  |
| 51120643483 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51120643483 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51121725773#1** |  |  | 1 |  |
| 51121725773 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51114528785#1** |  |  | 584 | -798 |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 407 |  |
| 51114528785 | Atomaton Manual Comment / run | `api graphql` | 112 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |
| 51114528785 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51114528785 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51114528785 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |  |
| 51114528785 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51114528785 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51118675733#1** |  |  | 2 |  |
| 51118675733 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51118675733 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51114532642#1** |  |  | 583 | -950 |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 411 |  |
| 51114532642 | Atomaton Manual Comment / run | `api graphql` | 101 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 17 |  |
| 51114532642 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n/jobs` | 5 |  |
| 51114532642 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51114532642 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |  |
| 51114532642 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51114532642 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51114532642 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| **51112252234#1** |  |  | 0 |  |
| **51115098068#1** |  |  | 32 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 5 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51115098068 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51115098068 | Atomaton Manual Comment / parse | `issue comment` | 2 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api graphql` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `label create` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `pr list` | 1 |  |
| 51115098068 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| **51110902725#1** |  |  | 221 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 203 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51110902725 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51110902725 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51110902725 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/commits/9ef5c88c9964329b08c1320267e073ec3888482b/check-runs` | 1 |  |
| 51110902725 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51110902725 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51111265471#1** |  |  | 0 |  |
| **51122032090#1** |  |  | 4 | 0 |
| 51122032090 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51122032090 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51122032090 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51118142525#1** |  |  | 26 | 89 |
| 51118142525 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51118142525 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51118142525 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 1 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51118142525 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51118142525 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51118142525 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51115564358#1** |  |  | 575 | 2617 |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 439 |  |
| 51115564358 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51115564358 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51115564358 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51115564358 | Atomaton Runner / run | `label create` | 1 |  |
| 51115564358 | Atomaton Runner / run | `pr list` | 1 |  |
| **51121115461#1** |  |  | 4 | 9 |
| 51121115461 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51121115461 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51121115461 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51118370409#1** |  |  | 63 | 5 |
| 51118370409 | Atomaton Run Watch / watch | `api graphql` | 24 |  |
| 51118370409 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51118370409 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51118370409 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 7 |  |
| 51118370409 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51118370409 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51118370409 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51118370409 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51118370409 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51110817944#1** |  |  | 223 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 203 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51110817944 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51110817944 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51110817944 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/commits/757e6759f94336b741210d5c38b493368f2843d1/check-runs` | 1 |  |
| 51110817944 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51110817944 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51110817944 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51122640632#1** |  |  | 4 | 0 |
| 51122640632 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51122640632 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51122640632 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
