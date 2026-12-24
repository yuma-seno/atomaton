# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,448 | 2.8% | 49 | 4,724 | 7 | 8.3 |
| Last 30 days | 5,072 | 3.6% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,906 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,906 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,653 |
| `failed` | 181 |
| `stopped` | 39 |
| `context_limit` | 33 |

## Last 7 days

864 sessions.

**Ran to an end without a report:** 209 of 849 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**782,653,966 tokens** over 1,296 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,273 of 1,296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 366,186 | 1,338,740 | 3,600,761 | 9,592,390 | 782,653,966 |
| messages per session | 54 | 146 | 283 | 345 | 61,662 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 297 | 34.4% |
| `reviewer` | 293 | 33.9% |
| `atomaton` | 205 | 23.7% |
| `architect` | 69 | 8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,134 | 366 | 133 | 4.5% |
| `read` | 4,524 | 100 | 3 | 2.2% |
| `grep` | 2,882 | 232 | 7 | 8% |
| `check_merge_readiness` | 972 | 41 | 2 | 4.2% |
| `edit` | 703 | 16 | 0 | 2.3% |
| `get_issue_comments` | 631 | 16 | 2 | 2.5% |
| `commit_and_push` | 604 | 66 | 4 | 10.9% |
| `load_skill` | 597 | 13 | 1 | 2.2% |
| `create_pr` | 478 | 130 | 2 | 27.2% |
| `merge_base_into_branch` | 436 | 61 | 9 | 14% |
| `get_issue` | 433 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 405 | 19 | 1 | 4.7% |
| `get_pr` | 372 | 8 | 1 | 2.2% |
| `get_pr_diff` | 353 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 273 | 9 | 3 | 3.3% |
| `request_close_issue` | 254 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 208 | 12 | 0 | 5.8% |
| `merge_pr` | 196 | 2 | 0 | 1% |
| `fetch` | 181 | 9 | 0 | 5% |
| `get_branch` | 181 | 5 | 1 | 2.8% |
| `update_pr` | 158 | 6 | 0 | 3.8% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `search_code` | 147 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list_prs` | 71 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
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
| `other` | 5,518 | 67.8% |
| `edit` | 1,380 | 17% |
| `open` | 621 | 7.6% |
| `search` | 402 | 4.9% |
| `verify` | 213 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 378 | 63.3% |
| `conventions` | 186 | 31.2% |
| `invariant-shape` | 23 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,024 sessions.

**Ran to an end without a report:** 537 of 1,970 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,042,653,424 tokens** over 2,459 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,434 of 2,459 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,819,192 | 9,293,897 | 35,882,108 | 3,042,653,424 |
| messages per session | 83 | 222 | 338 | 598 | 208,190 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 718 | 35.5% |
| `engineer` | 687 | 33.9% |
| `atomaton` | 525 | 25.9% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,827 | 1,017 | 566 | 2.8% |
| `read` | 22,196 | 249 | 20 | 1.1% |
| `grep` | 11,572 | 343 | 26 | 3% |
| `edit` | 5,849 | 141 | 1 | 2.4% |
| `load_skill` | 1,859 | 14 | 3 | 0.8% |
| `check_merge_readiness` | 1,836 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,650 | 17 | 4 | 1% |
| `fetch` | 1,498 | 105 | 1 | 7% |
| `commit_and_push` | 1,393 | 123 | 5 | 8.8% |
| `get_pr` | 1,376 | 14 | 4 | 1% |
| `get_issue` | 1,278 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,236 | 51 | 0 | 4.1% |
| `create_pr` | 1,038 | 197 | 3 | 19% |
| `get_pr_diff` | 868 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 755 | 9 | 1 | 1.2% |
| `request_close_issue` | 645 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 552 | 1 | 0 | 0.2% |
| `merge_pr` | 542 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 529 | 73 | 9 | 13.8% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 418 | 0 | 2 | 0% |
| `list_workflow_runs` | 405 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 275 | 9 | 3 | 3.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 248 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 190 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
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
| `other` | 26,453 | 71.8% |
| `edit` | 4,384 | 11.9% |
| `search` | 2,954 | 8% |
| `open` | 1,807 | 4.9% |
| `verify` | 1,229 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 907 | 48.8% |
| `conventions` | 871 | 46.9% |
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

2,347 sessions.

**Ran to an end without a report:** 599 of 2,280 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,177,098,516 tokens** over 2,868 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,841 of 2,868 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,726 | 3,239,698 | 11,486,057 | 73,718,100 | 4,177,098,516 |
| messages per session | 88 | 235 | 398 | 731 | 261,751 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 853 | 36.3% |
| `engineer` | 794 | 33.8% |
| `atomaton` | 605 | 25.8% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,404 | 1,189 | 689 | 2.6% |
| `read` | 28,688 | 283 | 20 | 1% |
| `grep` | 16,553 | 455 | 46 | 2.7% |
| `edit` | 8,082 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,058 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,012 | 17 | 14 | 0.8% |
| `load_skill` | 1,960 | 23 | 3 | 1.2% |
| `get_pr` | 1,741 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,601 | 133 | 5 | 8.3% |
| `get_check_runs` | 1,591 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,220 | 255 | 3 | 20.9% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,011 | 6 | 0 | 0.6% |
| `get_branch` | 968 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 534 | 73 | 9 | 13.7% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 405 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 275 | 9 | 3 | 3.3% |
| `list_prs` | 258 | 0 | 5 | 0% |
| `get_job_log` | 248 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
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
| `other` | 33,300 | 73.3% |
| `edit` | 5,057 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,080 | 4.6% |
| `verify` | 1,476 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 907 | 41.8% |
| `conventions` | 871 | 40.1% |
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

2,477 sessions.

**Ran to an end without a report:** 599 of 2,280 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,177,098,516 tokens** over 2,868 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,841 of 2,868 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,726 | 3,239,698 | 11,486,057 | 73,718,100 | 4,177,098,516 |
| messages per session | 83 | 232 | 397 | 731 | 262,344 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 887 | 35.8% |
| `reviewer` | 865 | 34.9% |
| `atomaton` | 629 | 25.4% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,404 | 1,189 | 689 | 2.6% |
| `read` | 28,688 | 283 | 20 | 1% |
| `grep` | 16,553 | 455 | 46 | 2.7% |
| `edit` | 8,082 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,058 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,012 | 17 | 14 | 0.8% |
| `load_skill` | 1,960 | 23 | 3 | 1.2% |
| `get_pr` | 1,741 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,601 | 133 | 5 | 8.3% |
| `get_check_runs` | 1,591 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,220 | 255 | 3 | 20.9% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,011 | 6 | 0 | 0.6% |
| `get_branch` | 968 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 534 | 73 | 9 | 13.7% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 405 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 275 | 9 | 3 | 3.3% |
| `list_prs` | 258 | 0 | 5 | 0% |
| `get_job_log` | 248 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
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
| `other` | 33,300 | 73.3% |
| `edit` | 5,057 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,080 | 4.6% |
| `verify` | 1,476 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 907 | 41.8% |
| `conventions` | 871 | 40.1% |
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
| **Atomaton Check** | (all) | 3739 |
| Atomaton Check | `run list` | 1379 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 923 |
| Atomaton Check | `api graphql` | 315 |
| Atomaton Check | `api repos/:repo/issues/:n` | 234 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 198 |
| Atomaton Check | `issue list` | 189 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 73 |
| Atomaton Check | `pr list` | 72 |
| Atomaton Check | `api repos/:repo/collaborators` | 63 |
| Atomaton Check | `issue create` | 63 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Check | `workflow run` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 18 |
| Atomaton Check | `pr view` | 17 |
| Atomaton Check | `api rate_limit` | 9 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 9 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Check | `api user` | 9 |
| Atomaton Check | `issue close` | 9 |
| Atomaton Check | `issue comment` | 9 |
| Atomaton Check | `release download` | 9 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Check | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1189 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 284 |
| Atomaton Runner | `api graphql` | 227 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 160 |
| Atomaton Runner | `run list` | 123 |
| Atomaton Runner | `pr view` | 68 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 39 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `pr list` | 15 |
| Atomaton Runner | `api repos/:repo/collaborators` | 13 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 7 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f3c3c30cecdc5f24e381fbdfda35292592cffe93` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...72c2633600980ca9cf97e11920330bf7679bc738` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4bc0f9086d71a4a6ff74aad58a29cd8245084403` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...196ab363df28cfc087fead001cd1b5f799a9ad25` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1888` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2264` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...69b57c88a7695363ed5c3d2817d524ea38b77083` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2264` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 775 |
| Atomaton Patrol | `api graphql` | 236 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 220 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 141 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 46 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 45 |
| Atomaton Patrol | `pr view` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0` | 1 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 577 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 75 |
| Atomaton Validate PR | `pr view` | 65 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 59 |
| Atomaton Validate PR | `api graphql` | 55 |
| Atomaton Validate PR | `run list` | 36 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 34 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Validate PR | `workflow run` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `release download` | 17 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...196ab363df28cfc087fead001cd1b5f799a9ad25` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...484e13b17d5b7036eaf4f726ad555336dcde3784` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bd3480c3668f1153cdabc0232a1403be77453e7e` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 310 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 108 |
| Atomaton Manual Comment | `api graphql` | 90 |
| Atomaton Manual Comment | `run list` | 34 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 31 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `issue view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Entry** | (all) | 124 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 57 |
| Atomaton Entry | `api graphql` | 18 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 17 |
| Atomaton Entry | `run list` | 9 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Entry | `issue comment` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr create` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 75 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton PR Closed | `api graphql` | 18 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 14 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/190d0c447b7686e59efa08e82a1b5bb1e2dc0699...aee3133b4087e3432101339d65dad54d9b02b620` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bdf9c1e151c21c2fb1d0670699cd91f854b745ef` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/e126548cd40935f9bd939614bde7303e86fe68a6...190d0c447b7686e59efa08e82a1b5bb1e2dc0699` | 1 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 6825 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 77 | 6704 | 547 | Atomaton Validate PR: 577, Atomaton Manual Comment: 310, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 3739, Atomaton Deploy Entry: 3, Atomaton Deploy: 12, Atomaton Patrol: 775, Atomaton Runner: 1068, Atomaton Update: 18, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51517887243#1** |  |  | 116 | 25 | 97 | 62 |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51517887243 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51517887243 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 5 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/compare/main...4bc0f9086d71a4a6ff74aad58a29cd8245084403` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51518817897#1** |  |  | 26 | 5 |  |  |
| 51518817897 | Atomaton Validate PR / machinery | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 2 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51519003162#1** |  |  | 160 | 0 | 128 | 50 |
| 51519003162 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 69 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51519003162 | Atomaton Patrol / dashboard | `api graphql` | 81 |  |  |  |
| 51519003162 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51519011587#1** |  |  | 8 | 1 |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 2 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51519063141#1** |  |  | 25 | 5 |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bd3480c3668f1153cdabc0232a1403be77453e7e` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51519291773#1** |  |  | 10 | 1 |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 1 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519291773 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51519600448#1** |  |  | 8 | 1 |  |  |
| 51519600448 | Atomaton Validate PR / validate | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 2 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51519600448 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51519629118#1** |  |  | 9 | 1 |  |  |
| 51519629118 | Atomaton Validate PR / validate | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 2 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51519629118 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51519855060#1** |  |  | 7 | 1 |  |  |
| 51519855060 | Atomaton Validate PR / validate | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 2 |  |  |  |
| 51519855060 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51519855060 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519855060 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51519855060 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519855060 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51520093857#1** |  |  | 25 | 5 |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51520093857 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51520162772#1** |  |  | 24 | 5 |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 2 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...484e13b17d5b7036eaf4f726ad555336dcde3784` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51520162772 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51520850243#1** |  |  | 11 | 1 |  |  |
| 51520850243 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51520850243 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51520820087#1** |  |  | 8 | 1 |  |  |
| 51520820087 | Atomaton Validate PR / validate | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 2 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51520820087 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51521018558#1** |  |  | 7 | 1 |  |  |
| 51521018558 | Atomaton Validate PR / validate | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 2 |  |  |  |
| 51521018558 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51521018558 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51521018558 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51521018558 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51521018558 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51521049115#1** |  |  | 22 | 5 |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 2 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51521049115 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51521449898#1** |  |  | 14 | 2 |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 2 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51521449898 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51521483253#1** |  |  | 8 | 1 |  |  |
| 51521483253 | Atomaton Validate PR / validate | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 2 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51521483253 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51521497627#1** |  |  | 36 | 7 |  |  |
| 51521497627 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 2 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51521497627 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51521829442#1** |  |  | 22 | 2 |  |  |
| 51521829442 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51521829442 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51521829442 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51521829442 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51521829442 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51521829442 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51521925796#1** |  |  | 3 | 0 |  |  |
| 51521925796 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51521925796 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
