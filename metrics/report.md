# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,518 | 2.8% | 53 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,164 | 3.5% | 96 | 5,108 | 9 | 10.0 |
| Last year | 5,998 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,998 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,743 |
| `failed` | 183 |
| `stopped` | 39 |
| `context_limit` | 33 |

## Last 7 days

868 sessions.

**Ran to an end without a report:** 212 of 853 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**802,374,890 tokens** over 1,315 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,292 of 1,315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 369,957 | 1,338,740 | 3,525,719 | 9,592,390 | 802,374,890 |
| messages per session | 55 | 150 | 283 | 345 | 62,741 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 300 | 34.6% |
| `reviewer` | 296 | 34.1% |
| `atomaton` | 203 | 23.4% |
| `architect` | 69 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,265 | 366 | 132 | 4.4% |
| `read` | 4,606 | 100 | 3 | 2.2% |
| `grep` | 2,911 | 236 | 7 | 8.1% |
| `check_merge_readiness` | 1,003 | 41 | 2 | 4.1% |
| `edit` | 705 | 16 | 0 | 2.3% |
| `get_issue_comments` | 636 | 16 | 2 | 2.5% |
| `commit_and_push` | 612 | 65 | 4 | 10.6% |
| `load_skill` | 607 | 13 | 1 | 2.1% |
| `create_pr` | 479 | 129 | 2 | 26.9% |
| `merge_base_into_branch` | 463 | 61 | 9 | 13.2% |
| `get_issue` | 439 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 409 | 20 | 1 | 4.9% |
| `get_pr` | 392 | 9 | 1 | 2.3% |
| `get_pr_diff` | 367 | 2 | 0 | 0.5% |
| `search_issues` | 281 | 0 | 0 | 0% |
| `get_workflow_run` | 273 | 9 | 3 | 3.3% |
| `request_close_issue` | 256 | 4 | 0 | 1.6% |
| `get_job_log` | 248 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 210 | 13 | 0 | 6.2% |
| `merge_pr` | 196 | 2 | 0 | 1% |
| `get_branch` | 189 | 5 | 1 | 2.6% |
| `fetch` | 174 | 9 | 0 | 5.2% |
| `update_pr` | 164 | 6 | 0 | 3.7% |
| `write` | 154 | 3 | 0 | 1.9% |
| `search_code` | 147 | 0 | 0 | 0% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `list_prs` | 74 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 5,621 | 68% |
| `edit` | 1,400 | 16.9% |
| `open` | 631 | 7.6% |
| `search` | 400 | 4.8% |
| `verify` | 213 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 383 | 63.1% |
| `conventions` | 191 | 31.5% |
| `invariant-shape` | 23 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,035 sessions.

**Ran to an end without a report:** 541 of 1,981 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,067,754,824 tokens** over 2,496 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,471 of 2,496 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,646 | 2,801,899 | 9,293,897 | 35,882,108 | 3,067,754,824 |
| messages per session | 83 | 222 | 338 | 598 | 209,693 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 724 | 35.6% |
| `engineer` | 692 | 34% |
| `atomaton` | 525 | 25.8% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,021 | 1,019 | 565 | 2.8% |
| `read` | 22,295 | 250 | 20 | 1.1% |
| `grep` | 11,617 | 348 | 26 | 3% |
| `edit` | 5,853 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,877 | 51 | 2 | 2.7% |
| `load_skill` | 1,869 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,655 | 17 | 4 | 1% |
| `fetch` | 1,501 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,406 | 122 | 5 | 8.7% |
| `get_pr` | 1,397 | 15 | 4 | 1.1% |
| `get_issue` | 1,286 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,240 | 52 | 0 | 4.2% |
| `create_pr` | 1,044 | 197 | 3 | 18.9% |
| `get_pr_diff` | 884 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 763 | 9 | 1 | 1.2% |
| `request_close_issue` | 649 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `merge_base_into_branch` | 557 | 73 | 9 | 13.1% |
| `search_issues` | 554 | 1 | 0 | 0.2% |
| `merge_pr` | 545 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 419 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 193 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `delegate_readonly_large` | 108 | 0 | 0 | 0% |
| `sync_branch` | 71 | 23 | 0 | 32.4% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 26,597 | 71.8% |
| `edit` | 4,415 | 11.9% |
| `search` | 2,959 | 8% |
| `open` | 1,818 | 4.9% |
| `verify` | 1,232 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 48.8% |
| `conventions` | 876 | 46.9% |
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

2,358 sessions.

**Ran to an end without a report:** 603 of 2,291 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,202,199,916 tokens** over 2,905 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,878 of 2,905 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,202,052 | 11,424,370 | 73,718,100 | 4,202,199,916 |
| messages per session | 88 | 235 | 398 | 731 | 263,254 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 859 | 36.4% |
| `engineer` | 799 | 33.9% |
| `atomaton` | 605 | 25.7% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,598 | 1,191 | 688 | 2.6% |
| `read` | 28,787 | 284 | 20 | 1% |
| `grep` | 16,598 | 460 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,099 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,017 | 17 | 14 | 0.8% |
| `load_skill` | 1,970 | 23 | 3 | 1.2% |
| `get_pr` | 1,762 | 24 | 4 | 1.4% |
| `get_issue` | 1,653 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,614 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,595 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,226 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,027 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 976 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 761 | 9 | 0 | 1.2% |
| `search_issues` | 688 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 562 | 73 | 9 | 13% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 115 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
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
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 33,444 | 73.3% |
| `edit` | 5,088 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 41.8% |
| `conventions` | 876 | 40.2% |
| `project/conventions` | 241 | 11.1% |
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

2,488 sessions.

**Ran to an end without a report:** 603 of 2,291 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,202,199,916 tokens** over 2,905 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,878 of 2,905 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,202,052 | 11,424,370 | 73,718,100 | 4,202,199,916 |
| messages per session | 83 | 232 | 397 | 731 | 263,847 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 892 | 35.9% |
| `reviewer` | 871 | 35% |
| `atomaton` | 629 | 25.3% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,598 | 1,191 | 688 | 2.6% |
| `read` | 28,787 | 284 | 20 | 1% |
| `grep` | 16,598 | 460 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,099 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,017 | 17 | 14 | 0.8% |
| `load_skill` | 1,970 | 23 | 3 | 1.2% |
| `get_pr` | 1,762 | 24 | 4 | 1.4% |
| `get_issue` | 1,653 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,614 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,595 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,226 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,027 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 976 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 761 | 9 | 0 | 1.2% |
| `search_issues` | 688 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 562 | 73 | 9 | 13% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 115 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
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
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 33,444 | 73.3% |
| `edit` | 5,088 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 41.8% |
| `conventions` | 876 | 40.2% |
| `project/conventions` | 241 | 11.1% |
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
| **Atomaton Check** | (all) | 5456 |
| Atomaton Check | `run list` | 1962 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1414 |
| Atomaton Check | `api graphql` | 455 |
| Atomaton Check | `api repos/:repo/issues/:n` | 338 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 286 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 106 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 39 |
| Atomaton Check | `workflow run` | 38 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `pr view` | 26 |
| Atomaton Check | `api rate_limit` | 13 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `api user` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `issue comment` | 13 |
| Atomaton Check | `release download` | 13 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 12 |
| Atomaton Check | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3d80345d2c8cc54719188748499d0a6b19c4418b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2722 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 632 |
| Atomaton Runner | `api graphql` | 391 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 321 |
| Atomaton Runner | `run list` | 318 |
| Atomaton Runner | `pr view` | 207 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 86 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 74 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 73 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 70 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 52 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 50 |
| Atomaton Runner | `api rate_limit` | 44 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 44 |
| Atomaton Runner | `pr list` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 32 |
| Atomaton Runner | `workflow run` | 27 |
| Atomaton Runner | `api repos/:repo/collaborators` | 24 |
| Atomaton Runner | `issue view` | 13 |
| Atomaton Runner | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...c88ab2c017d69dfe634987851a0872b6d5505871` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...ffedfbae66ab7fa39450578f2d4194429d016704` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 7 |
| Atomaton Runner | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...12a331c34b5514f3d2e4910369bfec2a93f99ffd` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...1cdae8cdc192dc8924948cc5890c8c87fad3ce29` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...32a4bbfe73440452d29c4383689d27a258af5604` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...99ba78f0d4b94c83b613d51f4a3cc66cb90bf333` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ce7c37be38a49bcaed59eae698b4af67df72c144` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/branches/main` | 3 |
| Atomaton Runner | `api repos/:repo/commits/2a40b575380058193597c350ad4dacaefc3b979b/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/3d80345d2c8cc54719188748499d0a6b19c4418b/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0826d93368d893b97c4ae9c8b92779724f950d56` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cad3928ca55ced0f9517903a2bf19a5bf45ba039` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2065` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2a40b575380058193597c350ad4dacaefc3b979b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3d80345d2c8cc54719188748499d0a6b19c4418b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2274` | 1 |
| Atomaton Runner | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2065/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/main/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...c0d356a081a48c2a29067455d95768fc2a9ac0c1` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 1422 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 451 |
| Atomaton Patrol | `api graphql` | 404 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 207 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 100 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 99 |
| Atomaton Patrol | `pr view` | 27 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 15 |
| Atomaton Patrol | `run list` | 14 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `label create` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 518 |
| Atomaton Validate PR | `run list` | 72 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 65 |
| Atomaton Validate PR | `api graphql` | 63 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 45 |
| Atomaton Validate PR | `pr view` | 43 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 30 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 30 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/2a40b575380058193597c350ad4dacaefc3b979b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3d80345d2c8cc54719188748499d0a6b19c4418b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/57c446ae88e40e984b122afc9d47ff7fea85de04/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 96 |
| Atomaton PR Closed | `api graphql` | 41 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 13 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 23 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 11 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Deploy | `api repos/:repo/compare/0f8e6655d42b45075c511989e11b4de7277dfdb9...a9013d6121e65370a3211f3b093203052f8e6af0` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/1413c4f23e4ea7e72aae2f53cae4461f57bcd7b2...0f8e6655d42b45075c511989e11b4de7277dfdb9` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/41968e5589599dd43a0c08002273155e3b8f247f...1413c4f23e4ea7e72aae2f53cae4461f57bcd7b2` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/4e54ebcf7e1b1c0c2fde3fc62d73601ab7f92cdb...41968e5589599dd43a0c08002273155e3b8f247f` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...1413c4f23e4ea7e72aae2f53cae4461f57bcd7b2` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 4 |
| Atomaton Deploy Entry | `workflow run` | 4 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 10243 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 55 | 5391 | 540 | Atomaton Validate PR: 302, Atomaton Runner: 1375, Atomaton Check: 2951, Atomaton Patrol: 691, Atomaton PR Closed: 51, Atomaton Deploy: 16, Atomaton Deploy Entry: 3, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51533452825#1** |  |  | 90 | 13 | -1136 | -532 |
| 51533452825 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51533452825 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 2 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51533452825 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2065/check-runs` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/commits/main/check-runs` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51533452825 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51534574126#1** |  |  | 24 | 2 |  |  |
| 51534574126 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51534574126 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51534574126 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51534574126 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51534574126 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51534574126 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51534574061#1** |  |  | 1 | 0 |  |  |
| 51534574061 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51534598873#1** |  |  | 421 | 0 |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51534598873 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51534598873 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51534598873 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51534598873 | Atomaton Check / signal-validation | `api repos/:repo/commits/3d80345d2c8cc54719188748499d0a6b19c4418b/check-runs` | 1 |  |  |  |
| 51534598873 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51534598873 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51534598873 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51534598873 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51534612552#1** |  |  | 4 | 0 |  |  |
| 51534612552 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/0f8e6655d42b45075c511989e11b4de7277dfdb9...a9013d6121e65370a3211f3b093203052f8e6af0` | 1 |  |  |  |
| 51534612552 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51534612552 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51534612552 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51533896544#1** |  |  | 115 | 26 | -1145 | -548 |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51533896544 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51533896544 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 5 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/compare/main...ffedfbae66ab7fa39450578f2d4194429d016704` | 3 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51533896544 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51533592159#1** |  |  | 131 | 27 | -1086 | -518 |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51533592159 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51533592159 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 6 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/compare/main...99ba78f0d4b94c83b613d51f4a3cc66cb90bf333` | 4 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51533592159 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51533592159 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51533592159 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51534539134#1** |  |  | 70 | 14 | 77 | 35 |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 11 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api graphql` | 8 |  |  |  |
| 51534539134 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51534539134 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 4 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/compare/main...0826d93368d893b97c4ae9c8b92779724f950d56` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51534539134 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51535243931#1** |  |  | 8 | 1 |  |  |
| 51535243931 | Atomaton Validate PR / validate | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 2 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51535243931 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51534642879#1** |  |  | 74 | 13 | 67 | 26 |
| 51534642879 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51534642879 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51534642879 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51535624574#1** |  |  | 421 | 0 |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51535624574 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51535624574 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51535624574 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51535624574 | Atomaton Check / signal-validation | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 1 |  |  |  |
| 51535624574 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51535624574 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51535624574 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51535624574 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51535758117#1** |  |  | 8 | 1 |  |  |
| 51535758117 | Atomaton Validate PR / validate | `api repos/:repo/commits/2a40b575380058193597c350ad4dacaefc3b979b/check-runs` | 2 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51535758117 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51534737409#1** |  |  | 110 | 27 | 75 | 31 |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51534737409 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51534737409 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/commits/2a40b575380058193597c350ad4dacaefc3b979b/check-runs` | 3 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/compare/main...2a40b575380058193597c350ad4dacaefc3b979b` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 1 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51534737409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51536103495#1** |  |  | 0 | 0 |  |  |
| **51535913303#1** |  |  | 7 | 1 |  |  |
| 51535913303 | Atomaton Validate PR / validate | `api repos/:repo/commits/2a40b575380058193597c350ad4dacaefc3b979b/check-runs` | 2 |  |  |  |
| 51535913303 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51535913303 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51535913303 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51535913303 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51535913303 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51536093209#1** |  |  | 8 | 1 |  |  |
| 51536093209 | Atomaton Validate PR / validate | `api repos/:repo/commits/57c446ae88e40e984b122afc9d47ff7fea85de04/check-runs` | 2 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51536093209 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51536361985#1** |  |  | 0 | 0 |  |  |
| **51536331678#1** |  |  | 36 | 7 |  |  |
| 51536331678 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/commits/3d80345d2c8cc54719188748499d0a6b19c4418b/check-runs` | 2 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51536331678 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51537257523#1** |  |  | 68 | 0 | 68 | 5 |
| 51537257523 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51537257523 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51537257523 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 58 |  |  |  |
| 51537257523 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51537257523 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51537257523 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51537158189#1** |  |  | 21 | 3 |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 2 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51537158189 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
