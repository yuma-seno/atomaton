# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,906 | 5.1% | 82 | 4,724 | 8 | 9.0 |
| Last 30 days | 5,728 | 4.5% | 101 | 5,108 | 9 | 10.0 |
| Last year | 6,562 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,562 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,231 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

890 sessions.

**Ran to an end without a report:** 227 of 873 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**900,311,180 tokens** over 1,322 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,304 of 1,322 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 406,151 | 1,500,416 | 4,218,727 | 9,592,390 | 900,311,180 |
| messages per session | 68 | 147 | 283 | 345 | 68,914 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 326 | 36.6% |
| `engineer` | 312 | 35.1% |
| `atomaton` | 196 | 22% |
| `architect` | 56 | 6.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,836 | 373 | 137 | 4.2% |
| `read` | 5,416 | 98 | 3 | 1.8% |
| `grep` | 3,208 | 256 | 7 | 8% |
| `check_merge_readiness` | 1,054 | 41 | 2 | 3.9% |
| `get_issue_comments` | 698 | 16 | 2 | 2.3% |
| `load_skill` | 679 | 13 | 1 | 1.9% |
| `edit` | 645 | 10 | 0 | 1.6% |
| `commit_and_push` | 644 | 64 | 4 | 9.9% |
| `merge_base_into_branch` | 505 | 63 | 9 | 12.5% |
| `create_pr` | 468 | 119 | 2 | 25.4% |
| `get_issue` | 464 | 5 | 0 | 1.1% |
| `get_pr` | 440 | 9 | 1 | 2% |
| `list_workflow_runs` | 431 | 21 | 1 | 4.9% |
| `get_pr_diff` | 390 | 2 | 0 | 0.5% |
| `get_job_log` | 321 | 7 | 1 | 2.2% |
| `get_workflow_run` | 306 | 9 | 3 | 2.9% |
| `search_issues` | 275 | 0 | 0 | 0% |
| `request_close_issue` | 250 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 223 | 13 | 0 | 5.8% |
| `update_pr` | 199 | 6 | 0 | 3% |
| `get_branch` | 191 | 5 | 1 | 2.6% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 181 | 11 | 0 | 6.1% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 140 | 8 | 1 | 5.7% |
| `search_code` | 128 | 0 | 0 | 0% |
| `glob` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 101 | 0 | 0 | 0% |
| `launch_sub_agent` | 94 | 13 | 1 | 13.8% |
| `delegate_readonly_large` | 88 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_issues` | 29 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,997 | 67.9% |
| `edit` | 1,560 | 17.7% |
| `open` | 657 | 7.4% |
| `search` | 404 | 4.6% |
| `verify` | 218 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 418 | 61.6% |
| `conventions` | 201 | 29.6% |
| `invariant-shape` | 26 | 3.8% |
| `testing` | 16 | 2.4% |
| `object-design` | 10 | 1.5% |
| `reference-repos` | 3 | 0.4% |
| `screenshot` | 3 | 0.4% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,130 sessions.

**Ran to an end without a report:** 560 of 2,074 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,207,893,159 tokens** over 2,612 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,587 of 2,612 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,819,192 | 9,186,465 | 35,882,108 | 3,207,893,159 |
| messages per session | 85 | 218 | 337 | 598 | 219,233 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 776 | 36.4% |
| `engineer` | 726 | 34.1% |
| `atomaton` | 533 | 25% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,974 | 1,048 | 576 | 2.8% |
| `read` | 23,359 | 252 | 20 | 1.1% |
| `grep` | 12,103 | 383 | 26 | 3.2% |
| `edit` | 5,865 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,970 | 51 | 2 | 2.6% |
| `load_skill` | 1,969 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,721 | 17 | 4 | 1% |
| `fetch` | 1,515 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,470 | 122 | 5 | 8.3% |
| `get_pr` | 1,456 | 15 | 4 | 1% |
| `get_issue` | 1,318 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,259 | 52 | 0 | 4.1% |
| `create_pr` | 1,071 | 199 | 3 | 18.6% |
| `get_pr_diff` | 920 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 771 | 9 | 1 | 1.2% |
| `request_close_issue` | 666 | 8 | 0 | 1.2% |
| `glob` | 644 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 602 | 75 | 9 | 12.5% |
| `search_issues` | 575 | 1 | 0 | 0.2% |
| `merge_pr` | 554 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 444 | 21 | 1 | 4.7% |
| `update_pr` | 429 | 26 | 0 | 6.1% |
| `search_code` | 424 | 0 | 2 | 0% |
| `get_job_log` | 336 | 9 | 1 | 2.7% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `delegate` | 305 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 15 | 1 | 7.2% |
| `list_prs` | 205 | 0 | 5 | 0% |
| `delegate_large` | 141 | 3 | 0 | 2.1% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 60 | 2 | 0 | 3.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,216 | 71.7% |
| `edit` | 4,644 | 12.2% |
| `search` | 2,993 | 7.9% |
| `open` | 1,872 | 4.9% |
| `verify` | 1,249 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 963 | 48.9% |
| `conventions` | 896 | 45.5% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 16 | 0.8% |
| `web-search` | 16 | 0.8% |
| `object-design` | 10 | 0.5% |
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

2,453 sessions.

**Ran to an end without a report:** 622 of 2,384 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,342,338,251 tokens** over 3,021 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,994 of 3,021 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,202,052 | 11,220,302 | 73,718,100 | 4,342,338,251 |
| messages per session | 89 | 233 | 397 | 731 | 272,794 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 911 | 37.1% |
| `engineer` | 833 | 34% |
| `atomaton` | 613 | 25% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,551 | 1,220 | 699 | 2.6% |
| `read` | 29,851 | 286 | 20 | 1% |
| `grep` | 17,084 | 495 | 46 | 2.9% |
| `edit` | 8,098 | 179 | 1 | 2.2% |
| `fetch` | 2,576 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,192 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,083 | 17 | 14 | 0.8% |
| `load_skill` | 2,070 | 23 | 3 | 1.1% |
| `get_pr` | 1,821 | 24 | 4 | 1.3% |
| `get_issue` | 1,685 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,678 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,614 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,253 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,063 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 778 | 9 | 0 | 1.2% |
| `search_issues` | 709 | 1 | 3 | 0.1% |
| `merge_pr` | 625 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 607 | 75 | 9 | 12.4% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 476 | 0 | 2 | 0% |
| `list_workflow_runs` | 444 | 21 | 1 | 4.7% |
| `update_pr` | 429 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_job_log` | 336 | 9 | 1 | 2.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 273 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 149 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 77 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 34,063 | 73.2% |
| `edit` | 5,317 | 11.4% |
| `search` | 3,530 | 7.6% |
| `open` | 2,145 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 963 | 42.2% |
| `conventions` | 896 | 39.3% |
| `project/conventions` | 241 | 10.6% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 16 | 0.7% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `object-design` | 10 | 0.4% |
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

2,587 sessions.

**Ran to an end without a report:** 622 of 2,384 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 134 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,342,338,251 tokens** over 3,021 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,994 of 3,021 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,202,052 | 11,220,302 | 73,718,100 | 4,342,338,251 |
| messages per session | 85 | 230 | 396 | 731 | 273,415 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 929 | 35.9% |
| `reviewer` | 924 | 35.7% |
| `atomaton` | 637 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,551 | 1,220 | 699 | 2.6% |
| `read` | 29,851 | 286 | 20 | 1% |
| `grep` | 17,084 | 495 | 46 | 2.9% |
| `edit` | 8,098 | 179 | 1 | 2.2% |
| `fetch` | 2,576 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,192 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,083 | 17 | 14 | 0.8% |
| `load_skill` | 2,070 | 23 | 3 | 1.1% |
| `get_pr` | 1,821 | 24 | 4 | 1.3% |
| `get_issue` | 1,685 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,678 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,614 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,253 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,063 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 778 | 9 | 0 | 1.2% |
| `search_issues` | 709 | 1 | 3 | 0.1% |
| `merge_pr` | 625 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 607 | 75 | 9 | 12.4% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 476 | 0 | 2 | 0% |
| `list_workflow_runs` | 444 | 21 | 1 | 4.7% |
| `update_pr` | 429 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_job_log` | 336 | 9 | 1 | 2.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 273 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 149 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 77 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 34,063 | 73.2% |
| `edit` | 5,317 | 11.4% |
| `search` | 3,530 | 7.6% |
| `open` | 2,145 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 963 | 42.2% |
| `conventions` | 896 | 39.3% |
| `project/conventions` | 241 | 10.6% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 16 | 0.7% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `object-design` | 10 | 0.4% |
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
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1384 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 319 |
| Atomaton Runner | `api graphql` | 209 |
| Atomaton Runner | `run list` | 169 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 166 |
| Atomaton Runner | `pr view` | 107 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 43 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 28 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `pr list` | 17 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/ae180e28dbfcf332763b3e3767f7a2c8896877f5/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/3792c7a120fd5ec5706da8d0bf9f82e04977497e/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/dd49becc1169ba4e25582454532306702fff78e8/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...22608e1db8034c689cc56b484e4348d52e699dec` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...3792c7a120fd5ec5706da8d0bf9f82e04977497e` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...ae180e28dbfcf332763b3e3767f7a2c8896877f5` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...dd49becc1169ba4e25582454532306702fff78e8` | 4 |
| Atomaton Runner | `api repos/:repo/commits/fa47f9e262356e1fcef4aa2ba1705799cc8d7c7f/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...fa47f9e262356e1fcef4aa2ba1705799cc8d7c7f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ff5861803d349838a87a18e0aa4c198ce38b0913` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/commits/1019060eecf8f5e08d45989e0ccd957f901bfa5c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 568 |
| Atomaton Patrol | `api graphql` | 171 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 133 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 129 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 27 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `run list` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `pr view` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `workflow run` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3792c7a120fd5ec5706da8d0bf9f82e04977497e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ae180e28dbfcf332763b3e3767f7a2c8896877f5/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fa47f9e262356e1fcef4aa2ba1705799cc8d7c7f/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| **Atomaton Validate PR** | (all) | 395 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 65 |
| Atomaton Validate PR | `api graphql` | 43 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `pr view` | 35 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 32 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 16 |
| Atomaton Validate PR | `workflow run` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/3792c7a120fd5ec5706da8d0bf9f82e04977497e/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/ae180e28dbfcf332763b3e3767f7a2c8896877f5/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/fa47f9e262356e1fcef4aa2ba1705799cc8d7c7f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d87ba4cdb51d0fb96ce99bd4e5294bd74432827c/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...0121710a8e3a493f1db37ea44b897832f7da59c7` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Manual Comment** | (all) | 86 |
| Atomaton Manual Comment | `run list` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Manual Comment | `api graphql` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 44 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `pr view` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `run list` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1019060eecf8f5e08d45989e0ccd957f901bfa5c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3792c7a120fd5ec5706da8d0bf9f82e04977497e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ae180e28dbfcf332763b3e3767f7a2c8896877f5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c7907b0ec215e9b7be05111242f4554cb16d9b2e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fa47f9e262356e1fcef4aa2ba1705799cc8d7c7f/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 30 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/3792c7a120fd5ec5706da8d0bf9f82e04977497e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/58141a23553a9fb18eabd25b88d13228b05d7a2a...a1ec85afbf28cf5f4b518d2f46e137daab836343` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 2515 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 15:00 | 43 | 3922 | 625 | Atomaton Validate PR: 262, Atomaton PR Closed: 77, Atomaton Deploy: 18, Atomaton Deploy Entry: 2, Atomaton Runner: 1320, Atomaton New Release: 2, Atomaton Patrol: 823, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 151, Atomaton Check: 1265 |
| 2026-12-24 16:00 | 58 | 2711 | 622 | Atomaton Validate PR: 358, Atomaton Runner: 879, Atomaton Check: 43, Atomaton Patrol: 792, Atomaton Manual Comment: 299, Atomaton Entry: 177, Atomaton PR Closed: 7, Atomaton Sub-Issue Closed: 55, Atomaton Deploy: 6, Atomaton Deploy Entry: 1, Atomaton PR Entry: 5, Atomaton New Release: 3, Atomaton Update: 17, Atomaton Merge Queue: 69 |
| 2026-12-24 17:00 | 79 | 5162 | 2241 | Atomaton Validate PR: 298, Atomaton Manual Comment: 121, Atomaton Sub-Issue Closed: 1840, Atomaton Runner: 1956, Atomaton Check: 54, Atomaton Deploy: 5, Atomaton Patrol: 822, Atomaton PR Closed: 63, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-24 18:00 | 57 | 2648 | 576 | Atomaton Validate PR: 425, Atomaton Manual Comment: 301, Atomaton Runner: 947, Atomaton Check: 82, Atomaton Patrol: 888, Atomaton New Release: 2, Atomaton Deploy: 3 |
| 2026-12-24 19:00 | 82 | 3633 | 787 | Atomaton Validate PR: 558, Atomaton Manual Comment: 86, Atomaton Check: 84, Atomaton Runner: 1978, Atomaton Patrol: 894, Atomaton Deploy: 7, Atomaton New Release: 2, Atomaton PR Closed: 23, Atomaton Deploy Entry: 1 |
| 2026-12-24 20:00 | 17 | 409 | 68 | Atomaton Validate PR: 117, Atomaton Manual Comment: 40, Atomaton Patrol: 57, Atomaton Check: 0, Atomaton Runner: 188, Atomaton PR Closed: 7 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4533 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4297 / 5000 | 4590 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 18:00 | 4431 / 5000 | 4718 / 5000 | 30 / 30 | 9 / 10 | unknown | unknown |
| 2026-12-24 19:00 | 4503 / 5000 | 4646 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 20:00 | 4402 / 5000 | 4827 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51656798759#1** |  |  | 23 | 3 |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51656798759 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51657006555#1** |  |  | 23 | 3 |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51657006555 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51657222563#1** |  |  | 9 | 1 |  |  |
| 51657222563 | Atomaton Validate PR / validate | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 2 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51657222563 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51656065055#1** |  |  | 150 | 26 | 129 | 45 |
| 51656065055 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51656065055 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51656065055 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 6 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/compare/main...22608e1db8034c689cc56b484e4348d52e699dec` | 4 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51656065055 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1958` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51656065055 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51657506645#1** |  |  | 0 | 0 |  |  |
| **51657435439#1** |  |  | 0 | 0 |  |  |
| **51656820461#1** |  |  | 77 | 15 | 61 | 25 |
| 51656820461 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51656820461 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 2 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51656820461 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51656543737#1** |  |  | 111 | 27 | 88 | 38 |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51656543737 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51656543737 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 3 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/compare/main...ff5861803d349838a87a18e0aa4c198ce38b0913` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/commits/ae180e28dbfcf332763b3e3767f7a2c8896877f5/check-runs` | 1 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51656543737 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51657598314#1** |  |  | 8 | 1 |  |  |
| 51657598314 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 2 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51657598314 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51657669641#1** |  |  | 13 | 1 |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51657669641 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51657716238#1** |  |  | 22 | 6 |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api repos/:repo/commits/22608e1db8034c689cc56b484e4348d52e699dec/check-runs` | 2 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51657716238 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51657942733#1** |  |  | 0 | 0 |  |  |
| **51658073588#1** |  |  | 10 | 1 |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51658073588 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51658330854#1** |  |  | 17 | 2 |  |  |
| 51658330854 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51658330854 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51658330854 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51658330854 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51658330854 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51658814165#1** |  |  | 57 | 0 | 63 | 3 |
| 51658814165 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51658814165 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 47 |  |  |  |
| 51658814165 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51658814165 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51658814165 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51658814165 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51658923746#1** |  |  | 7 | 1 |  |  |
| 51658923746 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 2 |  |  |  |
| 51658923746 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51658923746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51658923746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51658923746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51658923746 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51659128327#1** |  |  | 24 | 2 |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 2 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/statuses` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...0121710a8e3a493f1db37ea44b897832f7da59c7` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51659128327 | Atomaton Validate PR / auto-merge | `issue comment` | 1 |  |  |  |
| **51659485385#1** |  |  | 7 | 0 |  |  |
| 51659485385 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/0121710a8e3a493f1db37ea44b897832f7da59c7/check-runs` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51659485385 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51659897318#1** |  |  | 39 | 10 |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/commits/ff5861803d349838a87a18e0aa4c198ce38b0913/check-runs` | 2 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51659897318 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51659866074#1** |  |  | 8 | 1 |  |  |
| 51659866074 | Atomaton Validate PR / validate | `api repos/:repo/commits/d87ba4cdb51d0fb96ce99bd4e5294bd74432827c/check-runs` | 2 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51659866074 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
