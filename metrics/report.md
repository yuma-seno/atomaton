# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,712 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,149 | 3.2% | 91 | 5,108 | 9 | 10.0 |
| Last year | 4,960 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,960 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,762 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

747 sessions.

**Ran to an end without a report:** 166 of 744 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**508,673,241 tokens** over 967 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 945 of 967 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 286,369 | 1,164,241 | 3,909,043 | 9,592,390 | 508,673,241 |
| messages per session | 43 | 121 | 242 | 345 | 42,736 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 248 | 33.2% |
| `reviewer` | 247 | 33.1% |
| `atomaton` | 186 | 24.9% |
| `architect` | 65 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,114 | 271 | 119 | 4.4% |
| `read` | 2,859 | 96 | 5 | 3.4% |
| `grep` | 1,919 | 172 | 7 | 9% |
| `edit` | 732 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 499 | 19 | 1 | 3.8% |
| `create_pr` | 448 | 139 | 3 | 31% |
| `commit_and_push` | 441 | 39 | 2 | 8.8% |
| `load_skill` | 315 | 8 | 3 | 2.5% |
| `get_issue_comments` | 259 | 9 | 2 | 3.5% |
| `get_issue` | 233 | 2 | 0 | 0.9% |
| `request_close_issue` | 232 | 2 | 0 | 0.9% |
| `get_pr` | 207 | 7 | 2 | 3.4% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 182 | 57 | 9 | 31.3% |
| `write` | 170 | 3 | 0 | 1.8% |
| `delegate` | 169 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `search_issues` | 160 | 1 | 0 | 0.6% |
| `get_job_log` | 154 | 9 | 1 | 5.8% |
| `get_pr_diff` | 151 | 4 | 0 | 2.6% |
| `list_workflow_runs` | 148 | 5 | 0 | 3.4% |
| `search_code` | 146 | 0 | 0 | 0% |
| `fetch` | 143 | 4 | 0 | 2.8% |
| `get_workflow_run` | 140 | 3 | 3 | 2.1% |
| `get_branch` | 139 | 4 | 0 | 2.9% |
| `get_check_runs` | 116 | 5 | 0 | 4.3% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `glob` | 93 | 3 | 0 | 3.2% |
| `update_pr` | 79 | 3 | 0 | 3.8% |
| `delegate_large` | 63 | 0 | 0 | 0% |
| `delegate_readonly_large` | 62 | 0 | 0 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `get_pr_reviews` | 17 | 1 | 0 | 5.9% |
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
| `other` | 4,266 | 69.8% |
| `edit` | 945 | 15.5% |
| `open` | 416 | 6.8% |
| `search` | 344 | 5.6% |
| `verify` | 143 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 168 | 53.3% |
| `conventions` | 128 | 40.6% |
| `invariant-shape` | 12 | 3.8% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,828 sessions.

**Ran to an end without a report:** 487 of 1,786 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,717,654,953 tokens** over 2,023 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,000 of 2,023 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 3,155,104 | 9,765,436 | 35,882,108 | 2,717,654,953 |
| messages per session | 77 | 222 | 340 | 598 | 185,003 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 643 | 35.2% |
| `engineer` | 614 | 33.6% |
| `atomaton` | 486 | 26.6% |
| `architect` | 77 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,138 | 879 | 529 | 2.6% |
| `read` | 20,351 | 233 | 19 | 1.1% |
| `grep` | 10,511 | 271 | 26 | 2.6% |
| `edit` | 5,795 | 138 | 1 | 2.4% |
| `load_skill` | 1,557 | 8 | 3 | 0.5% |
| `fetch` | 1,422 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,318 | 29 | 1 | 2.2% |
| `get_issue_comments` | 1,249 | 10 | 3 | 0.8% |
| `get_pr` | 1,185 | 12 | 4 | 1% |
| `commit_and_push` | 1,181 | 92 | 2 | 7.8% |
| `get_check_runs` | 1,120 | 42 | 0 | 3.8% |
| `get_issue` | 1,067 | 3 | 2 | 0.3% |
| `create_pr` | 960 | 194 | 3 | 20.2% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 683 | 8 | 0 | 1.2% |
| `get_pr_diff` | 648 | 5 | 0 | 0.8% |
| `list` | 620 | 6 | 0 | 1% |
| `glob` | 600 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 470 | 1 | 0 | 0.2% |
| `search_issues` | 425 | 1 | 0 | 0.2% |
| `search_code` | 404 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 294 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 264 | 62 | 9 | 23.5% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `delegate` | 224 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 196 | 16 | 1 | 8.2% |
| `get_job_log` | 154 | 9 | 1 | 5.8% |
| `list_workflow_runs` | 148 | 5 | 0 | 3.4% |
| `list_prs` | 145 | 0 | 4 | 0% |
| `get_workflow_run` | 140 | 3 | 3 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `create_root_issue` | 87 | 1 | 0 | 1.1% |
| `delegate_readonly_large` | 80 | 0 | 0 | 0% |
| `sync_branch` | 61 | 22 | 0 | 36.1% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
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
| `other` | 24,828 | 72.7% |
| `edit` | 3,842 | 11.3% |
| `search` | 2,809 | 8.2% |
| `open` | 1,517 | 4.4% |
| `verify` | 1,142 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 794 | 51% |
| `japanese` | 691 | 44.4% |
| `invariant-shape` | 27 | 1.7% |
| `web-search` | 16 | 1% |
| `project/conventions` | 8 | 0.5% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,141 sessions.

**Ran to an end without a report:** 544 of 2,086 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,850,134,595 tokens** over 2,425 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,400 of 2,425 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,624,469 | 11,979,849 | 73,718,100 | 3,850,134,595 |
| messages per session | 84 | 237 | 401 | 731 | 237,785 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 773 | 36.1% |
| `engineer` | 716 | 33.4% |
| `atomaton` | 566 | 26.4% |
| `architect` | 78 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,573 | 1,050 | 651 | 2.5% |
| `read` | 26,743 | 267 | 19 | 1% |
| `grep` | 15,446 | 383 | 46 | 2.5% |
| `edit` | 8,002 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,650 | 17 | 3 | 1% |
| `get_issue_comments` | 1,609 | 10 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,544 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,532 | 29 | 1 | 1.9% |
| `get_check_runs` | 1,470 | 55 | 0 | 3.7% |
| `get_issue` | 1,432 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,383 | 102 | 2 | 7.4% |
| `create_pr` | 1,135 | 250 | 3 | 22% |
| `list` | 1,007 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 925 | 4 | 2 | 0.4% |
| `get_branch` | 895 | 8 | 0 | 0.9% |
| `get_pr_diff` | 789 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 557 | 1 | 0 | 0.2% |
| `search_issues` | 557 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 294 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 268 | 62 | 9 | 23.1% |
| `delegate` | 253 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 212 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 154 | 9 | 1 | 5.8% |
| `list_workflow_runs` | 148 | 5 | 0 | 3.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 140 | 3 | 3 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 121 | 2 | 0 | 1.7% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `other` | 31,554 | 74.1% |
| `edit` | 4,505 | 10.6% |
| `search` | 3,342 | 7.9% |
| `open` | 1,785 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 794 | 42.7% |
| `japanese` | 691 | 37.2% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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

2,264 sessions.

**Ran to an end without a report:** 544 of 2,086 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,850,134,595 tokens** over 2,425 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,400 of 2,425 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,624,469 | 11,979,849 | 73,718,100 | 3,850,134,595 |
| messages per session | 79 | 234 | 400 | 731 | 238,297 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 805 | 35.6% |
| `reviewer` | 782 | 34.5% |
| `atomaton` | 590 | 26.1% |
| `architect` | 78 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,573 | 1,050 | 651 | 2.5% |
| `read` | 26,743 | 267 | 19 | 1% |
| `grep` | 15,446 | 383 | 46 | 2.5% |
| `edit` | 8,002 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,650 | 17 | 3 | 1% |
| `get_issue_comments` | 1,609 | 10 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,544 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,532 | 29 | 1 | 1.9% |
| `get_check_runs` | 1,470 | 55 | 0 | 3.7% |
| `get_issue` | 1,432 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,383 | 102 | 2 | 7.4% |
| `create_pr` | 1,135 | 250 | 3 | 22% |
| `list` | 1,007 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 925 | 4 | 2 | 0.4% |
| `get_branch` | 895 | 8 | 0 | 0.9% |
| `get_pr_diff` | 789 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 557 | 1 | 0 | 0.2% |
| `search_issues` | 557 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 294 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 268 | 62 | 9 | 23.1% |
| `delegate` | 253 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 212 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 154 | 9 | 1 | 5.8% |
| `list_workflow_runs` | 148 | 5 | 0 | 3.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 140 | 3 | 3 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 121 | 2 | 0 | 1.7% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `other` | 31,554 | 74.1% |
| `edit` | 4,505 | 10.6% |
| `search` | 3,342 | 7.9% |
| `open` | 1,785 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 794 | 42.7% |
| `japanese` | 691 | 37.2% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 11 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 4766 |
| Atomaton Runner | `api graphql` | 2326 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 570 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 410 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 383 |
| Atomaton Runner | `run list` | 234 |
| Atomaton Runner | `pr view` | 142 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 69 |
| Atomaton Runner | `api rate_limit` | 50 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 50 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 41 |
| Atomaton Runner | `label create` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 29 |
| Atomaton Runner | `pr list` | 26 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 25 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 25 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 24 |
| Atomaton Runner | `api repos/:repo/collaborators` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 20 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 15 |
| Atomaton Runner | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 11 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 6 |
| Atomaton Runner | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/9ef5c88c9964329b08c1320267e073ec3888482b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...b00c39cf7cf81c432e93cf981a5d0b7759d772f6` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Runner | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...a9f9a0a129024cb8a97982d45ea2ffc7020137d8` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...17e57c4294329cf63eef5c8b8b28cea74ba7af9d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...44b137ce43b456af7c0ebd6f815d80081f91fa6f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9ef5c88c9964329b08c1320267e073ec3888482b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e77dd16babd4ee2abf57f54b1d920a6697f30896` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f6779a36c8e631f947ea5d1b41c62cf7487c53f0` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2071` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...bb5646f72a65f5419bb522bb36dbf0f1e77a7e14` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...ebe85f84605a3777d0da93c0b62d94d395be79ef` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2135` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 1 |
| **Atomaton Check** | (all) | 1695 |
| Atomaton Check | `run list` | 610 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 445 |
| Atomaton Check | `api graphql` | 135 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 90 |
| Atomaton Check | `api repos/:repo/issues/:n` | 90 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 40 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `workflow run` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 5 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Check | `api repos/:repo/releases/latest` | 5 |
| Atomaton Check | `issue close` | 5 |
| Atomaton Check | `issue comment` | 5 |
| **Atomaton Validate PR** | (all) | 670 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 361 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 66 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 52 |
| Atomaton Validate PR | `pr view` | 46 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api graphql` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `workflow run` | 13 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...6f7d8490371e5b49e7c889f2c3289982154fff6f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f62fbd1a1e12aeb7b9bb5083fa2acdeac8c7c529...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...757e6759f94336b741210d5c38b493368f2843d1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...9ef5c88c9964329b08c1320267e073ec3888482b` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Run Watch** | (all) | 554 |
| Atomaton Run Watch | `run list` | 132 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 93 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 92 |
| Atomaton Run Watch | `api graphql` | 82 |
| Atomaton Run Watch | `api rate_limit` | 72 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 15 |
| Atomaton Run Watch | `label create` | 15 |
| Atomaton Run Watch | `pr view` | 12 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Run Watch | `workflow run` | 3 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/757e6759f94336b741210d5c38b493368f2843d1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Manual Comment** | (all) | 457 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 132 |
| Atomaton Manual Comment | `run list` | 117 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 79 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 41 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 22 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 14 |
| Atomaton Manual Comment | `pr view` | 14 |
| Atomaton Manual Comment | `workflow run` | 14 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Manual Comment | `issue comment` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Manual Comment | `api graphql` | 4 |
| **Atomaton Entry** | (all) | 377 |
| Atomaton Entry | `api graphql` | 210 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 39 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 28 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Entry | `label create` | 4 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 255 |
| Atomaton Sub-Issue Closed | `api graphql` | 129 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 58 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 30 |
| Atomaton Sub-Issue Closed | `pr list` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 8 |
| Atomaton Sub-Issue Closed | `issue comment` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1845` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2066` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2131` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2142` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton PR Closed** | (all) | 42 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7...d651686535df894fe5416a984036792705877091` | 1 |
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 8832 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 111 | 6421 | Atomaton Patrol: 4, Atomaton Check: 1356, Atomaton Validate PR: 926, Atomaton New Release: 2, Atomaton Runner: 2855, Atomaton Entry: 376, Atomaton Sub-Issue Closed: 193, Atomaton PR Closed: 42, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Run Watch: 344, Atomaton Manual Comment: 313 |
| 2026-12-23 02:00 | 58 | 3205 | Atomaton Run Watch: 210, Atomaton Runner: 2326, Atomaton Check: 339, Atomaton Manual Comment: 144, Atomaton Validate PR: 119, Atomaton Sub-Issue Closed: 62, Atomaton Patrol: 2, Atomaton Entry: 1, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51225106156#1** |  |  | 11 |  |
| 51225106156 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51225106156 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51225106156 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51225106156 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51225106156 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51225319074#1** |  |  | 16 |  |
| 51225319074 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51225319074 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51225314865#1** |  |  | 16 |  |
| 51225314865 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51225314865 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51224632151#1** |  |  | 196 | 300 |
| 51224632151 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 27 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51224632151 | Atomaton Runner / run | `run list` | 12 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51224632151 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51224632151 | Atomaton Runner / run | `label create` | 2 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |  |
| 51224632151 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51224632151 | Atomaton Runner / run | `pr list` | 1 |  |
| 51224632151 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51224666780#1** |  |  | 241 | 303 |
| 51224666780 | Atomaton Runner / run | `api graphql` | 107 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 27 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |
| 51224666780 | Atomaton Runner / run | `run list` | 12 |  |
| 51224666780 | Atomaton Runner / run | `pr view` | 11 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 5 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51224666780 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2076...a9f9a0a129024cb8a97982d45ea2ffc7020137d8` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51224666780 | Atomaton Runner / run | `label create` | 2 |  |
| 51224666780 | Atomaton Runner / run | `pr list` | 2 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51224666780 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51224666780 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51225733790#1** |  |  | 0 |  |
| **51225784467#1** |  |  | 2 |  |
| 51225784467 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51225784467 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51225321055#1** |  |  | 16 |  |
| 51225321055 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51225321055 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51225999255#1** |  |  | 25 | 19 |
| 51225999255 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51225999255 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51225999255 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51225999255 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51225999255 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51225999255 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51226010835#1** |  |  | 30 | 20 |
| 51226010835 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51226010835 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51226010835 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| 51226010835 | Atomaton Run Watch / watch | `workflow run` | 1 |  |
| **51224593930#1** |  |  | 165 | 372 |
| 51224593930 | Atomaton Runner / run | `api graphql` | 103 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51224593930 | Atomaton Runner / run | `run list` | 12 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 5 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51224593930 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51224593930 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51224593930 | Atomaton Runner / run | `label create` | 1 |  |
| 51224593930 | Atomaton Runner / run | `pr list` | 1 |  |
| **51224804978#1** |  |  | 207 | 363 |
| 51224804978 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51224804978 | Atomaton Runner / run | `run list` | 16 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51224804978 | Atomaton Runner / run | `pr view` | 11 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 4 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51224804978 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51224804978 | Atomaton Runner / run | `label create` | 2 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51224804978 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51224804978 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51224804978 | Atomaton Runner / run | `pr list` | 1 |  |
| 51224804978 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51225884784#1** |  |  | 0 |  |
| **51225860123#1** |  |  | 1 |  |
| 51225860123 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |  |
| **51225935711#1** |  |  | 1 |  |
| 51225935711 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2142` | 1 |  |
| **51221972165#1** |  |  | 180 | -238 |
| 51221972165 | Atomaton Runner / run | `api graphql` | 114 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 10 |  |
| 51221972165 | Atomaton Runner / run | `run list` | 8 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51221972165 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 2 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51221972165 | Atomaton Runner / run | `label create` | 2 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2135` | 1 |  |
| 51221972165 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51221972165 | Atomaton Runner / run | `pr list` | 1 |  |
| **51226205962#1** |  |  | 25 | 15 |
| 51226205962 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51226205962 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51226205962 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51226205962 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51226205962 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51226205962 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51225934206#1** |  |  | 18 |  |
| 51225934206 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51225934206 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51225934206 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51225934206 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51225934206 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51224858579#1** |  |  | 207 | 387 |
| 51224858579 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51224858579 | Atomaton Runner / run | `run list` | 16 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 11 |  |
| 51224858579 | Atomaton Runner / run | `pr view` | 11 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 4 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51224858579 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/compare/main...f6779a36c8e631f947ea5d1b41c62cf7487c53f0` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51224858579 | Atomaton Runner / run | `label create` | 2 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51224858579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51224858579 | Atomaton Runner / run | `pr list` | 1 |  |
| 51224858579 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51225952755#1** |  |  | 2 |  |
| 51225952755 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 1 |  |
| 51225952755 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
