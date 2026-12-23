# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,862 | 1.1% | 39 | 4,724 | 6 | 7.7 |
| Last 30 days | 4,412 | 3.1% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,240 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,240 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,035 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

766 sessions.

**Ran to an end without a report:** 167 of 762 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**600,510,660 tokens** over 1,058 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.1% of that prompt was served from cache**, over the 1,035 of 1,058 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 319,196 | 1,291,066 | 3,600,761 | 9,592,390 | 600,510,660 |
| messages per session | 47 | 131 | 265 | 345 | 47,645 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 257 | 33.6% |
| `reviewer` | 251 | 32.8% |
| `atomaton` | 192 | 25.1% |
| `architect` | 66 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,470 | 308 | 106 | 4.8% |
| `read` | 3,274 | 98 | 2 | 3% |
| `grep` | 2,230 | 197 | 7 | 8.8% |
| `edit` | 704 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 663 | 34 | 1 | 5.1% |
| `commit_and_push` | 497 | 57 | 1 | 11.5% |
| `create_pr` | 442 | 133 | 2 | 30.1% |
| `load_skill` | 398 | 15 | 2 | 3.8% |
| `get_issue_comments` | 381 | 14 | 2 | 3.7% |
| `get_issue` | 280 | 3 | 0 | 1.1% |
| `merge_base_into_branch` | 276 | 83 | 9 | 30.1% |
| `list_workflow_runs` | 271 | 12 | 1 | 4.4% |
| `get_pr` | 248 | 8 | 2 | 3.2% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `delegate` | 222 | 1 | 0 | 0.5% |
| `request_close_issue` | 222 | 6 | 0 | 2.7% |
| `get_workflow_run` | 212 | 7 | 3 | 3.3% |
| `get_pr_diff` | 210 | 2 | 0 | 1% |
| `search_issues` | 207 | 0 | 0 | 0% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 150 | 7 | 0 | 4.7% |
| `create_sub_issue` | 149 | 7 | 1 | 4.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `get_check_runs` | 137 | 11 | 0 | 8% |
| `write` | 134 | 3 | 0 | 2.2% |
| `get_branch` | 133 | 7 | 0 | 5.3% |
| `glob` | 104 | 3 | 0 | 2.9% |
| `update_pr` | 104 | 6 | 0 | 5.8% |
| `launch_sub_agent` | 102 | 16 | 1 | 15.7% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 1 | 0 | 1.5% |
| `delegate_readonly_large` | 65 | 0 | 0 | 0% |
| `list` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `get_pr_reviews` | 30 | 0 | 0 | 0% |
| `reload_environment` | 30 | 6 | 0 | 20% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,503 | 69.6% |
| `edit` | 995 | 15.4% |
| `open` | 478 | 7.4% |
| `search` | 342 | 5.3% |
| `verify` | 152 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 239 | 60.1% |
| `conventions` | 139 | 34.9% |
| `invariant-shape` | 15 | 3.8% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,894 sessions.

**Ran to an end without a report:** 494 of 1,851 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,844,213,034 tokens** over 2,175 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,151 of 2,175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,066,354 | 9,592,390 | 35,882,108 | 2,844,213,034 |
| messages per session | 79 | 223 | 340 | 598 | 193,090 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 665 | 35.1% |
| `engineer` | 639 | 33.7% |
| `atomaton` | 501 | 26.5% |
| `architect` | 81 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,105 | 955 | 534 | 2.7% |
| `read` | 20,856 | 243 | 19 | 1.2% |
| `grep` | 10,869 | 303 | 26 | 2.8% |
| `edit` | 5,837 | 141 | 1 | 2.4% |
| `load_skill` | 1,657 | 16 | 3 | 1% |
| `check_merge_readiness` | 1,507 | 44 | 1 | 2.9% |
| `fetch` | 1,468 | 103 | 1 | 7% |
| `get_issue_comments` | 1,398 | 15 | 4 | 1.1% |
| `commit_and_push` | 1,271 | 114 | 2 | 9% |
| `get_pr` | 1,249 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,163 | 50 | 0 | 4.3% |
| `get_issue` | 1,124 | 4 | 2 | 0.4% |
| `create_pr` | 985 | 195 | 3 | 19.8% |
| `write` | 798 | 13 | 0 | 1.6% |
| `get_pr_diff` | 721 | 3 | 0 | 0.4% |
| `get_branch` | 703 | 11 | 0 | 1.6% |
| `list` | 625 | 7 | 0 | 1.1% |
| `glob` | 618 | 3 | 1 | 0.5% |
| `request_close_issue` | 603 | 10 | 0 | 1.7% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 480 | 1 | 0 | 0.2% |
| `search_issues` | 477 | 1 | 0 | 0.2% |
| `search_code` | 413 | 0 | 2 | 0% |
| `merge_base_into_branch` | 368 | 95 | 9 | 25.8% |
| `update_pr` | 329 | 26 | 0 | 7.9% |
| `create_sub_issue` | 316 | 12 | 2 | 3.8% |
| `delegate` | 285 | 3 | 0 | 1.1% |
| `list_workflow_runs` | 271 | 12 | 1 | 4.4% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 212 | 7 | 3 | 3.3% |
| `launch_sub_agent` | 200 | 18 | 1 | 9% |
| `list_prs` | 156 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly` | 105 | 0 | 0 | 0% |
| `delegate_readonly_large` | 93 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 42 | 2 | 0 | 4.8% |
| `reload_environment` | 36 | 6 | 0 | 16.7% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,433 | 72.4% |
| `edit` | 3,976 | 11.3% |
| `search` | 2,885 | 8.2% |
| `open` | 1,650 | 4.7% |
| `verify` | 1,161 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 821 | 49.5% |
| `japanese` | 766 | 46.2% |
| `invariant-shape` | 31 | 1.9% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,214 sessions.

**Ran to an end without a report:** 554 of 2,158 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,978,455,499 tokens** over 2,583 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,557 of 2,583 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,485,396 | 11,776,383 | 73,718,100 | 3,978,455,499 |
| messages per session | 85 | 237 | 400 | 731 | 246,297 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 799 | 36.1% |
| `engineer` | 744 | 33.6% |
| `atomaton` | 581 | 26.2% |
| `architect` | 82 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,578 | 1,126 | 656 | 2.6% |
| `read` | 27,320 | 277 | 19 | 1% |
| `grep` | 15,839 | 415 | 46 | 2.6% |
| `edit` | 8,051 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,759 | 15 | 14 | 0.9% |
| `load_skill` | 1,756 | 25 | 3 | 1.4% |
| `check_merge_readiness` | 1,728 | 44 | 1 | 2.5% |
| `get_pr` | 1,612 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,517 | 63 | 0 | 4.2% |
| `get_issue` | 1,489 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,477 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 252 | 3 | 21.6% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 916 | 11 | 0 | 1.2% |
| `get_pr_diff` | 864 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 11 | 0 | 1.5% |
| `search_issues` | 609 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 571 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 373 | 95 | 9 | 25.5% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 329 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 271 | 12 | 1 | 4.4% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `list_prs` | 224 | 0 | 4 | 0% |
| `get_workflow_run` | 212 | 7 | 3 | 3.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 147 | 3 | 0 | 2% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 100 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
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
| `other` | 32,185 | 73.9% |
| `edit` | 4,642 | 10.7% |
| `search` | 3,421 | 7.9% |
| `open` | 1,922 | 4.4% |
| `verify` | 1,408 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 821 | 41.8% |
| `japanese` | 766 | 39% |
| `project/conventions` | 241 | 12.3% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 31 | 1.6% |
| `web-search` | 16 | 0.8% |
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

2,337 sessions.

**Ran to an end without a report:** 554 of 2,158 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,978,455,499 tokens** over 2,583 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,557 of 2,583 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,485,396 | 11,776,383 | 73,718,100 | 3,978,455,499 |
| messages per session | 80 | 234 | 398 | 731 | 246,809 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 833 | 35.6% |
| `reviewer` | 808 | 34.6% |
| `atomaton` | 605 | 25.9% |
| `architect` | 82 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,578 | 1,126 | 656 | 2.6% |
| `read` | 27,320 | 277 | 19 | 1% |
| `grep` | 15,839 | 415 | 46 | 2.6% |
| `edit` | 8,051 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,759 | 15 | 14 | 0.9% |
| `load_skill` | 1,756 | 25 | 3 | 1.4% |
| `check_merge_readiness` | 1,728 | 44 | 1 | 2.5% |
| `get_pr` | 1,612 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,517 | 63 | 0 | 4.2% |
| `get_issue` | 1,489 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,477 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 252 | 3 | 21.6% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 916 | 11 | 0 | 1.2% |
| `get_pr_diff` | 864 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 11 | 0 | 1.5% |
| `search_issues` | 609 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 571 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 373 | 95 | 9 | 25.5% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 329 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 271 | 12 | 1 | 4.4% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `list_prs` | 224 | 0 | 4 | 0% |
| `get_workflow_run` | 212 | 7 | 3 | 3.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 147 | 3 | 0 | 2% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 100 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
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
| `other` | 32,185 | 73.9% |
| `edit` | 4,642 | 10.7% |
| `search` | 3,421 | 7.9% |
| `open` | 1,922 | 4.4% |
| `verify` | 1,408 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 821 | 41.8% |
| `japanese` | 766 | 39% |
| `project/conventions` | 241 | 12.3% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 31 | 1.6% |
| `web-search` | 16 | 0.8% |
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
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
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
| **Atomaton Check** | (all) | 4850 |
| Atomaton Check | `run list` | 1761 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1272 |
| Atomaton Check | `api graphql` | 397 |
| Atomaton Check | `issue list` | 294 |
| Atomaton Check | `api repos/:repo/issues/:n` | 260 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 259 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 112 |
| Atomaton Check | `pr list` | 112 |
| Atomaton Check | `api repos/:repo/collaborators` | 98 |
| Atomaton Check | `issue create` | 98 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 28 |
| Atomaton Check | `workflow run` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 14 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Check | `issue close` | 14 |
| Atomaton Check | `issue comment` | 14 |
| Atomaton Check | `api user` | 2 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Runner** | (all) | 2717 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 480 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 432 |
| Atomaton Runner | `api graphql` | 381 |
| Atomaton Runner | `run list` | 328 |
| Atomaton Runner | `pr view` | 230 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 95 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 85 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 55 |
| Atomaton Runner | `api rate_limit` | 54 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 50 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 49 |
| Atomaton Runner | `label create` | 49 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 41 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 40 |
| Atomaton Runner | `api repos/:repo/collaborators` | 27 |
| Atomaton Runner | `pr list` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 25 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 25 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 11 |
| Atomaton Runner | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 10 |
| Atomaton Runner | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...062eb8f0e623ee00721b862a932fd6cfc29523bb` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...4745357903d42050309eaa6f2e6c7069d9404070` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ad754195cd63f8a5bf7485540a25a38f80bcde11` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ad9492adbcfe60ec862120ef57165430b582d682` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...cbb53230b22007e80125b5dacb1755d324408837` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...14a7e194c90b30f9568e98984a9793dc9d31a43f` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...450568cde3c6205fe1fcf582e4dc63439cc1a83b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...05cf328b88eab4b2729bf5b7dc3d111a014c02c9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60aec88cdce6750509748e72db2f4569ceaf66d9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...735af86785b2b45faa1b1f0e2e530a1595163195` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/c46b81ad1fd0f5212f6c366083a2862bcb9781d7/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e532d0a7d42bebdb86df506d8a59e0baa7ff561d/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Validate PR** | (all) | 1165 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 685 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 130 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 86 |
| Atomaton Validate PR | `pr view` | 62 |
| Atomaton Validate PR | `api graphql` | 35 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `workflow run` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/156b674cdd442dbedce1590dc9d861dfdbcf476d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...f8b4511f392081d7037679aaffd362f3d34446e2` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 498 |
| Atomaton Run Watch | `run list` | 145 |
| Atomaton Run Watch | `api graphql` | 82 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 80 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 69 |
| Atomaton Run Watch | `api rate_limit` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 16 |
| Atomaton Run Watch | `label create` | 16 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Run Watch | `pr view` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 330 |
| Atomaton Manual Comment | `run list` | 80 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 58 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 46 |
| Atomaton Manual Comment | `api graphql` | 41 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 27 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 18 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 12 |
| Atomaton Manual Comment | `pr view` | 12 |
| Atomaton Manual Comment | `workflow run` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2189` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Patrol** | (all) | 233 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 143 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api rate_limit` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Entry** | (all) | 184 |
| Atomaton Entry | `api graphql` | 50 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 38 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Entry | `label create` | 4 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 123 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 55 |
| Atomaton Sub-Issue Closed | `api graphql` | 28 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 19 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 8 |
| Atomaton Sub-Issue Closed | `pr list` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 42 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 7 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/37d5c326f417af217024fd98c0d1f3c12e793295...44fefdaf75964bab3b6a340dd798cd0b17dc5302` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/44fefdaf75964bab3b6a340dd798cd0b17dc5302...11858aab89fc25532d1afd349e1520fefbb1c780` | 1 |
| **Atomaton PR Entry** | (all) | 8 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 10164 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 31 | 2230 | Atomaton Validate PR: 326, Atomaton Run Watch: 98, Atomaton Manual Comment: 47, Atomaton PR Closed: 20, Atomaton Check: 1013, Atomaton Runner: 621, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Patrol: 100 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51350731504#1** |  |  | 15 |  |
| 51350731504 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51350731504 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51350731504 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51350731504 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51350731504 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51350731504 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51350731504 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51350731504 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51350744270#1** |  |  | 16 |  |
| 51350744270 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51350744270 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51350744270 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51350744270 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51350755606#1** |  |  | 16 |  |
| 51350755606 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51350755606 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51350755606 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51350755606 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51350886791#1** |  |  | 25 | 16 |
| 51350886791 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51350886791 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51350886791 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51350886791 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350886791 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51350886791 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51350896881#1** |  |  | 25 | 16 |
| 51350896881 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51350896881 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51350896881 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51350896881 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350896881 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51350896881 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51350815854#1** |  |  | 17 |  |
| 51350815854 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51350815854 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51350815854 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51350815854 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51350815854 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51350815854 | Atomaton Validate PR / validate | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |  |
| 51350815854 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350815854 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51350910578#1** |  |  | 25 | 6 |
| 51350910578 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51350910578 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51350910578 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51350910578 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350910578 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51350910578 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51350839782#1** |  |  | 22 |  |
| 51350839782 | Atomaton Validate PR / machinery | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 1 |  |
| 51350839782 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51350839782 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51350839782 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51350839782 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51350824447#1** |  |  | 22 |  |
| 51350824447 | Atomaton Validate PR / machinery | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 1 |  |
| 51350824447 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51350824447 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51350824447 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51350824447 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51349805078#1** |  |  | 109 | 241 |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51349805078 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51349805078 | Atomaton Runner / run | `run list` | 12 |  |
| 51349805078 | Atomaton Runner / run | `pr view` | 11 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 5 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51349805078 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/compare/main...062eb8f0e623ee00721b862a932fd6cfc29523bb` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51349805078 | Atomaton Runner / run | `label create` | 2 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51349805078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51349805078 | Atomaton Runner / run | `pr list` | 1 |  |
| 51349805078 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51351147987#1** |  |  | 20 |  |
| 51351147987 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51351147987 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51351147987 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51351147987 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51351147987 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51351147987 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51351147987 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |  |
| 51351147987 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51351147987 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51351147987 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51351147987 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51351147987 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51351142818#1** |  |  | 1 |  |
| 51351142818 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51351205220#1** |  |  | 4 |  |
| 51351205220 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/44fefdaf75964bab3b6a340dd798cd0b17dc5302...11858aab89fc25532d1afd349e1520fefbb1c780` | 1 |  |
| 51351205220 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51351205220 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51351205220 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51351132918#1** |  |  | 0 |  |
| **51350046144#1** |  |  | 121 | 263 |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51350046144 | Atomaton Runner / run | `api graphql` | 16 |  |
| 51350046144 | Atomaton Runner / run | `run list` | 12 |  |
| 51350046144 | Atomaton Runner / run | `pr view` | 11 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 5 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51350046144 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/compare/main...4745357903d42050309eaa6f2e6c7069d9404070` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51350046144 | Atomaton Runner / run | `label create` | 2 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51350046144 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51350046144 | Atomaton Runner / run | `pr list` | 1 |  |
| 51350046144 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51350279187#1** |  |  | 109 | 233 |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51350279187 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51350279187 | Atomaton Runner / run | `run list` | 12 |  |
| 51350279187 | Atomaton Runner / run | `pr view` | 11 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 5 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51350279187 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/compare/main...cbb53230b22007e80125b5dacb1755d324408837` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51350279187 | Atomaton Runner / run | `label create` | 2 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51350279187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51350279187 | Atomaton Runner / run | `pr list` | 1 |  |
| 51350279187 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51347797215#1** |  |  | 116 | 621 |
| 51347797215 | Atomaton Runner / run | `api graphql` | 21 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51347797215 | Atomaton Runner / run | `run list` | 12 |  |
| 51347797215 | Atomaton Runner / run | `pr view` | 11 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 4 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51347797215 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51347797215 | Atomaton Runner / run | `label create` | 2 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51347797215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51347797215 | Atomaton Runner / run | `pr list` | 1 |  |
| **51350177736#1** |  |  | 81 | 242 |
| 51350177736 | Atomaton Runner / run | `api graphql` | 28 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51350177736 | Atomaton Runner / run | `run list` | 8 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51350177736 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51350177736 | Atomaton Runner / run | `label create` | 2 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51350177736 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |  |
| 51350177736 | Atomaton Runner / run | `pr list` | 1 |  |
| **51351619921#1** |  |  | 0 |  |
| **51352121489#1** |  |  | 100 | 133 |
| 51352121489 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 93 |  |
| 51352121489 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51352121489 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51352121489 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
