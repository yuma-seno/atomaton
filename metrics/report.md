# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,893 | 5.1% | 84 | 4,724 | 8 | 9.0 |
| Last 30 days | 5,768 | 4.5% | 101 | 5,108 | 9 | 10.0 |
| Last year | 6,602 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,602 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,271 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

873 sessions.

**Ran to an end without a report:** 232 of 856 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**903,476,900 tokens** over 1,307 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,290 of 1,307 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 413,624 | 1,532,570 | 4,218,727 | 9,592,390 | 903,476,900 |
| messages per session | 69 | 146 | 283 | 345 | 68,557 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 321 | 36.8% |
| `engineer` | 307 | 35.2% |
| `atomaton` | 192 | 22% |
| `architect` | 53 | 6.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,781 | 372 | 135 | 4.2% |
| `read` | 5,410 | 91 | 3 | 1.7% |
| `grep` | 3,203 | 253 | 7 | 7.9% |
| `check_merge_readiness` | 1,055 | 41 | 2 | 3.9% |
| `get_issue_comments` | 697 | 16 | 2 | 2.3% |
| `load_skill` | 685 | 13 | 1 | 1.9% |
| `commit_and_push` | 643 | 63 | 4 | 9.8% |
| `edit` | 639 | 10 | 0 | 1.6% |
| `merge_base_into_branch` | 509 | 63 | 9 | 12.4% |
| `get_issue` | 456 | 5 | 0 | 1.1% |
| `create_pr` | 452 | 110 | 2 | 24.3% |
| `get_pr` | 446 | 9 | 1 | 2% |
| `list_workflow_runs` | 429 | 21 | 1 | 4.9% |
| `get_pr_diff` | 396 | 2 | 0 | 0.5% |
| `get_job_log` | 318 | 6 | 1 | 1.9% |
| `get_workflow_run` | 304 | 9 | 3 | 3% |
| `search_issues` | 278 | 0 | 0 | 0% |
| `request_close_issue` | 245 | 4 | 0 | 1.6% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 224 | 13 | 0 | 5.8% |
| `update_pr` | 205 | 6 | 0 | 2.9% |
| `get_branch` | 184 | 5 | 1 | 2.7% |
| `fetch` | 180 | 11 | 0 | 6.1% |
| `merge_pr` | 180 | 2 | 0 | 1.1% |
| `write` | 136 | 3 | 0 | 2.2% |
| `create_sub_issue` | 134 | 7 | 1 | 5.2% |
| `search_code` | 121 | 0 | 0 | 0% |
| `glob` | 112 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 0 | 0 | 0% |
| `launch_sub_agent` | 92 | 12 | 1 | 13% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,963 | 67.9% |
| `edit` | 1,552 | 17.7% |
| `open` | 661 | 7.5% |
| `search` | 394 | 4.5% |
| `verify` | 211 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 422 | 61.6% |
| `conventions` | 199 | 29.1% |
| `invariant-shape` | 26 | 3.8% |
| `testing` | 18 | 2.6% |
| `object-design` | 13 | 1.9% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,140 sessions.

**Ran to an end without a report:** 566 of 2,084 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,222,016,002 tokens** over 2,629 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,604 of 2,629 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,208 | 2,805,932 | 9,186,465 | 35,882,108 | 3,222,016,002 |
| messages per session | 85 | 218 | 337 | 598 | 220,108 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 780 | 36.4% |
| `engineer` | 730 | 34.1% |
| `atomaton` | 535 | 25% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,111 | 1,049 | 577 | 2.8% |
| `read` | 23,414 | 252 | 20 | 1.1% |
| `grep` | 12,146 | 385 | 26 | 3.2% |
| `edit` | 5,871 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,985 | 51 | 2 | 2.6% |
| `load_skill` | 1,984 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,724 | 17 | 4 | 1% |
| `fetch` | 1,515 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,479 | 122 | 5 | 8.2% |
| `get_pr` | 1,464 | 15 | 4 | 1% |
| `get_issue` | 1,321 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,261 | 52 | 0 | 4.1% |
| `create_pr` | 1,074 | 199 | 3 | 18.5% |
| `get_pr_diff` | 927 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 771 | 9 | 1 | 1.2% |
| `request_close_issue` | 671 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 610 | 75 | 9 | 12.3% |
| `search_issues` | 581 | 1 | 0 | 0.2% |
| `merge_pr` | 557 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 436 | 26 | 0 | 6% |
| `search_code` | 423 | 0 | 2 | 0% |
| `get_job_log` | 335 | 9 | 1 | 2.7% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 15 | 1 | 7.2% |
| `list_prs` | 207 | 0 | 5 | 0% |
| `delegate_large` | 141 | 3 | 0 | 2.1% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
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
| `other` | 27,313 | 71.7% |
| `edit` | 4,666 | 12.2% |
| `search` | 2,996 | 7.9% |
| `open` | 1,887 | 5% |
| `verify` | 1,249 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 971 | 48.9% |
| `conventions` | 898 | 45.3% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 18 | 0.9% |
| `web-search` | 16 | 0.8% |
| `object-design` | 13 | 0.7% |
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

2,463 sessions.

**Ran to an end without a report:** 628 of 2,394 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,356,461,094 tokens** over 3,038 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,011 of 3,038 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,847 | 3,190,299 | 11,220,302 | 73,718,100 | 4,356,461,094 |
| messages per session | 89 | 233 | 397 | 731 | 273,669 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 915 | 37.1% |
| `engineer` | 837 | 34% |
| `atomaton` | 615 | 25% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,688 | 1,221 | 700 | 2.6% |
| `read` | 29,906 | 286 | 20 | 1% |
| `grep` | 17,127 | 497 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,576 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,207 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,086 | 17 | 14 | 0.8% |
| `load_skill` | 2,085 | 23 | 3 | 1.1% |
| `get_pr` | 1,829 | 24 | 4 | 1.3% |
| `get_issue` | 1,688 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,687 | 132 | 5 | 7.8% |
| `get_check_runs` | 1,616 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,256 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,070 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 783 | 9 | 0 | 1.1% |
| `search_issues` | 715 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 436 | 26 | 0 | 6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `get_job_log` | 335 | 9 | 1 | 2.7% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 275 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 149 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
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
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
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
| `other` | 34,160 | 73.2% |
| `edit` | 5,339 | 11.4% |
| `search` | 3,533 | 7.6% |
| `open` | 2,160 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 971 | 42.3% |
| `conventions` | 898 | 39.1% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 18 | 0.8% |
| `web-search` | 16 | 0.7% |
| `object-design` | 13 | 0.6% |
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

2,598 sessions.

**Ran to an end without a report:** 628 of 2,394 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 135 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,356,461,094 tokens** over 3,038 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,011 of 3,038 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,847 | 3,190,299 | 11,220,302 | 73,718,100 | 4,356,461,094 |
| messages per session | 85 | 230 | 396 | 731 | 274,294 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 934 | 36% |
| `reviewer` | 928 | 35.7% |
| `atomaton` | 639 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,688 | 1,221 | 700 | 2.6% |
| `read` | 29,906 | 286 | 20 | 1% |
| `grep` | 17,127 | 497 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,576 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,207 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,086 | 17 | 14 | 0.8% |
| `load_skill` | 2,085 | 23 | 3 | 1.1% |
| `get_pr` | 1,829 | 24 | 4 | 1.3% |
| `get_issue` | 1,688 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,687 | 132 | 5 | 7.8% |
| `get_check_runs` | 1,616 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,256 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,070 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 783 | 9 | 0 | 1.1% |
| `search_issues` | 715 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 436 | 26 | 0 | 6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `get_job_log` | 335 | 9 | 1 | 2.7% |
| `get_workflow_run` | 323 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 275 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 149 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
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
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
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
| `other` | 34,160 | 73.2% |
| `edit` | 5,339 | 11.4% |
| `search` | 3,533 | 7.6% |
| `open` | 2,160 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 971 | 42.3% |
| `conventions` | 898 | 39.1% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 18 | 0.8% |
| `web-search` | 16 | 0.7% |
| `object-design` | 13 | 0.6% |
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
| `atomaton-github-mcp/check_merge_readiness` | 10 | 110 | 11.0 | `pr view` 20, `api graphql` 15, `api repos/:repo/actions/runs` 10, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 10, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/pulls/:n/files` 10, `api repos/:repo/rules/branches/main` 10, `api repos/:repo/collaborators/yuma-seno/permission` 5, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/request_close_issue` | 3 | 100 | 33.3 | `api graphql` 70, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/issues/:n` 7, `issue comment` 4, `issue view` 3, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `issue close` 1, `workflow run` 1 |
| `atomaton-github-mcp/merge_pr` | 2 | 51 | 25.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 10, `pr view` 5, `api repos/:repo/issues/:n` 3, `workflow run` 3, `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/main` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `issue comment` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 4 | 14 | 3.5 | `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/issues` 4 |
| `atomaton-github-mcp/merge_base_into_branch` | 2 | 13 | 6.5 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/create_pr` | 1 | 12 | 12.0 | `api repos/:repo/issues/:n/comments` 3, `api graphql` 1, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/issues/comments/:n` 1, `api repos/:repo/pulls/:n/files` 1, `issue comment` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_issue_comments` | 2 | 9 | 4.5 | `api graphql` 7, `issue view` 2 |
| `atomaton-github-mcp/get_issue` | 2 | 8 | 4.0 | `api graphql` 6, `issue view` 2 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_pr_diff` | 4 | 4 | 1.0 | `api repos/:repo/pulls/:n` 4 |
| `atomaton-github-mcp/get_pr` | 3 | 3 | 1.0 | `pr view` 3 |
| `atomaton-github-mcp/commit_and_push` | 1 | 3 | 3.0 | `api graphql` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `pr list` 1 |
| `atomaton-github-mcp/get_workflow_run` | 1 | 2 | 2.0 | `api repos/:repo/actions/runs/:n` 1, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1 |
| `atomaton-github-mcp/get_job_log` | 1 | 1 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_prs` | 1 | 1 | 1.0 | `pr list` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 76 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 46 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 22 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 1 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 340 |
| Atomaton Patrol | `api graphql` | 142 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 109 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 22 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Runner** | (all) | 253 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 81 |
| Atomaton Runner | `api graphql` | 32 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 29 |
| Atomaton Runner | `run list` | 29 |
| Atomaton Runner | `pr view` | 11 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Runner | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 99 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Validate PR | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 14 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Check** | (all) | 14 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |

Total: 706 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 3 | 476 | 164 | Atomaton Patrol: 474, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 25 | 1194 | 312 | Atomaton Manual Comment: 14, Atomaton Validate PR: 100, Atomaton Merge Queue: 74, Atomaton Patrol: 519, Atomaton Check: 20, Atomaton Runner: 448, Atomaton PR Closed: 9, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-25 01:00 | 3 | 420 | 126 | Atomaton Patrol: 418, Atomaton New Release: 2 |
| 2026-12-25 02:00 | 6 | 418 | 128 | Atomaton Patrol: 404, Atomaton New Release: 2, Atomaton Entry: 2, Atomaton Manual Comment: 10 |
| 2026-12-25 03:00 | 13 | 939 | 270 | Atomaton Manual Comment: 118, Atomaton Patrol: 489, Atomaton Validate PR: 70, Atomaton Runner: 253, Atomaton Check: 7, Atomaton New Release: 2 |
| 2026-12-25 04:00 | 4 | 159 | 7 | Atomaton Validate PR: 29, Atomaton Patrol: 123, Atomaton Check: 7 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 23:00 | 4931 / 5000 | 4937 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4877 / 5000 | 4912 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 01:00 | 4917 / 5000 | 4922 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4979 / 5000 | 4964 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4888 / 5000 | 4923 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4966 / 5000 | 4934 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51707541545#1** |  |  | 2 | 0 |  |  |
| 51707541545 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51707541545 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51710446804#1** |  |  | 154 | 63 | 11 | 8 |
| 51710446804 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51710446804 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51710446804 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51710446804 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51710446804 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 80 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api graphql` | 33 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51710446804 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51710446804 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51710525449#1** |  |  | 1 | 0 |  |  |
| 51710525449 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51713024699#1** |  |  | 1 | 0 |  |  |
| 51713024699 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51713033849#1** |  |  | 128 | 34 | 22 | 21 |
| 51713033849 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51713033849 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51713033849 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51713033849 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api graphql` | 32 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `issue view` | 3 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `pr list` | 2 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `issue list` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51713033849 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51714901373#1** |  |  | 272 | 77 | 11 | -43 |
| 51714901373 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51714901373 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51714901373 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51714901373 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51714901373 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 94 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api graphql` | 35 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51714901373 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51714901373 | Atomaton Patrol / dashboard | `api graphql` | 98 |  |  |  |
| 51714901373 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51714923184#1** |  |  | 2 | 0 |  |  |
| 51714923184 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51714923184 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51717216356#1** |  |  | 8 | 1 |  |  |
| 51717216356 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51717216356 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51714104473#1** |  |  | 124 | 23 | 28 | -35 |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 54 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51714104473 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` | 2 |  |  |  |
| 51714104473 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51714104473 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51714104473 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51714104473 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51714104473 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51717533295#1** |  |  | 7 | 0 |  |  |
| 51717533295 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51717533295 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51717533295 | Atomaton Check / signal-validation | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 1 |  |  |  |
| 51717533295 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51717533295 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51717533295 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51717533295 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51718041126#1** |  |  | 217 | 92 | 25 | 8 |
| 51718041126 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |  |  |
| 51718041126 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api graphql` | 44 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `run list` | 6 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / patrol | `workflow run` | 1 |  |  |  |
| 51718041126 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51718214456#1** |  |  | 7 | 1 |  |  |
| 51718214456 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51718214456 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51718214456 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51718214456 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51718214456 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51718214456 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51719245849#1** |  |  | 40 | 8 |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51719245849 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51719992236#1** |  |  | 8 | 1 |  |  |
| 51719992236 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51719992236 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51720259447#1** |  |  | 7 | 0 |  |  |
| 51720259447 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51720259447 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51720259447 | Atomaton Check / signal-validation | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 1 |  |  |  |
| 51720259447 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51720259447 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51720259447 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51720259447 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51719613943#1** |  |  | 129 | 34 | 26 | 9 |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51719613943 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51719613943 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 5 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` | 3 |  |  |  |
| 51719613943 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51719613943 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51719613943 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51720388682#1** |  |  | 7 | 1 |  |  |
| 51720388682 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51720388682 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51720388682 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51720388682 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51720388682 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51720388682 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51720964533#1** |  |  | 7 | 1 |  |  |
| 51720964533 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51720964533 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51720964533 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51720964533 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51720964533 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51720964533 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51721946053#1** |  |  | 22 | 6 |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` | 2 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51721946053 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51722349041#1** |  |  | 123 | 0 | 18 | -40 |
| 51722349041 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51722349041 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51722349041 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 16 |  |  |  |
| 51722349041 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51722349041 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51722349041 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51722349041 | Atomaton Patrol / dashboard | `api graphql` | 98 |  |  |  |
| 51722349041 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
