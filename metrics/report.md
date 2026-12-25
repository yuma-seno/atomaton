# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,828 | 5.2% | 85 | 4,724 | 8 | 9.2 |
| Last 30 days | 5,821 | 4.4% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,655 | 5% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,655 | 5% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,324 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

838 sessions.

**Ran to an end without a report:** 236 of 821 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**903,486,612 tokens** over 1,273 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,258 of 1,273 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 430,987 | 1,565,982 | 4,279,520 | 9,592,390 | 903,486,612 |
| messages per session | 74 | 150 | 283 | 345 | 68,054 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 309 | 36.9% |
| `engineer` | 297 | 35.4% |
| `atomaton` | 186 | 22.2% |
| `architect` | 46 | 5.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,802 | 372 | 131 | 4.2% |
| `read` | 5,425 | 89 | 3 | 1.6% |
| `grep` | 3,171 | 252 | 6 | 7.9% |
| `check_merge_readiness` | 1,052 | 41 | 2 | 3.9% |
| `load_skill` | 708 | 13 | 2 | 1.8% |
| `get_issue_comments` | 698 | 16 | 2 | 2.3% |
| `commit_and_push` | 631 | 61 | 4 | 9.7% |
| `edit` | 603 | 9 | 0 | 1.5% |
| `merge_base_into_branch` | 510 | 63 | 9 | 12.4% |
| `get_issue` | 455 | 5 | 0 | 1.1% |
| `get_pr` | 453 | 9 | 1 | 2% |
| `list_workflow_runs` | 430 | 21 | 1 | 4.9% |
| `create_pr` | 423 | 98 | 2 | 23.2% |
| `get_pr_diff` | 399 | 2 | 0 | 0.5% |
| `get_job_log` | 343 | 6 | 1 | 1.7% |
| `get_workflow_run` | 313 | 9 | 3 | 2.9% |
| `search_issues` | 271 | 0 | 0 | 0% |
| `delegate` | 234 | 1 | 0 | 0.4% |
| `request_close_issue` | 231 | 4 | 0 | 1.7% |
| `get_check_runs` | 224 | 13 | 0 | 5.8% |
| `update_pr` | 206 | 6 | 0 | 2.9% |
| `fetch` | 199 | 13 | 0 | 6.5% |
| `get_branch` | 188 | 4 | 1 | 2.1% |
| `merge_pr` | 161 | 1 | 0 | 0.6% |
| `write` | 138 | 3 | 0 | 2.2% |
| `create_sub_issue` | 121 | 5 | 1 | 4.1% |
| `search_code` | 108 | 0 | 0 | 0% |
| `glob` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 85 | 12 | 1 | 14.1% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `get_issue_family` | 28 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,960 | 67.7% |
| `edit` | 1,584 | 18% |
| `open` | 654 | 7.4% |
| `search` | 393 | 4.5% |
| `verify` | 211 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 433 | 61.2% |
| `conventions` | 202 | 28.5% |
| `invariant-shape` | 27 | 3.8% |
| `testing` | 24 | 3.4% |
| `object-design` | 15 | 2.1% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,161 sessions.

**Ran to an end without a report:** 576 of 2,105 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,242,010,606 tokens** over 2,654 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,629 of 2,654 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 2,790,441 | 9,186,465 | 35,882,108 | 3,242,010,606 |
| messages per session | 85 | 217 | 337 | 598 | 221,717 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 789 | 36.5% |
| `engineer` | 737 | 34.1% |
| `atomaton` | 540 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,325 | 1,059 | 578 | 2.8% |
| `read` | 23,535 | 252 | 20 | 1.1% |
| `grep` | 12,223 | 391 | 26 | 3.2% |
| `edit` | 5,874 | 141 | 1 | 2.4% |
| `load_skill` | 2,017 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,007 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,730 | 17 | 4 | 1% |
| `fetch` | 1,535 | 110 | 1 | 7.2% |
| `commit_and_push` | 1,492 | 122 | 5 | 8.2% |
| `get_pr` | 1,483 | 15 | 4 | 1% |
| `get_issue` | 1,327 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,266 | 52 | 0 | 4.1% |
| `create_pr` | 1,084 | 200 | 3 | 18.5% |
| `get_pr_diff` | 936 | 3 | 0 | 0.3% |
| `write` | 826 | 13 | 0 | 1.6% |
| `get_branch` | 778 | 9 | 1 | 1.2% |
| `request_close_issue` | 677 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 611 | 75 | 9 | 12.3% |
| `search_issues` | 587 | 1 | 0 | 0.2% |
| `merge_pr` | 561 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 457 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `search_code` | 425 | 0 | 2 | 0% |
| `get_job_log` | 371 | 9 | 1 | 2.4% |
| `get_workflow_run` | 339 | 9 | 3 | 2.7% |
| `create_sub_issue` | 327 | 13 | 2 | 4% |
| `delegate` | 307 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `list_prs` | 210 | 0 | 5 | 0% |
| `launch_sub_agent` | 209 | 15 | 1 | 7.2% |
| `delegate_large` | 142 | 3 | 0 | 2.1% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 28 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,433 | 71.6% |
| `edit` | 4,735 | 12.4% |
| `search` | 3,004 | 7.8% |
| `open` | 1,895 | 4.9% |
| `verify` | 1,258 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 989 | 49% |
| `conventions` | 904 | 44.8% |
| `invariant-shape` | 43 | 2.1% |
| `testing` | 24 | 1.2% |
| `web-search` | 16 | 0.8% |
| `object-design` | 15 | 0.7% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,484 sessions.

**Ran to an end without a report:** 638 of 2,415 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,376,455,698 tokens** over 3,063 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,036 of 3,063 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,181,471 | 11,220,302 | 73,718,100 | 4,376,455,698 |
| messages per session | 89 | 232 | 397 | 731 | 275,278 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 924 | 37.2% |
| `engineer` | 844 | 34% |
| `atomaton` | 620 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,902 | 1,231 | 701 | 2.6% |
| `read` | 30,027 | 286 | 20 | 1% |
| `grep` | 17,204 | 503 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,596 | 208 | 1 | 8% |
| `check_merge_readiness` | 2,229 | 51 | 2 | 2.3% |
| `load_skill` | 2,118 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,092 | 17 | 14 | 0.8% |
| `get_pr` | 1,848 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,700 | 132 | 5 | 7.8% |
| `get_issue` | 1,694 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,621 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,266 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,079 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 991 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 789 | 9 | 0 | 1.1% |
| `search_issues` | 721 | 1 | 3 | 0.1% |
| `merge_pr` | 632 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 616 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 457 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `get_job_log` | 371 | 9 | 1 | 2.4% |
| `create_sub_issue` | 349 | 13 | 2 | 3.7% |
| `get_workflow_run` | 339 | 9 | 3 | 2.7% |
| `delegate` | 336 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 235 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_issue_family` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,280 | 73.1% |
| `edit` | 5,408 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,505 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 989 | 42.5% |
| `conventions` | 904 | 38.8% |
| `project/conventions` | 241 | 10.4% |
| `invariant-shape` | 43 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 24 | 1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 15 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,622 sessions.

**Ran to an end without a report:** 638 of 2,415 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 138 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,376,455,698 tokens** over 3,063 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,036 of 3,063 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,181,471 | 11,220,302 | 73,718,100 | 4,376,455,698 |
| messages per session | 85 | 229 | 394 | 731 | 275,912 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 944 | 36% |
| `reviewer` | 937 | 35.7% |
| `atomaton` | 644 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,902 | 1,231 | 701 | 2.6% |
| `read` | 30,027 | 286 | 20 | 1% |
| `grep` | 17,204 | 503 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,596 | 208 | 1 | 8% |
| `check_merge_readiness` | 2,229 | 51 | 2 | 2.3% |
| `load_skill` | 2,118 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,092 | 17 | 14 | 0.8% |
| `get_pr` | 1,848 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,700 | 132 | 5 | 7.8% |
| `get_issue` | 1,694 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,621 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,266 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,079 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 991 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 789 | 9 | 0 | 1.1% |
| `search_issues` | 721 | 1 | 3 | 0.1% |
| `merge_pr` | 632 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 616 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 457 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `get_job_log` | 371 | 9 | 1 | 2.4% |
| `create_sub_issue` | 349 | 13 | 2 | 3.7% |
| `get_workflow_run` | 339 | 9 | 3 | 2.7% |
| `delegate` | 336 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 235 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_issue_family` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,280 | 73.1% |
| `edit` | 5,408 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,505 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 989 | 42.5% |
| `conventions` | 904 | 38.8% |
| `project/conventions` | 241 | 10.4% |
| `invariant-shape` | 43 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 24 | 1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 15 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-25 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-25 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-25 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-25 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-25 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-25 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-25 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 33 | 362 | 11.0 | `pr view` 67, `api graphql` 52, `api repos/:repo/issues/:n/comments` 34, `api repos/:repo/actions/runs` 33, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 33, `api repos/:repo/pulls/:n/files` 33, `api repos/:repo/rules/branches/main` 33, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/request_close_issue` | 9 | 228 | 25.3 | `api graphql` 141, `api repos/:repo/issues/:n/comments` 31, `api repos/:repo/issues/:n` 18, `issue comment` 12, `issue view` 9, `issue close` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1 |
| `atomaton-github-mcp/create_pr` | 9 | 103 | 11.4 | `api repos/:repo/issues/:n/comments` 24, `api graphql` 10, `api repos/:repo/collaborators` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/comments/:n` 8, `api repos/:repo/pulls/:n/files` 8, `issue comment` 8, `pr create` 8, `run list` 8, `workflow run` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/pulls` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/merge_pr` | 6 | 103 | 17.2 | `api graphql` 20, `api repos/:repo/issues/:n/comments` 14, `pr view` 14, `workflow run` 7, `api repos/:repo/actions/runs` 6, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 6, `api repos/:repo/pulls/:n/files` 6, `api repos/:repo/rules/branches/main` 6, `issue comment` 5, `api repos/:repo/issues/:n` 3, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 9 | 75 | 8.3 | `api repos/:repo/issues/:n/comments` 41, `api repos/:repo/issues` 33, `api rate_limit` 1 |
| `atomaton-github-mcp/commit_and_push` | 13 | 55 | 4.2 | `pr list` 13, `api graphql` 10, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/files` 5, `run list` 5, `workflow run` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 1 | 49 | 49.0 | `api graphql` 24, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 5, `issue edit` 2, `label create` 2, `workflow run` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `issue comment` 1 |
| `atomaton-github-mcp/get_issue_comments` | 10 | 40 | 4.0 | `api graphql` 30, `issue view` 10 |
| `atomaton-github-mcp/get_job_log` | 35 | 35 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 35 |
| `atomaton-github-mcp/get_issue` | 8 | 33 | 4.1 | `api graphql` 25, `issue view` 8 |
| `atomaton-github-mcp/get_workflow_run` | 15 | 30 | 2.0 | `api repos/:repo/actions/runs/:n` 15, `api repos/:repo/actions/runs/:n/jobs` 15 |
| `atomaton-github-mcp/merge_base_into_branch` | 5 | 26 | 5.2 | `pr view` 5, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/pulls/:n/files` 4, `pr list` 4, `run list` 4, `workflow run` 4, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/update_pr` | 5 | 25 | 5.0 | `api repos/:repo/collaborators` 5, `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `pr edit` 5, `pr view` 5 |
| `atomaton-github-mcp/get_pr` | 22 | 22 | 1.0 | `pr view` 22 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_pr_diff` | 13 | 13 | 1.0 | `api repos/:repo/pulls/:n` 13 |
| `atomaton-github-mcp/list_workflow_runs` | 12 | 12 | 1.0 | `api repos/:repo/actions/runs` 6, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_branch` | 7 | 7 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/get_check_runs` | 6 | 6 | 1.0 | `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 314 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 176 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 86 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 21 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 2 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 2 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 847 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 301 |
| Atomaton Patrol | `api graphql` | 248 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 116 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 50 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `pr view` | 11 |
| Atomaton Patrol | `run list` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/7cab049bedc5fcc794c22a132c1530acc341e9bb/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0d4d5e67c0f709b0304d3eb2198c3a63d4d95237/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/91841029a0de47b13763af2c98481eb313409304/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c75155103069871a5a268d200665ec051941f639/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Runner** | (all) | 662 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 210 |
| Atomaton Runner | `api graphql` | 183 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 62 |
| Atomaton Runner | `run list` | 39 |
| Atomaton Runner | `pr view` | 25 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 12 |
| Atomaton Runner | `api rate_limit` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2055` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Validate PR** | (all) | 236 |
| Atomaton Validate PR | `pr view` | 35 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Validate PR | `release download` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 11 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/91841029a0de47b13763af2c98481eb313409304/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...08e232e304633f4f7082ad59d6da4320b2ef7050` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/a09763b2f27d0b16ee729b9faff27f07f8d5bcfd...4194f3c08b2909beef5c094cbc4c06f0167df787` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5a05196d56006790a3ac674a66511ff9499e6e4f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7cab049bedc5fcc794c22a132c1530acc341e9bb/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/ee514c09ac4ab723deddefa636085742d0211251...5a05196d56006790a3ac674a66511ff9499e6e4f` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `api graphql` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...4194f3c08b2909beef5c094cbc4c06f0167df787` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...8e92ae973347d5679038af8e7f60671445e217aa` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Merge Queue** | (all) | 161 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Merge Queue | `pr view` | 25 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 8 |
| Atomaton Merge Queue | `api graphql` | 7 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 7 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Merge Queue | `issue comment` | 6 |
| Atomaton Merge Queue | `workflow run` | 6 |
| Atomaton Merge Queue | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/statuses` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/7cab049bedc5fcc794c22a132c1530acc341e9bb/statuses` | 3 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...08e232e304633f4f7082ad59d6da4320b2ef7050` | 3 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 3 |
| Atomaton Merge Queue | `run list` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/7cab049bedc5fcc794c22a132c1530acc341e9bb/check-runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...7cab049bedc5fcc794c22a132c1530acc341e9bb` | 2 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 2 |
| Atomaton Merge Queue | `pr merge` | 2 |
| Atomaton Merge Queue | `workflow view` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/91841029a0de47b13763af2c98481eb313409304/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/08e232e304633f4f7082ad59d6da4320b2ef7050...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/4194f3c08b2909beef5c094cbc4c06f0167df787...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...4194f3c08b2909beef5c094cbc4c06f0167df787` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...91841029a0de47b13763af2c98481eb313409304` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2332` | 1 |
| Atomaton Merge Queue | `api repos/:repo/statuses/08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |
| Atomaton Merge Queue | `api repos/:repo/statuses/5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |
| **Atomaton Check** | (all) | 42 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4194f3c08b2909beef5c094cbc4c06f0167df787/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7cab049bedc5fcc794c22a132c1530acc341e9bb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/91841029a0de47b13763af2c98481eb313409304/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 36 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton PR Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/4194f3c08b2909beef5c094cbc4c06f0167df787` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 14 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 7 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Deploy | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...ee514c09ac4ab723deddefa636085742d0211251` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...a09763b2f27d0b16ee729b9faff27f07f8d5bcfd` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 2019 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 08:00 | 18 | 876 | 216 | Atomaton Validate PR: 92, Atomaton Patrol: 495, Atomaton Deploy: 11, Atomaton Check: 14, Atomaton PR Closed: 9, Atomaton Manual Comment: 103, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Sub-Issue Closed: 40, Atomaton Entry: 89 |
| 2026-12-25 09:00 | 13 | 916 | 252 | Atomaton Patrol: 499, Atomaton Validate PR: 79, Atomaton Check: 14, Atomaton Runner: 322, Atomaton New Release: 2 |
| 2026-12-25 10:00 | 33 | 3062 | 1436 | Atomaton Manual Comment: 204, Atomaton Validate PR: 120, Atomaton Check: 25, Atomaton Patrol: 594, Atomaton Sub-Issue Closed: 1472, Atomaton Entry: 155, Atomaton Runner: 490, Atomaton New Release: 2 |
| 2026-12-25 11:00 | 49 | 2764 | 633 | Atomaton Validate PR: 344, Atomaton PR Closed: 24, Atomaton Runner: 1222, Atomaton Deploy: 10, Atomaton Check: 49, Atomaton Deploy Entry: 1, Atomaton Entry: 108, Atomaton Patrol: 820, Atomaton Merge Queue: 170, Atomaton New Release: 2, Atomaton Manual Comment: 14 |
| 2026-12-25 12:00 | 44 | 1656 | 385 | Atomaton Merge Queue: 168, Atomaton Validate PR: 234, Atomaton Patrol: 797, Atomaton Check: 49, Atomaton Runner: 337, Atomaton Update: 18, Atomaton Deploy: 14, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton PR Closed: 36 |
| 2026-12-25 13:00 | 7 | 559 | 53 | Atomaton Validate PR: 38, Atomaton Merge Queue: 25, Atomaton Patrol: 50, Atomaton Check: 0, Atomaton Runner: 446 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 08:00 | 4824 / 5000 | 4913 / 5000 | 30 / 30 | 10 / 10 | 4945 / 5000 | 4955 / 5000 |
| 2026-12-25 09:00 | 4896 / 5000 | 4922 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 10:00 | 4722 / 5000 | 4788 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 11:00 | 4605 / 5000 | 4703 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 12:00 | 4659 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | 5000 / 5000 | 4969 / 5000 |
| 2026-12-25 13:00 | 4572 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51786682098#1** |  |  | 0 | 0 |  |  |
| **51786700298#1** |  |  | 18 | 1 |  |  |
| 51786700298 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51786700298 | Atomaton Validate PR / machinery | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 2 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51786700298 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51786754387#1** |  |  | 9 | 1 |  |  |
| 51786754387 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 2 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51786754387 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51786741433#1** |  |  | 8 | 1 |  |  |
| 51786741433 | Atomaton Validate PR / validate | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 2 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51786741433 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51786971109#1** |  |  | 6 | 0 |  |  |
| 51786971109 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51786971109 | Atomaton Check / signal-validation | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 1 |  |  |  |
| 51786971109 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51786971109 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51786971109 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51786971109 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51787036268#1** |  |  | 7 | 0 |  |  |
| 51787036268 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51787036268 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51787036268 | Atomaton Check / signal-validation | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 1 |  |  |  |
| 51787036268 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51787036268 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51787036268 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51787036268 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51787042775#1** |  |  | 7 | 0 |  |  |
| 51787042775 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51787042775 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51788368840#1** |  |  | 30 | 3 |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 2 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/statuses` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/check-runs` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/8e92ae973347d5679038af8e7f60671445e217aa/statuses` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...8e92ae973347d5679038af8e7f60671445e217aa` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `issue comment` | 1 |  |  |  |
| 51788368840 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| **51788424351#1** |  |  | 33 | 7 |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 3 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51788424351 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51788668762#1** |  |  | 15 | 1 |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/statuses` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51788668762 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51788744681#1** |  |  | 36 | 2 |  |  |
| 51788744681 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51788744681 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 10 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51788744681 | Atomaton PR Closed / resolve-parent | `api graphql` | 2 |  |  |  |
| 51788744681 | Atomaton PR Closed / notify-parent | `issue comment` | 1 |  |  |  |
| **51788745436#1** |  |  | 1 | 0 |  |  |
| 51788745436 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51788769178#1** |  |  | 4 | 0 |  |  |
| 51788769178 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...ee514c09ac4ab723deddefa636085742d0211251` | 1 |  |  |  |
| 51788769178 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51788769178 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51788769178 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51788692074#1** |  |  | 24 | 4 |  |  |
| 51788692074 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51788692074 | Atomaton Validate PR / machinery | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 2 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/compare/70f2061f4cb19c6621ad7b775e261cad6d400bb5...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51788692074 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51781327444#1** |  |  | 297 | 30 | 23 | 24 |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 138 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api graphql` | 38 |  |  |  |
| 51781327444 | Atomaton Runner / run | `pr view` | 21 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51781327444 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 8 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 6 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` | 6 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` | 4 |  |  |  |
| 51781327444 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51781327444 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51781327444 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51789077114#1** |  |  | 25 | 2 |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/statuses` | 2 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/commits/08e232e304633f4f7082ad59d6da4320b2ef7050/check-runs` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/compare/08e232e304633f4f7082ad59d6da4320b2ef7050...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...08e232e304633f4f7082ad59d6da4320b2ef7050` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `api repos/:repo/statuses/5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51789077114 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51789142959#1** |  |  | 18 | 1 |  |  |
| 51789142959 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51789142959 | Atomaton Validate PR / machinery | `api repos/:repo/compare/ee514c09ac4ab723deddefa636085742d0211251...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `api repos/:repo/commits/5a05196d56006790a3ac674a66511ff9499e6e4f/check-runs` | 2 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `api repos/:repo/compare/ee514c09ac4ab723deddefa636085742d0211251...5a05196d56006790a3ac674a66511ff9499e6e4f` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51789142959 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51789487615#1** |  |  | 0 | 0 |  |  |
| **51788787048#1** |  |  | 149 | 16 | 73 | 53 |
| 51788787048 | Atomaton Runner / run | `api graphql` | 67 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51788787048 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` | 2 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51788787048 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51788787048 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2055` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51788787048 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51789974847#1** |  |  | 50 | 0 | 54 | 1 |
| 51789974847 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51789974847 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 43 |  |  |  |
| 51789974847 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51789974847 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51789974847 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
