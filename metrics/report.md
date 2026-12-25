# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,868 | 5.1% | 84 | 4,724 | 8 | 9.0 |
| Last 30 days | 5,787 | 4.5% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,621 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,621 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,290 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

858 sessions.

**Ran to an end without a report:** 231 of 841 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**909,412,978 tokens** over 1,299 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,283 of 1,299 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 419,008 | 1,561,926 | 4,279,520 | 9,592,390 | 909,412,978 |
| messages per session | 70 | 148 | 283 | 345 | 68,362 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 317 | 36.9% |
| `engineer` | 302 | 35.2% |
| `atomaton` | 189 | 22% |
| `architect` | 50 | 5.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,774 | 377 | 134 | 4.3% |
| `read` | 5,403 | 91 | 3 | 1.7% |
| `grep` | 3,198 | 256 | 7 | 8% |
| `check_merge_readiness` | 1,056 | 41 | 2 | 3.9% |
| `get_issue_comments` | 697 | 16 | 2 | 2.3% |
| `load_skill` | 684 | 13 | 1 | 1.9% |
| `edit` | 639 | 10 | 0 | 1.6% |
| `commit_and_push` | 637 | 61 | 4 | 9.6% |
| `merge_base_into_branch` | 509 | 63 | 9 | 12.4% |
| `get_issue` | 455 | 5 | 0 | 1.1% |
| `get_pr` | 447 | 9 | 1 | 2% |
| `create_pr` | 442 | 107 | 2 | 24.2% |
| `list_workflow_runs` | 431 | 21 | 1 | 4.9% |
| `get_pr_diff` | 397 | 2 | 0 | 0.5% |
| `get_job_log` | 329 | 6 | 1 | 1.8% |
| `get_workflow_run` | 311 | 9 | 3 | 2.9% |
| `search_issues` | 277 | 0 | 0 | 0% |
| `request_close_issue` | 238 | 4 | 0 | 1.7% |
| `delegate` | 233 | 1 | 0 | 0.4% |
| `get_check_runs` | 224 | 13 | 0 | 5.8% |
| `update_pr` | 206 | 6 | 0 | 2.9% |
| `get_branch` | 185 | 5 | 1 | 2.7% |
| `fetch` | 182 | 11 | 0 | 6% |
| `merge_pr` | 173 | 2 | 0 | 1.2% |
| `write` | 136 | 3 | 0 | 2.2% |
| `create_sub_issue` | 131 | 7 | 1 | 5.3% |
| `search_code` | 116 | 0 | 0 | 0% |
| `glob` | 106 | 2 | 0 | 1.9% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 91 | 12 | 1 | 13.2% |
| `create_root_issue` | 88 | 0 | 0 | 0% |
| `delegate_readonly_large` | 85 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 1 | 0% |
| `list` | 54 | 2 | 0 | 3.7% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,956 | 67.9% |
| `edit` | 1,545 | 17.6% |
| `open` | 667 | 7.6% |
| `search` | 395 | 4.5% |
| `verify` | 211 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 421 | 61.5% |
| `conventions` | 198 | 28.9% |
| `invariant-shape` | 26 | 3.8% |
| `testing` | 19 | 2.8% |
| `object-design` | 13 | 1.9% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,145 sessions.

**Ran to an end without a report:** 567 of 2,089 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,232,432,457 tokens** over 2,638 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,613 of 2,638 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 2,803,923 | 9,186,465 | 35,882,108 | 3,232,432,457 |
| messages per session | 85 | 218 | 337 | 598 | 220,563 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 783 | 36.5% |
| `engineer` | 731 | 34.1% |
| `atomaton` | 536 | 25% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,156 | 1,056 | 577 | 2.8% |
| `read` | 23,450 | 252 | 20 | 1.1% |
| `grep` | 12,188 | 390 | 26 | 3.2% |
| `edit` | 5,871 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,994 | 51 | 2 | 2.6% |
| `load_skill` | 1,987 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,725 | 17 | 4 | 1% |
| `fetch` | 1,517 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,482 | 122 | 5 | 8.2% |
| `get_pr` | 1,468 | 15 | 4 | 1% |
| `get_issue` | 1,321 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,262 | 52 | 0 | 4.1% |
| `create_pr` | 1,076 | 200 | 3 | 18.6% |
| `get_pr_diff` | 930 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 772 | 9 | 1 | 1.2% |
| `request_close_issue` | 672 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 610 | 75 | 9 | 12.3% |
| `search_issues` | 586 | 1 | 0 | 0.2% |
| `merge_pr` | 557 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `search_code` | 423 | 0 | 2 | 0% |
| `get_job_log` | 347 | 9 | 1 | 2.6% |
| `get_workflow_run` | 331 | 9 | 3 | 2.7% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 15 | 1 | 7.2% |
| `list_prs` | 207 | 0 | 5 | 0% |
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
| `other` | 27,340 | 71.7% |
| `edit` | 4,674 | 12.2% |
| `search` | 2,998 | 7.9% |
| `open` | 1,894 | 5% |
| `verify` | 1,250 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 973 | 49% |
| `conventions` | 898 | 45.2% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 19 | 1% |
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

2,468 sessions.

**Ran to an end without a report:** 629 of 2,399 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,366,877,549 tokens** over 3,047 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,020 of 3,047 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,186,395 | 11,220,302 | 73,718,100 | 4,366,877,549 |
| messages per session | 89 | 233 | 397 | 731 | 274,124 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 918 | 37.2% |
| `engineer` | 838 | 34% |
| `atomaton` | 616 | 25% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,733 | 1,228 | 700 | 2.6% |
| `read` | 29,942 | 286 | 20 | 1% |
| `grep` | 17,169 | 502 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,578 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,216 | 51 | 2 | 2.3% |
| `load_skill` | 2,088 | 23 | 3 | 1.1% |
| `get_issue_comments` | 2,087 | 17 | 14 | 0.8% |
| `get_pr` | 1,833 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,690 | 132 | 5 | 7.8% |
| `get_issue` | 1,688 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,617 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,258 | 258 | 3 | 20.5% |
| `get_pr_diff` | 1,073 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 985 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 784 | 9 | 0 | 1.1% |
| `search_issues` | 720 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_job_log` | 347 | 9 | 1 | 2.6% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `get_workflow_run` | 331 | 9 | 3 | 2.7% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 275 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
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
| `other` | 34,187 | 73.2% |
| `edit` | 5,347 | 11.4% |
| `search` | 3,535 | 7.6% |
| `open` | 2,167 | 4.6% |
| `verify` | 1,497 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 973 | 42.3% |
| `conventions` | 898 | 39.1% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 19 | 0.8% |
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

2,603 sessions.

**Ran to an end without a report:** 629 of 2,399 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 135 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,366,877,549 tokens** over 3,047 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,020 of 3,047 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,186,395 | 11,220,302 | 73,718,100 | 4,366,877,549 |
| messages per session | 85 | 229 | 394 | 731 | 274,749 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 935 | 35.9% |
| `reviewer` | 931 | 35.8% |
| `atomaton` | 640 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,733 | 1,228 | 700 | 2.6% |
| `read` | 29,942 | 286 | 20 | 1% |
| `grep` | 17,169 | 502 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,578 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,216 | 51 | 2 | 2.3% |
| `load_skill` | 2,088 | 23 | 3 | 1.1% |
| `get_issue_comments` | 2,087 | 17 | 14 | 0.8% |
| `get_pr` | 1,833 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,690 | 132 | 5 | 7.8% |
| `get_issue` | 1,688 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,617 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,258 | 258 | 3 | 20.5% |
| `get_pr_diff` | 1,073 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 985 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 784 | 9 | 0 | 1.1% |
| `search_issues` | 720 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_job_log` | 347 | 9 | 1 | 2.6% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `get_workflow_run` | 331 | 9 | 3 | 2.7% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 275 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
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
| `other` | 34,187 | 73.2% |
| `edit` | 5,347 | 11.4% |
| `search` | 3,535 | 7.6% |
| `open` | 2,167 | 4.6% |
| `verify` | 1,497 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 973 | 42.3% |
| `conventions` | 898 | 39.1% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 19 | 0.8% |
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
| `atomaton-github-mcp/check_merge_readiness` | 16 | 171 | 10.7 | `pr view` 32, `api graphql` 21, `api repos/:repo/actions/runs` 16, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 16, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/pulls/:n/files` 16, `api repos/:repo/rules/branches/main` 16, `api repos/:repo/collaborators/yuma-seno/permission` 6, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 2, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/request_close_issue` | 3 | 100 | 33.3 | `api graphql` 70, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/issues/:n` 7, `issue comment` 4, `issue view` 3, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `issue close` 1, `workflow run` 1 |
| `atomaton-github-mcp/merge_pr` | 2 | 51 | 25.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 10, `pr view` 5, `api repos/:repo/issues/:n` 3, `workflow run` 3, `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/main` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `issue comment` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_pr` | 3 | 24 | 8.0 | `api repos/:repo/issues/:n/comments` 6, `api graphql` 2, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/comments/:n` 2, `api repos/:repo/pulls/:n/files` 2, `issue comment` 2, `pr create` 2, `run list` 2, `workflow run` 2 |
| `atomaton-search-mcp/search_issues` | 8 | 23 | 2.9 | `api repos/:repo/issues/:n/comments` 15, `api repos/:repo/issues` 8 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/commit_and_push` | 4 | 16 | 4.0 | `pr list` 4, `api graphql` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `run list` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1 |
| `atomaton-github-mcp/get_issue_comments` | 3 | 13 | 4.3 | `api graphql` 10, `issue view` 3 |
| `atomaton-github-mcp/merge_base_into_branch` | 2 | 13 | 6.5 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_job_log` | 11 | 11 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 11 |
| `atomaton-github-mcp/get_workflow_run` | 5 | 10 | 2.0 | `api repos/:repo/actions/runs/:n` 5, `api repos/:repo/actions/runs/:n/jobs` 5 |
| `atomaton-github-mcp/update_pr` | 2 | 10 | 5.0 | `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/get_issue` | 2 | 8 | 4.0 | `api graphql` 6, `issue view` 2 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_pr_diff` | 6 | 6 | 1.0 | `api repos/:repo/pulls/:n` 6 |
| `atomaton-github-mcp/get_pr` | 5 | 5 | 1.0 | `pr view` 5 |
| `atomaton-github-mcp/list_workflow_runs` | 2 | 2 | 1.0 | `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 1 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_prs` | 1 | 1 | 1.0 | `pr list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 140 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 74 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 50 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 820 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 260 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 90 |
| Atomaton Runner | `run list` | 86 |
| Atomaton Runner | `api graphql` | 81 |
| Atomaton Runner | `pr view` | 56 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 24 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 13 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 11 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/issues` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 324 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 144 |
| Atomaton Patrol | `api graphql` | 59 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 45 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 21 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 199 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 17 |
| Atomaton Validate PR | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 16 |
| Atomaton Validate PR | `api graphql` | 15 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 8 |
| Atomaton Validate PR | `workflow run` | 6 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 23 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Check** | (all) | 21 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 14 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/7c565fe1c62a9875d757bdaf6b29c3734ffc4ffb...5a88e872fb8896878e96d353042ffc4b920c2843` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1406 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 01:00 | 3 | 420 | 126 | Atomaton Patrol: 418, Atomaton New Release: 2 |
| 2026-12-25 02:00 | 6 | 418 | 128 | Atomaton Patrol: 404, Atomaton New Release: 2, Atomaton Entry: 2, Atomaton Manual Comment: 10 |
| 2026-12-25 03:00 | 13 | 939 | 270 | Atomaton Manual Comment: 118, Atomaton Patrol: 489, Atomaton Validate PR: 70, Atomaton Runner: 253, Atomaton Check: 7, Atomaton New Release: 2 |
| 2026-12-25 04:00 | 14 | 929 | 270 | Atomaton Validate PR: 93, Atomaton Patrol: 532, Atomaton Check: 14, Atomaton Runner: 288, Atomaton New Release: 2 |
| 2026-12-25 05:00 | 24 | 1386 | 377 | Atomaton Validate PR: 154, Atomaton Runner: 592, Atomaton Check: 21, Atomaton Patrol: 617, Atomaton New Release: 2 |
| 2026-12-25 06:00 | 13 | 531 | 111 | Atomaton Validate PR: 67, Atomaton Manual Comment: 14, Atomaton PR Closed: 23, Atomaton Deploy Entry: 1, Atomaton Deploy: 4, Atomaton Check: 7, Atomaton Runner: 378, Atomaton Patrol: 37 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 01:00 | 4917 / 5000 | 4922 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 02:00 | 4979 / 5000 | 4964 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 03:00 | 4885 / 5000 | 4923 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 04:00 | 4913 / 5000 | 4934 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 05:00 | 4806 / 5000 | 4905 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 06:00 | 4852 / 5000 | 4906 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51733082127#1** |  |  | 133 | 33 | 22 | 25 |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api graphql` | 17 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51733082127 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51733082127 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 5 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` | 3 |  |  |  |
| 51733082127 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51733082127 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51733899672#1** |  |  | 7 | 1 |  |  |
| 51733899672 | Atomaton Validate PR / validate | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |  |  |  |
| 51733899672 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51733899672 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51733899672 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51733899672 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51733899672 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51734387423#1** |  |  | 7 | 1 |  |  |
| 51734387423 | Atomaton Validate PR / validate | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |  |  |  |
| 51734387423 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51734387423 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51734387423 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51734387423 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51734387423 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51734590873#1** |  |  | 8 | 1 |  |  |
| 51734590873 | Atomaton Validate PR / validate | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 2 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51734590873 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51729046415#1** |  |  | 202 | 34 | 152 | -22 |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 104 |  |  |  |
| 51729046415 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51729046415 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 3 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51729046415 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` | 1 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51729046415 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51729046415 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51734932917#1** |  |  | 7 | 0 |  |  |
| 51734932917 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51734932917 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51734932917 | Atomaton Check / signal-validation | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 1 |  |  |  |
| 51734932917 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51734932917 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51734932917 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51734932917 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51734951246#1** |  |  | 19 | 4 |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51734951246 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51735205128#1** |  |  | 7 | 1 |  |  |
| 51735205128 | Atomaton Validate PR / validate | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 2 |  |  |  |
| 51735205128 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51735205128 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51735205128 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51735205128 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51735205128 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51734745165#1** |  |  | 134 | 31 | -182 | 15 |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51734745165 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51734745165 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 6 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` | 4 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51734745165 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51734745165 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51734745165 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51735892647#1** |  |  | 0 | 0 |  |  |
| **51735926764#1** |  |  | 7 | 1 |  |  |
| 51735926764 | Atomaton Validate PR / validate | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 2 |  |  |  |
| 51735926764 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51735926764 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51735926764 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51735926764 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51735926764 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51733945726#1** |  |  | 128 | 26 | -138 | 27 |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 41 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51733945726 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51733945726 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 6 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 4 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` | 2 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51733945726 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51736512622#1** |  |  | 14 | 2 |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51736512622 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51736559631#1** |  |  | 20 | 7 |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 2 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51736559631 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51736700356#1** |  |  | 40 | 10 |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` | 2 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51736700356 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51736885409#1** |  |  | 116 | 32 | 49 | 20 |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51736885409 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51736885409 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 5 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` | 3 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51736885409 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51736885409 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51737579911#1** |  |  | 23 | 2 |  |  |
| 51737579911 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51737579911 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51737579911 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51737579911 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51737579911 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51737579911 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51737579243#1** |  |  | 1 | 0 |  |  |
| 51737579243 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51737604673#1** |  |  | 4 | 0 |  |  |
| 51737604673 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/7c565fe1c62a9875d757bdaf6b29c3734ffc4ffb...5a88e872fb8896878e96d353042ffc4b920c2843` | 1 |  |  |  |
| 51737604673 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51737604673 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51737604673 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51737938073#1** |  |  | 37 | 0 | 37 | 3 |
| 51737938073 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51737938073 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 31 |  |  |  |
| 51737938073 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51737938073 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51737938073 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
