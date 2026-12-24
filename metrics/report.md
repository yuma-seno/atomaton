# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,432 | 2.7% | 48 | 4,724 | 7 | 8.3 |
| Last 30 days | 5,043 | 3.5% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,877 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,877 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,627 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 32 |

## Last 7 days

861 sessions.

**Ran to an end without a report:** 207 of 846 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**783,783,920 tokens** over 1,301 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,278 of 1,301 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,863 | 1,338,269 | 3,466,667 | 9,592,390 | 783,783,920 |
| messages per session | 54 | 146 | 283 | 345 | 61,326 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 297 | 34.5% |
| `reviewer` | 291 | 33.8% |
| `atomaton` | 204 | 23.7% |
| `architect` | 69 | 8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,145 | 366 | 131 | 4.5% |
| `read` | 4,456 | 100 | 3 | 2.2% |
| `grep` | 2,864 | 234 | 7 | 8.2% |
| `check_merge_readiness` | 965 | 41 | 2 | 4.2% |
| `edit` | 710 | 16 | 0 | 2.3% |
| `get_issue_comments` | 628 | 16 | 2 | 2.5% |
| `commit_and_push` | 602 | 64 | 4 | 10.6% |
| `load_skill` | 589 | 14 | 1 | 2.4% |
| `create_pr` | 479 | 132 | 2 | 27.6% |
| `merge_base_into_branch` | 431 | 62 | 9 | 14.4% |
| `get_issue` | 429 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 396 | 19 | 1 | 4.8% |
| `get_pr` | 367 | 8 | 1 | 2.2% |
| `get_pr_diff` | 351 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 267 | 9 | 3 | 3.4% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 245 | 7 | 1 | 2.9% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 205 | 12 | 0 | 5.9% |
| `merge_pr` | 198 | 2 | 0 | 1% |
| `fetch` | 181 | 9 | 0 | 5% |
| `get_branch` | 180 | 5 | 1 | 2.8% |
| `update_pr` | 159 | 6 | 0 | 3.8% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `search_code` | 146 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_large` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list_prs` | 68 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,520 | 67.8% |
| `edit` | 1,376 | 16.9% |
| `open` | 629 | 7.7% |
| `search` | 410 | 5% |
| `verify` | 210 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 372 | 63.2% |
| `conventions` | 184 | 31.2% |
| `invariant-shape` | 23 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,015 sessions.

**Ran to an end without a report:** 535 of 1,961 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,041,498,386 tokens** over 2,456 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,431 of 2,456 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 2,819,192 | 9,293,897 | 35,882,108 | 3,041,498,386 |
| messages per session | 83 | 222 | 338 | 598 | 207,515 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 713 | 35.4% |
| `engineer` | 684 | 33.9% |
| `atomaton` | 524 | 26% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,773 | 1,016 | 563 | 2.8% |
| `read` | 22,107 | 249 | 20 | 1.1% |
| `grep` | 11,537 | 343 | 26 | 3% |
| `edit` | 5,849 | 141 | 1 | 2.4% |
| `load_skill` | 1,849 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,824 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,646 | 17 | 4 | 1% |
| `fetch` | 1,498 | 105 | 1 | 7% |
| `commit_and_push` | 1,386 | 121 | 5 | 8.7% |
| `get_pr` | 1,371 | 14 | 4 | 1% |
| `get_issue` | 1,274 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,233 | 51 | 0 | 4.1% |
| `create_pr` | 1,034 | 197 | 3 | 19.1% |
| `get_pr_diff` | 865 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 754 | 9 | 1 | 1.2% |
| `request_close_issue` | 643 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 552 | 1 | 0 | 0.2% |
| `merge_pr` | 542 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 524 | 74 | 9 | 14.1% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 396 | 19 | 1 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 269 | 9 | 3 | 3.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 187 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 122 | 3 | 0 | 2.5% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 70 | 23 | 0 | 32.9% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,421 | 71.8% |
| `edit` | 4,370 | 11.9% |
| `search` | 2,954 | 8% |
| `open` | 1,803 | 4.9% |
| `verify` | 1,225 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 901 | 48.7% |
| `conventions` | 867 | 46.9% |
| `invariant-shape` | 39 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,338 sessions.

**Ran to an end without a report:** 597 of 2,271 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,175,943,478 tokens** over 2,865 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,838 of 2,865 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,239,698 | 11,486,057 | 73,718,100 | 4,175,943,478 |
| messages per session | 88 | 235 | 398 | 731 | 261,076 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 848 | 36.3% |
| `engineer` | 791 | 33.8% |
| `atomaton` | 604 | 25.8% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,350 | 1,188 | 686 | 2.6% |
| `read` | 28,599 | 283 | 20 | 1% |
| `grep` | 16,518 | 455 | 46 | 2.8% |
| `edit` | 8,082 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,046 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,008 | 17 | 14 | 0.8% |
| `load_skill` | 1,950 | 24 | 3 | 1.2% |
| `get_pr` | 1,736 | 23 | 4 | 1.3% |
| `get_issue` | 1,641 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,594 | 131 | 5 | 8.2% |
| `get_check_runs` | 1,588 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,216 | 255 | 3 | 21% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,008 | 6 | 0 | 0.6% |
| `get_branch` | 967 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 755 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 529 | 74 | 9 | 14% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 396 | 19 | 1 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 269 | 9 | 3 | 3.3% |
| `list_prs` | 255 | 0 | 5 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 130 | 3 | 0 | 2.3% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 86 | 30 | 0 | 34.9% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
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
| `get_issue_family` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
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
| `other` | 33,268 | 73.4% |
| `edit` | 5,043 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,076 | 4.6% |
| `verify` | 1,472 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 901 | 41.7% |
| `conventions` | 867 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 39 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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

2,467 sessions.

**Ran to an end without a report:** 597 of 2,271 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,175,943,478 tokens** over 2,865 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,838 of 2,865 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,239,698 | 11,486,057 | 73,718,100 | 4,175,943,478 |
| messages per session | 83 | 232 | 397 | 731 | 261,643 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 884 | 35.8% |
| `reviewer` | 859 | 34.8% |
| `atomaton` | 628 | 25.5% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,350 | 1,188 | 686 | 2.6% |
| `read` | 28,599 | 283 | 20 | 1% |
| `grep` | 16,518 | 455 | 46 | 2.8% |
| `edit` | 8,082 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,046 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,008 | 17 | 14 | 0.8% |
| `load_skill` | 1,950 | 24 | 3 | 1.2% |
| `get_pr` | 1,736 | 23 | 4 | 1.3% |
| `get_issue` | 1,641 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,594 | 131 | 5 | 8.2% |
| `get_check_runs` | 1,588 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,216 | 255 | 3 | 21% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,008 | 6 | 0 | 0.6% |
| `get_branch` | 967 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 755 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 529 | 74 | 9 | 14% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 396 | 19 | 1 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 269 | 9 | 3 | 3.3% |
| `list_prs` | 255 | 0 | 5 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 130 | 3 | 0 | 2.3% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 86 | 30 | 0 | 34.9% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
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
| `get_issue_family` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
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
| `other` | 33,268 | 73.4% |
| `edit` | 5,043 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,076 | 4.6% |
| `verify` | 1,472 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 901 | 41.7% |
| `conventions` | 867 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 39 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Check** | (all) | 4578 |
| Atomaton Check | `run list` | 1660 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1138 |
| Atomaton Check | `api graphql` | 397 |
| Atomaton Check | `api repos/:repo/issues/:n` | 291 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 242 |
| Atomaton Check | `issue list` | 231 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 88 |
| Atomaton Check | `pr list` | 88 |
| Atomaton Check | `api repos/:repo/collaborators` | 77 |
| Atomaton Check | `issue create` | 77 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Check | `workflow run` | 33 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 22 |
| Atomaton Check | `pr view` | 21 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 12 |
| Atomaton Check | `issue comment` | 12 |
| Atomaton Check | `api rate_limit` | 11 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 11 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Check | `api user` | 11 |
| Atomaton Check | `issue close` | 11 |
| Atomaton Check | `release download` | 11 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Check | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b67622fb46f83dfbaf8048c77a2059cc014fefec/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |
| Atomaton Check | `issue edit` | 1 |
| Atomaton Check | `label create` | 1 |
| **Atomaton Runner** | (all) | 1974 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 432 |
| Atomaton Runner | `api graphql` | 339 |
| Atomaton Runner | `run list` | 254 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 218 |
| Atomaton Runner | `pr view` | 130 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 57 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 55 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 55 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 44 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 37 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 31 |
| Atomaton Runner | `api rate_limit` | 30 |
| Atomaton Runner | `pr list` | 29 |
| Atomaton Runner | `workflow run` | 22 |
| Atomaton Runner | `api repos/:repo/collaborators` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 14 |
| Atomaton Runner | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Runner | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...d04b06dc7f5851dbf797f3793865ca79cc136af5` | 7 |
| Atomaton Runner | `issue view` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...0abf6e571d64826a152cd9cb9152391af58b35eb` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...5f25b82d4caddc648ecd9939dcac063784fafb10` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...a378745129143a49d8d97452c09cea3d2303d038` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cac599aa269d00f57f5fd138aa1b7859ce42dd40` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/release/v0.45.33/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...69b57c88a7695363ed5c3d2817d524ea38b77083` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f3c3c30cecdc5f24e381fbdfda35292592cffe93` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2264` | 2 |
| Atomaton Runner | `workflow view` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/release.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2255` | 1 |
| Atomaton Runner | `api repos/:repo/commits/3103330bb7830d12a870e883523ae114808bddc4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...3103330bb7830d12a870e883523ae114808bddc4` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2255` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2255` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `issue list` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 894 |
| Atomaton Manual Comment | `api graphql` | 284 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 210 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 113 |
| Atomaton Manual Comment | `run list` | 112 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 27 |
| Atomaton Manual Comment | `api rate_limit` | 14 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Manual Comment | `label create` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `issue view` | 10 |
| Atomaton Manual Comment | `pr list` | 9 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2255` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1866` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 772 |
| Atomaton Patrol | `api graphql` | 239 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 221 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 132 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 52 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 43 |
| Atomaton Patrol | `pr view` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...cac599aa269d00f57f5fd138aa1b7859ce42dd40` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 438 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Validate PR | `run list` | 48 |
| Atomaton Validate PR | `api graphql` | 47 |
| Atomaton Validate PR | `pr view` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 39 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `release download` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Entry** | (all) | 103 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Entry | `api graphql` | 26 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 20 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 1 |
| Atomaton Entry | `api repos/:repo/issues` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 53 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 26 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Deploy** | (all) | 15 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 7 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Deploy | `api repos/:repo/compare/7d8edf113108bf9d79b8693624780f758434f235...e126548cd40935f9bd939614bde7303e86fe68a6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/e126548cd40935f9bd939614bde7303e86fe68a6...190d0c447b7686e59efa08e82a1b5bb1e2dc0699` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...e126548cd40935f9bd939614bde7303e86fe68a6` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 8 |
| Atomaton Run Watch | `api graphql` | 3 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 8867 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 21 | 2071 | 57 | Atomaton Validate PR: 190, Atomaton Manual Comment: 91, Atomaton Entry: 3, Atomaton PR Closed: 46, Atomaton Check: 1655, Atomaton Deploy Entry: 1, Atomaton Deploy: 4, Atomaton Patrol: 81 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51513530345#1** |  |  | 98 | 22 | 38 | 23 |
| 51513530345 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51513530345 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51513530345 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api graphql` | 28 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `issue view` | 2 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51513530345 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51513439437#1** |  |  | 34 | 3 |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 3 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51513439437 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51513615354#1** |  |  | 415 | 0 |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 108 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51513615354 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51513615354 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51513615354 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51511560516#1** |  |  | 121 | 25 | 178 | 79 |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 35 |  |  |  |
| 51511560516 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51511560516 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 3 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51511560516 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/compare/main...f3c3c30cecdc5f24e381fbdfda35292592cffe93` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 1 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51511560516 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51513605820#1** |  |  | 0 | 0 |  |  |
| **51513645692#1** |  |  | 7 | 1 |  |  |
| 51513645692 | Atomaton Validate PR / validate | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 2 |  |  |  |
| 51513645692 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51513645692 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51513645692 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51513645692 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51513645692 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51514118535#1** |  |  | 36 | 7 |  |  |
| 51514118535 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 2 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51514118535 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51514266999#1** |  |  | 2 | 0 |  |  |
| 51514266999 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51514266999 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51514430520#1** |  |  | 36 | 7 |  |  |
| 51514430520 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 2 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51514430520 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51514568412#1** |  |  | 3 | 0 |  |  |
| 51514568412 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51514568412 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51514613200#1** |  |  | 26 | 5 |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 2 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |  |  |  |
| 51514613200 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51514837302#1** |  |  | 24 | 2 |  |  |
| 51514837302 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51514837302 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51514837302 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51514837302 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51514837302 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51514837302 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51514837810#1** |  |  | 1 | 0 |  |  |
| 51514837810 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51514894586#1** |  |  | 4 | 0 |  |  |
| 51514894586 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/e126548cd40935f9bd939614bde7303e86fe68a6...190d0c447b7686e59efa08e82a1b5bb1e2dc0699` | 1 |  |  |  |
| 51514894586 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51514894586 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51514894586 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51515140916#1** |  |  | 81 | 0 | 102 | 11 |
| 51515140916 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 72 |  |  |  |
| 51515140916 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51515140916 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51515140916 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51515140916 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51515357583#1** |  |  | 22 | 2 |  |  |
| 51515357583 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51515357583 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51515357583 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51515357583 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51515357583 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51515357583 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51515164345#1** |  |  | 8 | 1 |  |  |
| 51515164345 | Atomaton Validate PR / validate | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 2 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51515164345 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51515258357#1** |  |  | 16 | 3 |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515258357 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| **51515596536#1** |  |  | 13 | 4 |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51515596536 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51515591137#1** |  |  | 14 | 1 |  |  |
| 51515591137 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 2 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51515591137 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
