# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,876 | 1.1% | 40 | 4,724 | 6 | 7.7 |
| Last 30 days | 4,426 | 3.1% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,254 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,254 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,049 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

770 sessions.

**Ran to an end without a report:** 169 of 766 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**600,510,660 tokens** over 1,058 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.1% of that prompt was served from cache**, over the 1,035 of 1,058 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 319,196 | 1,291,066 | 3,600,761 | 9,592,390 | 600,510,660 |
| messages per session | 47 | 131 | 258 | 345 | 47,963 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 258 | 33.5% |
| `reviewer` | 253 | 32.9% |
| `atomaton` | 193 | 25.1% |
| `architect` | 66 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,480 | 293 | 104 | 4.5% |
| `read` | 3,326 | 98 | 2 | 2.9% |
| `grep` | 2,257 | 199 | 7 | 8.8% |
| `edit` | 703 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 669 | 33 | 1 | 4.9% |
| `commit_and_push` | 498 | 57 | 1 | 11.4% |
| `create_pr` | 442 | 134 | 2 | 30.3% |
| `load_skill` | 404 | 14 | 2 | 3.5% |
| `get_issue_comments` | 386 | 14 | 2 | 3.6% |
| `get_issue` | 282 | 3 | 0 | 1.1% |
| `list_workflow_runs` | 279 | 12 | 0 | 4.3% |
| `merge_base_into_branch` | 279 | 75 | 9 | 26.9% |
| `get_pr` | 249 | 8 | 2 | 3.2% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `delegate` | 222 | 1 | 0 | 0.5% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
| `get_pr_diff` | 214 | 2 | 0 | 0.9% |
| `search_issues` | 210 | 0 | 0 | 0% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 150 | 7 | 0 | 4.7% |
| `create_sub_issue` | 149 | 7 | 1 | 4.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `get_check_runs` | 139 | 11 | 0 | 7.9% |
| `get_branch` | 134 | 7 | 0 | 5.2% |
| `write` | 134 | 3 | 0 | 2.2% |
| `update_pr` | 106 | 6 | 0 | 5.7% |
| `glob` | 104 | 3 | 0 | 2.9% |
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
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,504 | 69.5% |
| `edit` | 999 | 15.4% |
| `open` | 481 | 7.4% |
| `search` | 343 | 5.3% |
| `verify` | 153 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 243 | 60.1% |
| `conventions` | 141 | 34.9% |
| `invariant-shape` | 15 | 3.7% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,898 sessions.

**Ran to an end without a report:** 496 of 1,855 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,844,213,034 tokens** over 2,175 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,151 of 2,175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,066,354 | 9,592,390 | 35,882,108 | 2,844,213,034 |
| messages per session | 79 | 223 | 340 | 598 | 193,408 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 667 | 35.1% |
| `engineer` | 640 | 33.7% |
| `atomaton` | 502 | 26.4% |
| `architect` | 81 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,115 | 940 | 532 | 2.7% |
| `read` | 20,908 | 243 | 19 | 1.2% |
| `grep` | 10,896 | 305 | 26 | 2.8% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,663 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,513 | 43 | 1 | 2.8% |
| `fetch` | 1,468 | 103 | 1 | 7% |
| `get_issue_comments` | 1,403 | 15 | 4 | 1.1% |
| `commit_and_push` | 1,272 | 114 | 2 | 9% |
| `get_pr` | 1,250 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,165 | 50 | 0 | 4.3% |
| `get_issue` | 1,126 | 4 | 2 | 0.4% |
| `create_pr` | 985 | 196 | 3 | 19.9% |
| `write` | 798 | 13 | 0 | 1.6% |
| `get_pr_diff` | 725 | 3 | 0 | 0.4% |
| `get_branch` | 704 | 11 | 0 | 1.6% |
| `list` | 625 | 7 | 0 | 1.1% |
| `glob` | 618 | 3 | 1 | 0.5% |
| `request_close_issue` | 601 | 8 | 0 | 1.3% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 480 | 1 | 0 | 0.2% |
| `search_issues` | 480 | 1 | 0 | 0.2% |
| `search_code` | 413 | 0 | 2 | 0% |
| `merge_base_into_branch` | 371 | 87 | 9 | 23.5% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `create_sub_issue` | 316 | 12 | 2 | 3.8% |
| `delegate` | 285 | 3 | 0 | 1.1% |
| `list_workflow_runs` | 279 | 12 | 0 | 4.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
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
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,434 | 72.4% |
| `edit` | 3,980 | 11.3% |
| `search` | 2,886 | 8.2% |
| `open` | 1,653 | 4.7% |
| `verify` | 1,162 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 49.5% |
| `japanese` | 770 | 46.3% |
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

2,218 sessions.

**Ran to an end without a report:** 556 of 2,162 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,978,455,499 tokens** over 2,583 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,557 of 2,583 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,485,396 | 11,776,383 | 73,718,100 | 3,978,455,499 |
| messages per session | 85 | 237 | 400 | 731 | 246,615 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 801 | 36.1% |
| `engineer` | 745 | 33.6% |
| `atomaton` | 582 | 26.2% |
| `architect` | 82 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,588 | 1,111 | 654 | 2.5% |
| `read` | 27,372 | 277 | 19 | 1% |
| `grep` | 15,866 | 417 | 46 | 2.6% |
| `edit` | 8,050 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,764 | 15 | 14 | 0.9% |
| `load_skill` | 1,762 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,734 | 43 | 1 | 2.5% |
| `get_pr` | 1,613 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,519 | 63 | 0 | 4.1% |
| `get_issue` | 1,491 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,478 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 253 | 3 | 21.7% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 917 | 11 | 0 | 1.2% |
| `get_pr_diff` | 868 | 6 | 0 | 0.7% |
| `request_close_issue` | 711 | 9 | 0 | 1.3% |
| `search_issues` | 612 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 571 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 376 | 87 | 9 | 23.1% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 279 | 12 | 0 | 4.3% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `list_prs` | 224 | 0 | 4 | 0% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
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
| `report_to_owner` | 2 | 0 | 0 | 0% |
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
| `other` | 32,186 | 73.8% |
| `edit` | 4,646 | 10.7% |
| `search` | 3,422 | 7.9% |
| `open` | 1,925 | 4.4% |
| `verify` | 1,409 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 41.7% |
| `japanese` | 770 | 39% |
| `project/conventions` | 241 | 12.2% |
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

2,341 sessions.

**Ran to an end without a report:** 556 of 2,162 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,978,455,499 tokens** over 2,583 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,557 of 2,583 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,485,396 | 11,776,383 | 73,718,100 | 3,978,455,499 |
| messages per session | 80 | 234 | 398 | 731 | 247,127 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 834 | 35.6% |
| `reviewer` | 810 | 34.6% |
| `atomaton` | 606 | 25.9% |
| `architect` | 82 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,588 | 1,111 | 654 | 2.5% |
| `read` | 27,372 | 277 | 19 | 1% |
| `grep` | 15,866 | 417 | 46 | 2.6% |
| `edit` | 8,050 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,764 | 15 | 14 | 0.9% |
| `load_skill` | 1,762 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,734 | 43 | 1 | 2.5% |
| `get_pr` | 1,613 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,519 | 63 | 0 | 4.1% |
| `get_issue` | 1,491 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,478 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 253 | 3 | 21.7% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 917 | 11 | 0 | 1.2% |
| `get_pr_diff` | 868 | 6 | 0 | 0.7% |
| `request_close_issue` | 711 | 9 | 0 | 1.3% |
| `search_issues` | 612 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 571 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 376 | 87 | 9 | 23.1% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 279 | 12 | 0 | 4.3% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `list_prs` | 224 | 0 | 4 | 0% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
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
| `report_to_owner` | 2 | 0 | 0 | 0% |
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
| `other` | 32,186 | 73.8% |
| `edit` | 4,646 | 10.7% |
| `search` | 3,422 | 7.9% |
| `open` | 1,925 | 4.4% |
| `verify` | 1,409 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 41.7% |
| `japanese` | 770 | 39% |
| `project/conventions` | 241 | 12.2% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Check** | (all) | 3419 |
| Atomaton Check | `run list` | 1240 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 901 |
| Atomaton Check | `api graphql` | 274 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 183 |
| Atomaton Check | `api repos/:repo/issues/:n` | 180 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 80 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `workflow run` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `api user` | 1 |
| **Atomaton Runner** | (all) | 2312 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 412 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 374 |
| Atomaton Runner | `api graphql` | 329 |
| Atomaton Runner | `run list` | 272 |
| Atomaton Runner | `pr view` | 197 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 80 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 71 |
| Atomaton Runner | `api rate_limit` | 46 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 43 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 42 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 41 |
| Atomaton Runner | `label create` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 35 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 35 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Runner | `api repos/:repo/collaborators` | 23 |
| Atomaton Runner | `pr list` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 21 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 10 |
| Atomaton Runner | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...062eb8f0e623ee00721b862a932fd6cfc29523bb` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...4745357903d42050309eaa6f2e6c7069d9404070` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...cbb53230b22007e80125b5dacb1755d324408837` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...14a7e194c90b30f9568e98984a9793dc9d31a43f` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...450568cde3c6205fe1fcf582e4dc63439cc1a83b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...05cf328b88eab4b2729bf5b7dc3d111a014c02c9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60aec88cdce6750509748e72db2f4569ceaf66d9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...735af86785b2b45faa1b1f0e2e530a1595163195` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ad754195cd63f8a5bf7485540a25a38f80bcde11` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ad9492adbcfe60ec862120ef57165430b582d682` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Validate PR** | (all) | 1211 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 730 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 125 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 86 |
| Atomaton Validate PR | `pr view` | 62 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `workflow run` | 27 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 23 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/07246b7fc69e7f6c58762e6d6d771cba25a6a884/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/156b674cdd442dbedce1590dc9d861dfdbcf476d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 501 |
| Atomaton Run Watch | `run list` | 148 |
| Atomaton Run Watch | `api graphql` | 80 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 80 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 69 |
| Atomaton Run Watch | `api rate_limit` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 17 |
| Atomaton Run Watch | `label create` | 17 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Run Watch | `pr view` | 13 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Manual Comment** | (all) | 334 |
| Atomaton Manual Comment | `run list` | 81 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 55 |
| Atomaton Manual Comment | `api graphql` | 43 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 27 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 17 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Manual Comment | `pr view` | 13 |
| Atomaton Manual Comment | `workflow run` | 13 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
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
| **Atomaton Patrol** | (all) | 231 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 143 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api rate_limit` | 10 |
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
| **Atomaton Sub-Issue Closed** | (all) | 88 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Sub-Issue Closed | `api graphql` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 12 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 1 |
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
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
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

Total: 8343 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 53 | 2899 | Atomaton Validate PR: 719, Atomaton Run Watch: 222, Atomaton Manual Comment: 129, Atomaton PR Closed: 20, Atomaton Check: 1013, Atomaton Runner: 621, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Patrol: 170 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51352778523#1** |  |  | 16 |  |
| 51352778523 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51352778523 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51352778523 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51352778523 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51352830180#1** |  |  | 16 |  |
| 51352830180 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51352830180 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51352830180 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51352830180 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51353030137#1** |  |  | 25 | 21 |
| 51353030137 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51353030137 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51353030137 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51353030137 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51353030137 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51353030137 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51352551400#1** |  |  | 0 |  |
| **51353093370#1** |  |  | 24 | 9 |
| 51353093370 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51353093370 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51353093370 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51353093370 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51353093370 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51353093370 | Atomaton Run Watch / watch | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 1 |  |
| 51353093370 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51353093370 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51353093370 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51353093370 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51352956895#1** |  |  | 20 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51352956895 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51352956895 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51352956895 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51353025436#1** |  |  | 14 |  |
| 51353025436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51353025436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51353025436 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51353025436 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51353025436 | Atomaton Validate PR / validate | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 1 |  |
| 51353025436 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51353025436 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51353604044#1** |  |  | 0 |  |
| **51352654054#1** |  |  | 0 |  |
| **51354271142#1** |  |  | 0 |  |
| **51352609865#1** |  |  | 71 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 43 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51352609865 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51352609865 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51352609865 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 1 |  |
| 51352609865 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51352609865 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51354929749#1** |  |  | 16 |  |
| 51354929749 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51354929749 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51352423289#1** |  |  | 72 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 54 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51352423289 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51352423289 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51352423289 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 1 |  |
| 51352423289 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51352423289 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51354943050#1** |  |  | 16 |  |
| 51354943050 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51354943050 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51354937195#1** |  |  | 18 |  |
| 51354937195 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51354937195 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51355120545#1** |  |  | 25 | 13 |
| 51355120545 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51355120545 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51355120545 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51355120545 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51355120545 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51355120545 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51355236571#1** |  |  | 25 | 13 |
| 51355236571 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51355236571 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51355236571 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51355236571 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51355236571 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51355236571 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51355284203#1** |  |  | 25 | 11 |
| 51355284203 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51355284203 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51355284203 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 1 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51355284203 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51355284203 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51355284203 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51352885900#1** |  |  | 78 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 54 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51352885900 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51352885900 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51352885900 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 1 |  |
| 51352885900 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51352885900 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51354991987#1** |  |  | 0 |  |
