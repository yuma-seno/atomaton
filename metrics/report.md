# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,306 | 4.9% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,484 | 4.2% | 106 | 7,497 | 10 | 9.7 |
| Last year | 7,354 | 4.8% | 119 | 10,246 | 10 | 10.6 |
| All time | 7,354 | 4.8% | 119 | 10,246 | 10 | 10.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,003 |
| `failed` | 201 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

957 sessions.

**Ran to an end without a report:** 264 of 935 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,091,946,385 tokens** over 1,325 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.2% of that prompt was served from cache**, over the 1,316 of 1,325 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 491,725 | 1,640,702 | 5,663,406 | 14,418,214 | 1,091,946,385 |
| messages per session | 84 | 143 | 283 | 592 | 82,915 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 396 | 41.4% |
| `engineer` | 332 | 34.7% |
| `atomaton` | 189 | 19.7% |
| `architect` | 40 | 4.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,835 | 391 | 149 | 4% |
| `read` | 7,962 | 108 | 3 | 1.4% |
| `grep` | 3,695 | 248 | 4 | 6.7% |
| `check_merge_readiness` | 1,195 | 42 | 2 | 3.5% |
| `load_skill` | 1,111 | 15 | 2 | 1.4% |
| `get_job_log` | 945 | 7 | 0 | 0.7% |
| `get_issue_comments` | 936 | 17 | 2 | 1.8% |
| `edit` | 756 | 8 | 0 | 1.1% |
| `commit_and_push` | 692 | 60 | 3 | 8.7% |
| `get_pr` | 575 | 9 | 0 | 1.6% |
| `get_issue` | 549 | 5 | 0 | 0.9% |
| `merge_base_into_branch` | 520 | 66 | 6 | 12.7% |
| `get_pr_diff` | 473 | 2 | 0 | 0.4% |
| `list_workflow_runs` | 460 | 21 | 1 | 4.6% |
| `create_pr` | 424 | 84 | 1 | 19.8% |
| `get_workflow_run` | 371 | 9 | 1 | 2.4% |
| `search_issues` | 295 | 0 | 0 | 0% |
| `get_check_runs` | 273 | 13 | 0 | 4.8% |
| `update_pr` | 255 | 6 | 0 | 2.4% |
| `request_close_issue` | 224 | 4 | 0 | 1.8% |
| `fetch` | 218 | 12 | 0 | 5.5% |
| `delegate` | 215 | 0 | 0 | 0% |
| `get_branch` | 194 | 4 | 1 | 2.1% |
| `merge_pr` | 161 | 2 | 0 | 1.2% |
| `write` | 148 | 3 | 0 | 2% |
| `create_sub_issue` | 142 | 6 | 1 | 4.2% |
| `glob` | 129 | 2 | 0 | 1.6% |
| `get_pr_reviews` | 124 | 0 | 0 | 0% |
| `search_code` | 119 | 0 | 0 | 0% |
| `delegate_large` | 109 | 0 | 0 | 0% |
| `read_public_thread` | 99 | 0 | 0 | 0% |
| `list_prs` | 98 | 0 | 1 | 0% |
| `delegate_readonly_large` | 91 | 0 | 0 | 0% |
| `launch_sub_agent` | 91 | 13 | 1 | 14.3% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `get_issue_family` | 58 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `list_issues` | 32 | 0 | 0 | 0% |
| `search_public_issues` | 32 | 0 | 0 | 0% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `publish_draft` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,647 | 67.6% |
| `edit` | 1,828 | 18.6% |
| `open` | 709 | 7.2% |
| `search` | 390 | 4% |
| `verify` | 261 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 559 | 50.3% |
| `conventions` | 284 | 25.6% |
| `testing` | 114 | 10.3% |
| `object-design` | 86 | 7.7% |
| `invariant-shape` | 59 | 5.3% |
| `reference-repos` | 4 | 0.4% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |

## Last 30 days

2,370 sessions.

**Ran to an end without a report:** 616 of 2,308 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,457,903,174 tokens** over 2,800 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 2,775 of 2,800 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 588,701 | 2,761,734 | 9,765,436 | 35,882,108 | 3,457,903,174 |
| messages per session | 87 | 212 | 337 | 598 | 240,427 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 904 | 38.1% |
| `engineer` | 799 | 33.7% |
| `atomaton` | 562 | 23.7% |
| `architect` | 97 | 4.1% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,846 | 1,113 | 607 | 2.8% |
| `read` | 26,253 | 290 | 20 | 1.1% |
| `grep` | 12,939 | 419 | 26 | 3.2% |
| `edit` | 6,006 | 134 | 1 | 2.2% |
| `load_skill` | 2,447 | 16 | 4 | 0.7% |
| `check_merge_readiness` | 2,196 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,985 | 19 | 4 | 1% |
| `get_pr` | 1,625 | 15 | 4 | 0.9% |
| `commit_and_push` | 1,595 | 122 | 5 | 7.6% |
| `fetch` | 1,541 | 108 | 1 | 7% |
| `get_issue` | 1,439 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,322 | 52 | 0 | 3.9% |
| `create_pr` | 1,130 | 197 | 3 | 17.4% |
| `get_pr_diff` | 1,018 | 3 | 0 | 0.3% |
| `get_job_log` | 1,000 | 11 | 1 | 1.1% |
| `write` | 839 | 13 | 0 | 1.5% |
| `get_branch` | 799 | 9 | 1 | 1.1% |
| `request_close_issue` | 696 | 8 | 0 | 1.1% |
| `glob` | 679 | 3 | 1 | 0.4% |
| `list` | 635 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 633 | 79 | 9 | 12.5% |
| `search_issues` | 631 | 1 | 0 | 0.2% |
| `merge_pr` | 585 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 508 | 21 | 1 | 4.1% |
| `update_pr` | 493 | 26 | 0 | 5.3% |
| `search_code` | 463 | 0 | 2 | 0% |
| `get_workflow_run` | 416 | 9 | 3 | 2.2% |
| `create_sub_issue` | 358 | 14 | 2 | 3.9% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_pr_review_comments` | 284 | 0 | 1 | 0% |
| `launch_sub_agent` | 223 | 17 | 1 | 7.6% |
| `list_prs` | 222 | 0 | 5 | 0% |
| `delegate_large` | 165 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 142 | 0 | 0 | 0% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `read_public_thread` | 105 | 0 | 0 | 0% |
| `sync_branch` | 75 | 23 | 0 | 30.7% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `get_issue_family` | 58 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `publish_draft` | 30 | 6 | 0 | 20% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,400 | 71.3% |
| `edit` | 5,067 | 12.7% |
| `search` | 3,047 | 7.6% |
| `open` | 2,000 | 5% |
| `verify` | 1,332 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,129 | 46.1% |
| `conventions` | 996 | 40.7% |
| `testing` | 114 | 4.7% |
| `object-design` | 86 | 3.5% |
| `invariant-shape` | 77 | 3.1% |
| `web-search` | 16 | 0.7% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,702 sessions.

**Ran to an end without a report:** 682 of 2,627 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,620,576,161 tokens** over 3,224 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 3,197 of 3,224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,155,104 | 11,546,188 | 73,718,100 | 4,620,576,161 |
| messages per session | 90 | 227 | 396 | 731 | 295,451 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,042 | 38.6% |
| `engineer` | 912 | 33.8% |
| `atomaton` | 642 | 23.8% |
| `architect` | 98 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,763 | 1,295 | 730 | 2.7% |
| `read` | 32,880 | 324 | 20 | 1% |
| `grep` | 18,002 | 531 | 46 | 2.9% |
| `edit` | 8,319 | 179 | 1 | 2.2% |
| `fetch` | 2,620 | 207 | 1 | 7.9% |
| `load_skill` | 2,552 | 25 | 4 | 1% |
| `check_merge_readiness` | 2,424 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,349 | 19 | 14 | 0.8% |
| `get_pr` | 1,996 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,813 | 132 | 5 | 7.3% |
| `get_issue` | 1,806 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,685 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,322 | 258 | 3 | 19.5% |
| `get_pr_diff` | 1,164 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,014 | 4 | 2 | 0.4% |
| `get_branch` | 1,012 | 9 | 1 | 0.9% |
| `get_job_log` | 1,000 | 11 | 1 | 1.1% |
| `request_close_issue` | 813 | 9 | 0 | 1.1% |
| `search_issues` | 765 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 668 | 1 | 0 | 0.1% |
| `merge_pr` | 660 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 638 | 79 | 9 | 12.4% |
| `search_code` | 515 | 0 | 2 | 0% |
| `list_workflow_runs` | 508 | 21 | 1 | 4.1% |
| `update_pr` | 493 | 26 | 0 | 5.3% |
| `get_workflow_run` | 416 | 9 | 3 | 2.2% |
| `create_sub_issue` | 380 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 344 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 249 | 19 | 1 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 173 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 152 | 0 | 0 | 0% |
| `delegate_readonly_large` | 150 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 105 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 58 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,531 | 72.9% |
| `edit` | 5,796 | 11.9% |
| `search` | 3,584 | 7.3% |
| `open` | 2,273 | 4.7% |
| `verify` | 1,579 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,129 | 40.9% |
| `conventions` | 1,000 | 36.2% |
| `project/conventions` | 241 | 8.7% |
| `testing` | 114 | 4.1% |
| `object-design` | 86 | 3.1% |
| `invariant-shape` | 77 | 2.8% |
| `writing/japanese` | 33 | 1.2% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,881 sessions.

**Ran to an end without a report:** 682 of 2,627 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 179 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,620,576,161 tokens** over 3,224 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 3,197 of 3,224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,155,104 | 11,546,188 | 73,718,100 | 4,620,576,161 |
| messages per session | 85 | 222 | 394 | 731 | 296,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,070 | 37.1% |
| `engineer` | 1,033 | 35.9% |
| `atomaton` | 667 | 23.2% |
| `architect` | 102 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,763 | 1,295 | 730 | 2.7% |
| `read` | 32,880 | 324 | 20 | 1% |
| `grep` | 18,002 | 531 | 46 | 2.9% |
| `edit` | 8,319 | 179 | 1 | 2.2% |
| `fetch` | 2,620 | 207 | 1 | 7.9% |
| `load_skill` | 2,552 | 25 | 4 | 1% |
| `check_merge_readiness` | 2,424 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,349 | 19 | 14 | 0.8% |
| `get_pr` | 1,996 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,813 | 132 | 5 | 7.3% |
| `get_issue` | 1,806 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,685 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,322 | 258 | 3 | 19.5% |
| `get_pr_diff` | 1,164 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,014 | 4 | 2 | 0.4% |
| `get_branch` | 1,012 | 9 | 1 | 0.9% |
| `get_job_log` | 1,000 | 11 | 1 | 1.1% |
| `request_close_issue` | 813 | 9 | 0 | 1.1% |
| `search_issues` | 765 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 668 | 1 | 0 | 0.1% |
| `merge_pr` | 660 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 638 | 79 | 9 | 12.4% |
| `search_code` | 515 | 0 | 2 | 0% |
| `list_workflow_runs` | 508 | 21 | 1 | 4.1% |
| `update_pr` | 493 | 26 | 0 | 5.3% |
| `get_workflow_run` | 416 | 9 | 3 | 2.2% |
| `create_sub_issue` | 380 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 344 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 249 | 19 | 1 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 173 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 152 | 0 | 0 | 0% |
| `delegate_readonly_large` | 150 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 105 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 58 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,531 | 72.9% |
| `edit` | 5,796 | 11.9% |
| `search` | 3,584 | 7.3% |
| `open` | 2,273 | 4.7% |
| `verify` | 1,579 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,129 | 40.9% |
| `conventions` | 1,000 | 36.2% |
| `project/conventions` | 241 | 8.7% |
| `testing` | 114 | 4.1% |
| `object-design` | 86 | 3.1% |
| `invariant-shape` | 77 | 2.8% |
| `writing/japanese` | 33 | 1.2% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-26 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-26 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-26 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-26 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-26 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-26 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-26 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| `atomaton-github-mcp/check_merge_readiness` | 167 | 1681 | 10.1 | `api graphql` 287, `pr view` 202, `api repos/:repo/issues/:n/comments` 168, `api repos/:repo/actions/runs` 167, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 167, `api repos/:repo/pulls/:n/files` 167, `api repos/:repo/rules/branches/main` 63, `api repos/:repo/rules/branches/atomaton/issue-2350` 56, `api repos/:repo/collaborators/yuma-seno/permission` 21, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/rules/branches/atomaton/issue-2286` 5, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 294 | 1281 | 4.4 | `api graphql` 987, `issue view` 294 |
| `atomaton-github-mcp/get_issue` | 147 | 746 | 5.1 | `api graphql` 599, `issue view` 147 |
| `atomaton-github-mcp/request_close_issue` | 33 | 711 | 21.5 | `api graphql` 357, `api repos/:repo/issues/:n/comments` 126, `api repos/:repo/issues/:n` 65, `issue comment` 51, `issue view` 33, `issue close` 19, `api repos/:repo/collaborators/yuma-seno/permission` 14, `workflow run` 9, `run list` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1 |
| `atomaton-github-mcp/merge_pr` | 32 | 693 | 21.7 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 141, `api repos/:repo/issues/:n` 50, `pr view` 39, `workflow run` 34, `api repos/:repo/actions/runs` 31, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 31, `api repos/:repo/pulls/:n/files` 31, `api repos/:repo/pulls` 16, `pr merge` 16, `issue comment` 15, `api repos/:repo/rules/branches/main` 14, `api repos/:repo/collaborators/yuma-seno/permission` 13, `api repos/:repo/rules/branches/atomaton/issue-2350` 6, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `workflow view` 3, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1, `api repos/:repo/rules/branches/atomaton/issue-2286` 1 |
| `atomaton-github-mcp/get_job_log` | 547 | 547 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 547 |
| `atomaton-github-mcp/create_pr` | 40 | 546 | 13.7 | `api repos/:repo/issues/:n/comments` 117, `api graphql` 61, `api repos/:repo/collaborators` 39, `api repos/:repo/issues/:n` 39, `api repos/:repo/issues/comments/:n` 39, `api repos/:repo/pulls/:n/files` 39, `issue comment` 39, `pr create` 39, `run list` 39, `workflow run` 39, `api repos/:repo/pulls` 22, `api repos/:repo/actions/runs/:n/jobs` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/commit_and_push` | 84 | 424 | 5.0 | `pr list` 84, `api graphql` 61, `api repos/:repo/issues/:n/comments` 46, `api repos/:repo/pulls/:n/files` 46, `run list` 46, `workflow run` 46, `api repos/:repo/pulls` 21, `api repos/:repo/actions/runs/:n/jobs` 13, `api repos/:repo/git/refs` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 13 | 385 | 29.6 | `api graphql` 144, `api repos/:repo/issues/:n/comments` 94, `api repos/:repo/issues/:n` 45, `workflow run` 19, `issue comment` 16, `issue edit` 15, `label create` 15, `api repos/:repo/collaborators/yuma-seno/permission` 13, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `workflow view` 4, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-search-mcp/search_issues` | 63 | 351 | 5.6 | `api repos/:repo/issues/:n/comments` 238, `api repos/:repo/issues` 111, `api rate_limit` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 116 | 281 | 2.4 | `api repos/:repo/issues/:n` 116, `api repos/:repo/issues/:n/comments` 116, `api repos/:repo/pulls/:n/reviews` 49 |
| `atomaton-github-mcp/create_sub_issue` | 28 | 252 | 9.0 | `api graphql` 84, `api repos/:repo/collaborators` 28, `api repos/:repo/issues/:n` 28, `api repos/:repo/issues/:n/comments` 28, `issue create` 28, `issue list` 28, `label create` 28 |
| `atomaton-github-mcp/update_pr` | 41 | 205 | 5.0 | `api repos/:repo/collaborators` 41, `api repos/:repo/issues/:n` 41, `api repos/:repo/issues/:n/comments` 41, `pr edit` 41, `pr view` 41 |
| `atomaton-github-mcp/merge_base_into_branch` | 27 | 153 | 5.7 | `api graphql` 34, `pr list` 20, `pr view` 16, `api repos/:repo/pulls` 14, `api repos/:repo/issues/:n/comments` 13, `api repos/:repo/pulls/:n/files` 12, `run list` 12, `workflow run` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 9, `api repos/:repo/actions/runs/:n/jobs` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2 |
| `atomaton-github-mcp/get_pr` | 139 | 139 | 1.0 | `pr view` 139 |
| `atomaton-github-mcp/get_workflow_run` | 59 | 118 | 2.0 | `api repos/:repo/actions/runs/:n` 59, `api repos/:repo/actions/runs/:n/jobs` 59 |
| `atomaton-github-mcp/get_pr_diff` | 90 | 90 | 1.0 | `api repos/:repo/pulls/:n` 90 |
| `atomaton-github-public-mcp/search_public_issues` | 39 | 78 | 2.0 | `api rate_limit` 39, `api search/issues` 39 |
| `atomaton-github-mcp/get_pr_reviews` | 67 | 67 | 1.0 | `pr view` 67 |
| `atomaton-github-mcp/list_workflow_runs` | 42 | 42 | 1.0 | `api repos/:repo/actions/runs` 22, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 14, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 3 |
| `atomaton-github-mcp/get_check_runs` | 40 | 40 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_branch` | 23 | 23 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/main` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2286` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2350` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2397` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/list_prs` | 12 | 18 | 1.5 | `pr list` 12, `api graphql` 6 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 2 | 3 | 1.5 | `issue list` 2, `api graphql` 1 |
| `atomaton-files-mcp/read` | 2959 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 2138 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 877 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 743 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 664 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 124 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 51 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 35 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 28 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 25 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 22 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 21 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 18 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 16 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 14 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 9 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 2 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1761 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 455 |
| Atomaton Runner | `api graphql` | 273 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 187 |
| Atomaton Runner | `run list` | 152 |
| Atomaton Runner | `pr view` | 92 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 71 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 68 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 38 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 35 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 30 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 30 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 23 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2286` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Runner | `pr list` | 18 |
| Atomaton Runner | `workflow run` | 18 |
| Atomaton Runner | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators` | 14 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` | 10 |
| Atomaton Runner | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` | 6 |
| Atomaton Runner | `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2381/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2286` | 1 |
| Atomaton Runner | `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/refs/pull/:n/head/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-1915` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2423` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 678 |
| Atomaton Patrol | `api graphql` | 260 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 220 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 87 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 23 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5fdc1e7d2884e32c20065faff59fff5c44ce1f09/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a0f5188095e1ccb1cffa1f6108211c5e7bb51931/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2286` | 1 |
| **Atomaton Manual Comment** | (all) | 447 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 169 |
| Atomaton Manual Comment | `api graphql` | 106 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 43 |
| Atomaton Manual Comment | `run list` | 30 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `pr list` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `pr create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/commits/32dc7fb27/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/commits/924287adb/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| **Atomaton Validate PR** | (all) | 349 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Validate PR | `pr view` | 44 |
| Atomaton Validate PR | `api graphql` | 33 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `workflow run` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Validate PR | `release download` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/5fdc1e7d2884e32c20065faff59fff5c44ce1f09/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/4fb39583a988e85d414b254aed28bab5aa7965ba...451438c24296970c5c977ee1180bc4b0898e6d0e` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2286` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/a0f5188095e1ccb1cffa1f6108211c5e7bb51931/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/32dc7fb2772b8a6e2054f711c74ef53e9da607ff...a0f5188095e1ccb1cffa1f6108211c5e7bb51931` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/4fb39583a988e85d414b254aed28bab5aa7965ba...da53486df8e4136094a406b9c892b268ea062276` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a65977509aa67fa17ae0a210e63e52a720991a5e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f074adfc0d267573f68431e9453b1cebc42dea53/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/32dc7fb2772b8a6e2054f711c74ef53e9da607ff...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/56f671b7ab47791f10667976070d3c9aa66cf49e...a65977509aa67fa17ae0a210e63e52a720991a5e` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/4fb39583a988e85d414b254aed28bab5aa7965ba...d9c7770060f0c1be42ec6c5cd4cee8b8ba034405` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5ef58dce5a71774fd298e2f2df854c1a95955724...d9c7770060f0c1be42ec6c5cd4cee8b8ba034405` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/c4cb416a85b8a5d6b600e3eeda6ac04ad87d450e...18355397a94009c175d480d4b43cc09c3d345215` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 48 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Sub-Issue Closed | `api graphql` | 17 |
| Atomaton Sub-Issue Closed | `pr list` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 1 |
| **Atomaton Check** | (all) | 38 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Check | `run list` | 5 |
| Atomaton Check | `workflow run` | 5 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5fdc1e7d2884e32c20065faff59fff5c44ce1f09/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a0f5188095e1ccb1cffa1f6108211c5e7bb51931/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` | 1 |
| **Atomaton Merge Queue** | (all) | 20 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `pr view` | 2 |
| Atomaton Merge Queue | `api graphql` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 3346 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 17:00 | 67 | 4773 | 1164 | Atomaton Validate PR: 379, Atomaton Run Watch: 18, Atomaton Entry: 202, Atomaton Manual Comment: 495, Atomaton Check: 98, Atomaton Runner: 2270, Atomaton Patrol: 1267, Atomaton PR Closed: 7, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton PR Entry: 9, Atomaton Update: 19, Atomaton New Release: 4 |
| 2026-12-26 18:00 | 102 | 7301 | 1713 | Atomaton Validate PR: 673, Atomaton PR Closed: 29, Atomaton Patrol: 1528, Atomaton Check: 102, Atomaton Deploy: 14, Atomaton Runner: 4441, Atomaton Manual Comment: 361, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton Merge Queue: 145, Atomaton PR Entry: 5 |
| 2026-12-26 19:00 | 88 | 4945 | 1215 | Atomaton Validate PR: 572, Atomaton Manual Comment: 6, Atomaton Sub-Issue Closed: 126, Atomaton Merge Queue: 281, Atomaton Patrol: 1598, Atomaton Check: 113, Atomaton Runner: 2198, Atomaton New Release: 4, Atomaton Deploy Entry: 1, Atomaton Update: 19, Atomaton Deploy: 10, Atomaton PR Entry: 8, Atomaton PR Closed: 9 |
| 2026-12-26 20:00 | 11 | 1214 | 440 | Atomaton Validate PR: 22, Atomaton Check: 7, Atomaton PR Entry: 5, Atomaton Patrol: 1058, Atomaton PR Closed: 22, Atomaton Deploy Entry: 1, Atomaton Deploy: 4, Atomaton Runner: 93, Atomaton New Release: 2 |
| 2026-12-26 21:00 | 39 | 2669 | 707 | Atomaton Patrol: 1076, Atomaton Manual Comment: 887, Atomaton Validate PR: 247, Atomaton Check: 29, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 71, Atomaton Runner: 357 |
| 2026-12-26 22:00 | 35 | 2396 | 540 | Atomaton Validate PR: 208, Atomaton Patrol: 678, Atomaton Check: 30, Atomaton Deploy: 3, Atomaton Runner: 1404, Atomaton Sub-Issue Closed: 48, Atomaton Manual Comment: 3, Atomaton Merge Queue: 20, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 17:00 | 4088 / 5000 | 4445 / 5000 | 27 / 30 | 10 / 10 | 4755 / 5000 | 4870 / 5000 |
| 2026-12-26 18:00 | 4029 / 5000 | 4391 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 19:00 | 3869 / 5000 | 4385 / 5000 | 30 / 30 | 10 / 10 | 4773 / 5000 | 4879 / 5000 |
| 2026-12-26 20:00 | 4831 / 5000 | 4868 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 21:00 | 4573 / 5000 | 4719 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 22:00 | 4510 / 5000 | 4688 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52015499989#1** |  |  | 102 | 19 | -354 | -229 |
| 52015499989 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 52015499989 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 2 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52015499989 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **52016518657#1** |  |  | 51 | 11 |  |  |
| 52016518657 | Atomaton Validate PR / machinery | `api repos/:repo/compare/4fb39583a988e85d414b254aed28bab5aa7965ba...451438c24296970c5c977ee1180bc4b0898e6d0e` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 2 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/compare/4fb39583a988e85d414b254aed28bab5aa7965ba...451438c24296970c5c977ee1180bc4b0898e6d0e` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2286` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52016518657 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52016774445#1** |  |  | 8 | 1 |  |  |
| 52016774445 | Atomaton Validate PR / validate | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 2 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52016774445 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52016039592#1** |  |  | 172 | 36 | 71 | 73 |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 37 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52016039592 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52016039592 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` | 5 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2286` | 5 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` | 3 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52016039592 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52016039592 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52016039592 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52013520648#1** |  |  | 190 | 39 | -172 | -118 |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 75 |  |  |  |
| 52013520648 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 52013520648 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 52013520648 | Atomaton Runner / run | `pr list` | 4 |  |  |  |
| 52013520648 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 3 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 52013520648 | Atomaton Runner / run | `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` | 1 |  |  |  |
| 52013520648 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **52017094598#1** |  |  | 3 | 0 |  |  |
| 52017094598 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52017094598 | Atomaton Check / signal-validation | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 1 |  |  |  |
| 52017094598 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| **52016823687#1** |  |  | 163 | 36 | 73 | 36 |
| 52016823687 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52016823687 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 52016823687 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` | 7 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2286` | 7 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` | 4 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2423` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 52016823687 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52017675148#1** |  |  | 20 | 1 |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 52017675148 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **52016940323#1** |  |  | 129 | 22 | 82 | 45 |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 52016940323 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 52016940323 | Atomaton Runner / run | `run list` | 11 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` | 6 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` | 4 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 52016940323 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52016940323 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2381/check-runs` | 1 |  |  |  |
| 52016940323 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 52016940323 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **52017738627#1** |  |  | 0 | 0 |  |  |
| **52017738052#1** |  |  | 0 | 0 |  |  |
| **52017752998#1** |  |  | 13 | 1 |  |  |
| 52017752998 | Atomaton Validate PR / machinery | `api repos/:repo/compare/56f671b7ab47791f10667976070d3c9aa66cf49e...a65977509aa67fa17ae0a210e63e52a720991a5e` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `api repos/:repo/commits/a65977509aa67fa17ae0a210e63e52a720991a5e/check-runs` | 2 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `api repos/:repo/compare/56f671b7ab47791f10667976070d3c9aa66cf49e...a65977509aa67fa17ae0a210e63e52a720991a5e` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2286` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52017752998 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52017773345#1** |  |  | 8 | 1 |  |  |
| 52017773345 | Atomaton Validate PR / validate | `api repos/:repo/commits/f074adfc0d267573f68431e9453b1cebc42dea53/check-runs` | 2 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52017773345 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52018040555#1** |  |  | 0 | 0 |  |  |
| **52018080350#1** |  |  | 0 | 0 |  |  |
| **52017422157#1** |  |  | 108 | 16 | 62 | 37 |
| 52017422157 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 52017422157 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` | 2 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52017422157 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2286` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/commits/refs/pull/:n/head/check-runs` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52017422157 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **52018488315#1** |  |  | 13 | 1 |  |  |
| 52018488315 | Atomaton Validate PR / machinery | `api repos/:repo/compare/32dc7fb2772b8a6e2054f711c74ef53e9da607ff...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` | 2 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `api repos/:repo/compare/32dc7fb2772b8a6e2054f711c74ef53e9da607ff...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52018488315 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52012778960#1** |  |  | 251 | 42 | 19 | -31 |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 122 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 22 |  |  |  |
| 52012778960 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 52012778960 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` | 3 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 52012778960 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 52012778960 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52012778960 | Atomaton Runner / run | `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` | 1 |  |  |  |
| 52012778960 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **52018723432#1** |  |  | 0 | 0 |  |  |
| **52018931815#1** |  |  | 46 | 0 | 44 | 4 |
| 52018931815 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52018931815 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52018931815 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 36 |  |  |  |
| 52018931815 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52018931815 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52018931815 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52018931815 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
