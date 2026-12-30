# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,197 | 7.3% | 124 | 7,497 | 13 | 8.8 |
| Last 30 days | 6,476 | 4% | 106 | 7,497 | 10 | 9.8 |
| Last year | 7,573 | 4.8% | 120 | 10,246 | 10 | 10.6 |
| All time | 7,573 | 4.8% | 120 | 10,246 | 10 | 10.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,210 |
| `failed` | 213 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

618 sessions.

**Ran to an end without a report:** 155 of 597 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**715,867,926 tokens** over 728 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 727 of 728 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 616,766 | 1,846,318 | 8,169,169 | 14,418,214 | 715,867,926 |
| messages per session | 95 | 135 | 279 | 592 | 61,021 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 297 | 48.1% |
| `engineer` | 218 | 35.3% |
| `atomaton` | 83 | 13.4% |
| `architect` | 20 | 3.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,574 | 241 | 96 | 3.7% |
| `read` | 6,514 | 59 | 1 | 0.9% |
| `grep` | 2,735 | 154 | 0 | 5.6% |
| `load_skill` | 1,051 | 3 | 1 | 0.3% |
| `check_merge_readiness` | 910 | 15 | 1 | 1.6% |
| `get_job_log` | 891 | 8 | 0 | 0.9% |
| `get_issue_comments` | 746 | 6 | 1 | 0.8% |
| `get_pr` | 470 | 1 | 0 | 0.2% |
| `commit_and_push` | 458 | 34 | 3 | 7.4% |
| `get_issue` | 415 | 2 | 0 | 0.5% |
| `get_pr_diff` | 379 | 0 | 0 | 0% |
| `merge_base_into_branch` | 354 | 12 | 0 | 3.4% |
| `list_workflow_runs` | 329 | 13 | 1 | 4% |
| `edit` | 304 | 2 | 0 | 0.7% |
| `get_workflow_run` | 273 | 3 | 0 | 1.1% |
| `get_check_runs` | 226 | 10 | 0 | 4.4% |
| `create_pr` | 219 | 14 | 0 | 6.4% |
| `search_issues` | 207 | 0 | 0 | 0% |
| `update_pr` | 207 | 1 | 0 | 0.5% |
| `fetch` | 152 | 9 | 0 | 5.9% |
| `get_branch` | 133 | 0 | 1 | 0% |
| `get_pr_reviews` | 124 | 0 | 0 | 0% |
| `read_public_thread` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 1 | 0 | 0.9% |
| `merge_pr` | 87 | 1 | 0 | 1.1% |
| `write` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `glob` | 84 | 0 | 0 | 0% |
| `list_prs` | 79 | 0 | 1 | 0% |
| `delegate` | 78 | 0 | 0 | 0% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `get_issue_family` | 68 | 0 | 0 | 0% |
| `delegate_readonly_large` | 67 | 0 | 0 | 0% |
| `search_code` | 55 | 0 | 0 | 0% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `create_root_issue` | 46 | 0 | 0 | 0% |
| `list_pr_review_comments` | 40 | 0 | 0 | 0% |
| `search_public_issues` | 36 | 0 | 0 | 0% |
| `list_issues` | 28 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `sync_branch` | 18 | 2 | 0 | 11.1% |
| `edit_sub_issue_body` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 9 | 1 | 0 | 11.1% |
| `reload_environment` | 8 | 5 | 0 | 62.5% |
| `search_remote_code` | 7 | 2 | 0 | 28.6% |
| `publish_draft` | 6 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,237 | 64.5% |
| `edit` | 1,466 | 22.3% |
| `open` | 450 | 6.8% |
| `search` | 219 | 3.3% |
| `verify` | 202 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 477 | 45.4% |
| `conventions` | 242 | 23% |
| `testing` | 148 | 14.1% |
| `object-design` | 117 | 11.1% |
| `invariant-shape` | 58 | 5.5% |
| `reference-repos` | 4 | 0.4% |
| `screenshot` | 3 | 0.3% |
| `atomaton-surface` | 1 | 0.1% |
| `diagram` | 1 | 0.1% |

## Last 30 days

2,326 sessions.

**Ran to an end without a report:** 604 of 2,265 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,378,739,134 tokens** over 2,759 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 2,734 of 2,759 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 584,387 | 2,735,451 | 9,765,436 | 35,882,108 | 3,378,739,134 |
| messages per session | 87 | 210 | 337 | 598 | 234,054 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 891 | 38.3% |
| `engineer` | 794 | 34.1% |
| `atomaton` | 534 | 23% |
| `architect` | 99 | 4.3% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,584 | 1,108 | 580 | 2.9% |
| `read` | 25,355 | 285 | 20 | 1.1% |
| `grep` | 12,231 | 411 | 22 | 3.4% |
| `edit` | 5,500 | 124 | 1 | 2.3% |
| `load_skill` | 2,467 | 16 | 4 | 0.6% |
| `check_merge_readiness` | 2,198 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,926 | 19 | 4 | 1% |
| `commit_and_push` | 1,580 | 118 | 5 | 7.5% |
| `get_pr` | 1,566 | 14 | 4 | 0.9% |
| `fetch` | 1,447 | 105 | 1 | 7.3% |
| `get_issue` | 1,356 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,251 | 49 | 0 | 3.9% |
| `create_pr` | 1,108 | 189 | 3 | 17.1% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `get_pr_diff` | 998 | 3 | 0 | 0.3% |
| `write` | 809 | 12 | 0 | 1.5% |
| `get_branch` | 769 | 9 | 1 | 1.2% |
| `request_close_issue` | 666 | 9 | 0 | 1.4% |
| `merge_base_into_branch` | 632 | 78 | 9 | 12.3% |
| `glob` | 624 | 3 | 1 | 0.5% |
| `search_issues` | 612 | 1 | 0 | 0.2% |
| `merge_pr` | 566 | 5 | 0 | 0.9% |
| `list` | 555 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 548 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `update_pr` | 512 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `search_code` | 391 | 0 | 2 | 0% |
| `create_sub_issue` | 362 | 14 | 2 | 3.9% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_pr_review_comments` | 258 | 0 | 1 | 0% |
| `launch_sub_agent` | 225 | 17 | 1 | 7.6% |
| `list_prs` | 208 | 0 | 5 | 0% |
| `delegate_large` | 165 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 128 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `search_remote_code` | 117 | 32 | 0 | 27.4% |
| `delegate_readonly` | 106 | 0 | 0 | 0% |
| `sync_branch` | 70 | 21 | 0 | 30% |
| `get_issue_family` | 68 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `publish_draft` | 34 | 6 | 0 | 17.6% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 15 | 0 | 1 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,374 | 70.9% |
| `edit` | 5,046 | 13.1% |
| `search` | 2,892 | 7.5% |
| `open` | 1,978 | 5.1% |
| `verify` | 1,294 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,108 | 44.9% |
| `conventions` | 963 | 39% |
| `testing` | 148 | 6% |
| `object-design` | 117 | 4.7% |
| `invariant-shape` | 87 | 3.5% |
| `web-search` | 15 | 0.6% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `pipeline-setup` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,759 sessions.

**Ran to an end without a report:** 699 of 2,683 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,670,153,387 tokens** over 3,278 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,251 of 3,278 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 642,261 | 3,138,778 | 11,546,188 | 73,718,100 | 4,670,153,387 |
| messages per session | 90 | 225 | 396 | 731 | 300,434 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,068 | 38.7% |
| `engineer` | 936 | 33.9% |
| `atomaton` | 647 | 23.5% |
| `architect` | 100 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,454 | 1,326 | 740 | 2.7% |
| `read` | 33,311 | 326 | 20 | 1% |
| `grep` | 18,188 | 542 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,717 | 25 | 4 | 0.9% |
| `fetch` | 2,642 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,487 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,386 | 19 | 14 | 0.8% |
| `get_pr` | 2,029 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,858 | 132 | 5 | 7.1% |
| `get_issue` | 1,827 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,707 | 67 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,348 | 258 | 3 | 19.1% |
| `get_pr_diff` | 1,183 | 6 | 0 | 0.5% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `write` | 1,064 | 15 | 0 | 1.4% |
| `get_branch` | 1,030 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,015 | 4 | 2 | 0.4% |
| `request_close_issue` | 823 | 10 | 0 | 1.2% |
| `search_issues` | 776 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 686 | 1 | 0 | 0.1% |
| `merge_pr` | 675 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 643 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `search_code` | 515 | 0 | 2 | 0% |
| `update_pr` | 512 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 395 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 346 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 259 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 174 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 159 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 84 | 2 | 0 | 2.4% |
| `get_issue_family` | 68 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 15 | 0 | 1 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `other` | 35,953 | 72.7% |
| `edit` | 6,001 | 12.1% |
| `search` | 3,601 | 7.3% |
| `open` | 2,305 | 4.7% |
| `verify` | 1,594 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,176 | 40.2% |
| `conventions` | 1,042 | 35.6% |
| `project/conventions` | 241 | 8.2% |
| `testing` | 148 | 5.1% |
| `object-design` | 117 | 4% |
| `invariant-shape` | 87 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,961 sessions.

**Ran to an end without a report:** 699 of 2,683 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 202 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,670,153,387 tokens** over 3,278 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,251 of 3,278 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 642,261 | 3,138,778 | 11,546,188 | 73,718,100 | 4,670,153,387 |
| messages per session | 85 | 220 | 388 | 731 | 301,341 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,103 | 37.3% |
| `engineer` | 1,072 | 36.2% |
| `atomaton` | 672 | 22.7% |
| `architect` | 105 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,454 | 1,326 | 740 | 2.7% |
| `read` | 33,311 | 326 | 20 | 1% |
| `grep` | 18,188 | 542 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,717 | 25 | 4 | 0.9% |
| `fetch` | 2,642 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,487 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,386 | 19 | 14 | 0.8% |
| `get_pr` | 2,029 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,858 | 132 | 5 | 7.1% |
| `get_issue` | 1,827 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,707 | 67 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,348 | 258 | 3 | 19.1% |
| `get_pr_diff` | 1,183 | 6 | 0 | 0.5% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `write` | 1,064 | 15 | 0 | 1.4% |
| `get_branch` | 1,030 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,015 | 4 | 2 | 0.4% |
| `request_close_issue` | 823 | 10 | 0 | 1.2% |
| `search_issues` | 776 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 686 | 1 | 0 | 0.1% |
| `merge_pr` | 675 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 643 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `search_code` | 515 | 0 | 2 | 0% |
| `update_pr` | 512 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 395 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 346 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 259 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 174 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 159 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 84 | 2 | 0 | 2.4% |
| `get_issue_family` | 68 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 15 | 0 | 1 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `other` | 35,953 | 72.7% |
| `edit` | 6,001 | 12.1% |
| `search` | 3,601 | 7.3% |
| `open` | 2,305 | 4.7% |
| `verify` | 1,594 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,176 | 40.2% |
| `conventions` | 1,042 | 35.6% |
| `project/conventions` | 241 | 8.2% |
| `testing` | 148 | 5.1% |
| `object-design` | 117 | 4% |
| `invariant-shape` | 87 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-30 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-30 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-30 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-30 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-30 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-30 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-30 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 224 | 2252 | 10.1 | `api graphql` 397, `pr view` 260, `api repos/:repo/issues/:n/comments` 225, `api repos/:repo/actions/runs` 224, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 224, `api repos/:repo/pulls/:n/files` 224, `api repos/:repo/rules/branches/atomaton/issue-2350` 68, `api repos/:repo/rules/branches/main` 67, `api repos/:repo/collaborators/yuma-seno/permission` 25, `api repos/:repo/rules/branches/atomaton/issue-2146` 21, `api repos/:repo/rules/branches/atomaton/issue-2286` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 6, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/rules/branches/atomaton/issue-2148` 5, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 4, `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` 4, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 4, `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` 4, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/740f21b8e0a35ef5bd48818265d684f6bfef0868/check-runs` 3, `api repos/:repo/commits/7f5dd517ee835293cb557b10b21433a9b848267e/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 3, `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` 3, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2146...740f21b8e0a35ef5bd48818265d684f6bfef0868` 3, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2286...7f5dd517ee835293cb557b10b21433a9b848267e` 3, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 3, `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/rules/branches/atomaton/issue-2217` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71/check-runs` 2, `api repos/:repo/commits/4a6247270632503dab230bac80cac7de8b7ee9ac/check-runs` 2, `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/ccda33044ccb2910a2457c6caf3e68fa72a51a5f/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-2146...ccda33044ccb2910a2457c6caf3e68fa72a51a5f` 2, `api repos/:repo/compare/atomaton/issue-2286...4a6247270632503dab230bac80cac7de8b7ee9ac` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 2, `api repos/:repo/compare/atomaton/issue-2350...3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71` 2, `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/16005d0e09bf5749ab1d63a767d0b16db897555c/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/82143bd5f0a555c7caec433d35b7a39f5238d3f5/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2146...60d4e2d971c25a79c6f4387bc2c328008a380e91` 1, `api repos/:repo/compare/atomaton/issue-2146...9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b` 1, `api repos/:repo/compare/atomaton/issue-2148...16005d0e09bf5749ab1d63a767d0b16db897555c` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...82143bd5f0a555c7caec433d35b7a39f5238d3f5` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 353 | 1562 | 4.4 | `api graphql` 1209, `issue view` 353 |
| `atomaton-github-mcp/request_close_issue` | 43 | 1165 | 27.1 | `api graphql` 542, `api repos/:repo/issues/:n/comments` 288, `api repos/:repo/issues/:n` 89, `issue comment` 68, `issue view` 43, `run list` 28, `issue close` 27, `api repos/:repo/collaborators/yuma-seno/permission` 21, `workflow run` 16, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1 |
| `atomaton-github-mcp/merge_pr` | 46 | 1116 | 24.3 | `api graphql` 285, `api repos/:repo/issues/:n/comments` 237, `api repos/:repo/issues/:n` 89, `pr view` 53, `workflow run` 50, `api repos/:repo/actions/runs` 45, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 45, `api repos/:repo/pulls/:n/files` 45, `api repos/:repo/pulls` 29, `pr merge` 29, `api repos/:repo/collaborators/yuma-seno/permission` 24, `api repos/:repo/rules/branches/main` 17, `issue comment` 16, `api repos/:repo/rules/branches/atomaton/issue-2350` 8, `workflow view` 5, `api repos/:repo/rules/branches/atomaton/issue-2217` 3, `api repos/:repo/rules/branches/atomaton/issue-2286` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/git/refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397-2` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2438` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-2146` 2, `api repos/:repo/rules/branches/atomaton/issue-2148` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 1, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 1, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 1, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2446` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_issue` | 174 | 876 | 5.0 | `api graphql` 702, `issue view` 174 |
| `atomaton-github-mcp/create_pr` | 55 | 761 | 13.8 | `api repos/:repo/issues/:n/comments` 162, `api graphql` 87, `api repos/:repo/collaborators` 54, `api repos/:repo/issues/:n` 54, `api repos/:repo/issues/comments/:n` 54, `api repos/:repo/pulls/:n/files` 54, `issue comment` 54, `pr create` 54, `run list` 54, `workflow run` 54, `api repos/:repo/pulls` 33, `api repos/:repo/actions/runs/:n/jobs` 14, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_job_log` | 699 | 699 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 699 |
| `atomaton-github-mcp/commit_and_push` | 110 | 555 | 5.0 | `pr list` 110, `api graphql` 87, `api repos/:repo/issues/:n/comments` 56, `api repos/:repo/pulls/:n/files` 56, `run list` 56, `workflow run` 56, `api repos/:repo/pulls` 31, `api repos/:repo/actions/runs/:n/jobs` 16, `api repos/:repo/git/refs` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 23 | 553 | 24.0 | `api graphql` 184, `api repos/:repo/issues/:n/comments` 129, `api repos/:repo/issues/:n` 61, `issue comment` 33, `workflow run` 29, `api repos/:repo/collaborators/yuma-seno/permission` 23, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 22, `issue edit` 18, `label create` 18, `workflow view` 11, `api repos/:repo/git/ref/heads/atomaton/issue-2217` 4, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 3, `run list` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2146` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2148` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-search-mcp/search_issues` | 73 | 491 | 6.7 | `api repos/:repo/issues/:n/comments` 316, `api repos/:repo/issues` 171, `api rate_limit` 4 |
| `atomaton-github-mcp/create_sub_issue` | 43 | 387 | 9.0 | `api graphql` 129, `api repos/:repo/collaborators` 43, `api repos/:repo/issues/:n` 43, `api repos/:repo/issues/:n/comments` 43, `issue create` 43, `issue list` 43, `label create` 43 |
| `atomaton-github-public-mcp/read_public_thread` | 138 | 327 | 2.4 | `api repos/:repo/issues/:n` 138, `api repos/:repo/issues/:n/comments` 138, `api repos/:repo/pulls/:n/reviews` 51 |
| `atomaton-github-mcp/update_pr` | 51 | 255 | 5.0 | `api repos/:repo/collaborators` 51, `api repos/:repo/issues/:n` 51, `api repos/:repo/issues/:n/comments` 51, `pr edit` 51, `pr view` 51 |
| `atomaton-github-mcp/merge_base_into_branch` | 30 | 178 | 5.9 | `api graphql` 42, `pr list` 23, `api repos/:repo/pulls` 18, `pr view` 17, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 12, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2 |
| `atomaton-github-mcp/get_pr` | 171 | 171 | 1.0 | `pr view` 171 |
| `atomaton-github-mcp/get_workflow_run` | 74 | 148 | 2.0 | `api repos/:repo/actions/runs/:n` 74, `api repos/:repo/actions/runs/:n/jobs` 74 |
| `atomaton-github-mcp/get_pr_diff` | 113 | 113 | 1.0 | `api repos/:repo/pulls/:n` 113 |
| `atomaton-github-mcp/get_pr_reviews` | 87 | 87 | 1.0 | `pr view` 87 |
| `atomaton-github-public-mcp/search_public_issues` | 43 | 86 | 2.0 | `api rate_limit` 43, `api search/issues` 43 |
| `atomaton-github-mcp/get_check_runs` | 61 | 61 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2434/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2397-2/check-runs` 2, `api repos/:repo/commits/:n/check-runs` 1, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/1d7360cc7/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/32a8d2d82/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/463a803581d5be6ef6ed9ec64b15b7d3d391a034/check-runs` 1, `api repos/:repo/commits/4d693c1a1/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/687afb6e/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/9ff75e906d735ae5722336c5f16c6eef6b03fa52/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2217/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2422/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2435/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2436/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2438/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2444/check-runs` 1, `api repos/:repo/commits/c7f29709b/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/e44aa3cab71e1cb31b2b26d580c906168d4cbb87/check-runs` 1, `api repos/:repo/commits/e645fca0a/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 53 | 53 | 1.0 | `api repos/:repo/actions/runs` 29, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 17, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3 |
| `atomaton-github-mcp/get_branch` | 38 | 38 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2350` 3, `api repos/:repo/branches/atomaton/issue-2435` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2286` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2397` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/main` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2146` 1, `api repos/:repo/branches/atomaton/issue-2148` 1, `api repos/:repo/branches/atomaton/issue-2217` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2422` 1, `api repos/:repo/branches/atomaton/issue-2424` 1, `api repos/:repo/branches/atomaton/issue-2434` 1, `api repos/:repo/branches/atomaton/issue-2436` 1, `api repos/:repo/branches/atomaton/issue-2438` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/edit_sub_issue_body` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue edit` 4 |
| `atomaton-github-mcp/list_prs` | 13 | 20 | 1.5 | `pr list` 13, `api graphql` 7 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-files-mcp/read` | 3508 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 2851 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 1212 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 957 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 917 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 126 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 68 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 61 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 47 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit@untrusted` | 44 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 30 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 29 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 23 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 22 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 16 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 11 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 5 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 2 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2395 |
| Atomaton Runner | `api graphql` | 582 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 546 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 265 |
| Atomaton Runner | `run list` | 212 |
| Atomaton Runner | `pr view` | 97 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 52 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 50 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 44 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 39 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 36 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2146` | 36 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 35 |
| Atomaton Runner | `api rate_limit` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 29 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 20 |
| Atomaton Runner | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 19 |
| Atomaton Runner | `pr list` | 18 |
| Atomaton Runner | `issue view` | 17 |
| Atomaton Runner | `workflow run` | 16 |
| Atomaton Runner | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` | 13 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` | 10 |
| Atomaton Runner | `issue comment` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 8 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2217` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` | 4 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2435` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `issue close` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `workflow view` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` | 2 |
| Atomaton Runner | `issue edit` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2436` | 1 |
| Atomaton Runner | `api repos/:repo/commits/32a8d2d82/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2435/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2436/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2148` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2436` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2446` | 1 |
| **Atomaton Patrol** | (all) | 776 |
| Atomaton Patrol | `api graphql` | 285 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 274 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 85 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 44 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 26 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/cb2de2528b7177faaa58b74190218db92ce8ce38/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 306 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 49 |
| Atomaton Validate PR | `api graphql` | 38 |
| Atomaton Validate PR | `run list` | 36 |
| Atomaton Validate PR | `pr view` | 28 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 22 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2146` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/258118f14cc8f20e8c8a4ac1f1dff505caaa2744...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 4 |
| Atomaton Validate PR | `issue list` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cb2de2528b7177faaa58b74190218db92ce8ce38/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...ac544e9d78b38067751b8905222fcfb98e7ce858` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2217` | 1 |
| **Atomaton Manual Comment** | (all) | 132 |
| Atomaton Manual Comment | `api graphql` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Manual Comment | `run list` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 109 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Check | `api graphql` | 18 |
| Atomaton Check | `api repos/:repo/issues/:n` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 8 |
| Atomaton Check | `run list` | 8 |
| Atomaton Check | `workflow run` | 8 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Check | `issue comment` | 2 |
| Atomaton Check | `issue edit` | 2 |
| Atomaton Check | `label create` | 2 |
| Atomaton Check | `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6914815651671636a9caf9059494b1cf66584a8e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cb2de2528b7177faaa58b74190218db92ce8ce38/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d607c02f360103130a5028ae6c50f87b8f456ed4/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2148` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |
| **Atomaton Merge Queue** | (all) | 66 |
| Atomaton Merge Queue | `api graphql` | 14 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Merge Queue | `pr view` | 5 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Merge Queue | `workflow run` | 3 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/cb2de2528b7177faaa58b74190218db92ce8ce38/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/cfd6915b0bd31ce6d320a1d166a720068dc663ed...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...cb2de2528b7177faaa58b74190218db92ce8ce38` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/statuses/ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |
| Atomaton Merge Queue | `pr merge` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow view` | 1 |
| **Atomaton Update** | (all) | 16 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 3810 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-30 07:00 | 27 | 3144 | 840 | Atomaton Manual Comment: 446, Atomaton Validate PR: 206, Atomaton Patrol: 987, Atomaton Runner: 1489, Atomaton Check: 14, Atomaton New Release: 2 |
| 2026-12-30 08:00 | 34 | 3824 | 869 | Atomaton Runner: 2146, Atomaton Check: 54, Atomaton Patrol: 1137, Atomaton Validate PR: 203, Atomaton Manual Comment: 192, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 90 |
| 2026-12-30 09:00 | 47 | 4437 | 1181 | Atomaton Validate PR: 294, Atomaton Check: 106, Atomaton Manual Comment: 280, Atomaton Runner: 2257, Atomaton Patrol: 1368, Atomaton PR Closed: 29, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 96 |
| 2026-12-30 10:00 | 32 | 3261 | 832 | Atomaton Validate PR: 209, Atomaton Check: 118, Atomaton Runner: 1808, Atomaton Patrol: 1121, Atomaton New Release: 2, Atomaton Deploy: 3 |
| 2026-12-30 11:00 | 59 | 5125 | 1111 | Atomaton Validate PR: 417, Atomaton Manual Comment: 138, Atomaton Runner: 3101, Atomaton Check: 57, Atomaton Patrol: 1338, Atomaton Merge Queue: 62, Atomaton Deploy: 10, Atomaton New Release: 2 |
| 2026-12-30 12:00 | 32 | 2389 | 576 | Atomaton Validate PR: 229, Atomaton Runner: 1124, Atomaton Check: 94, Atomaton Manual Comment: 122, Atomaton Patrol: 774, Atomaton Merge Queue: 23, Atomaton Deploy: 3, Atomaton New Release: 4, Atomaton Deploy Entry: 0, Atomaton Update: 16 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 07:00 | 4657 / 5000 | 4733 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 08:00 | 4580 / 5000 | 4663 / 5000 | 28 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 09:00 | 4356 / 5000 | 4582 / 5000 | 28 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 10:00 | 4456 / 5000 | 4536 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 11:00 | 4411 / 5000 | 4627 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 12:00 | 4376 / 5000 | 4560 / 5000 | 30 / 30 | 10 / 10 | 4978 / 5000 | 4996 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52746987412#1** |  |  | 45 | 10 |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 2 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52746987412 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52747148708#1** |  |  | 48 | 9 |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 2 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 52747148708 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52747421657#1** |  |  | 731 | 279 | 220 | -357 |
| 52747421657 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 52 |  |  |  |
| 52747421657 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52747421657 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 274 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api graphql` | 182 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 44 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 22 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `pr view` | 8 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `run list` | 6 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/cb2de2528b7177faaa58b74190218db92ce8ce38/check-runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `issue comment` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 52747421657 | Atomaton Patrol / dashboard | `api graphql` | 103 |  |  |  |
| 52747421657 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52747491299#1** |  |  | 4 | 0 |  |  |
| 52747491299 | Atomaton New Release / notify | `api rate_limit` | 1 |  |  |  |
| 52747491299 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52747491299 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 52747491299 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **52747596607#1** |  |  | 0 | 0 |  |  |
| **52747539870#1** |  |  | 16 | 0 |  |  |
| 52747539870 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 52747539870 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 52747539870 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `api repos/:repo/statuses/cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 52747539870 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **52747607136#1** |  |  | 18 | 1 |  |  |
| 52747607136 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 52747607136 | Atomaton Validate PR / machinery | `api repos/:repo/compare/258118f14cc8f20e8c8a4ac1f1dff505caaa2744...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 2 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `api repos/:repo/compare/258118f14cc8f20e8c8a4ac1f1dff505caaa2744...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52747607136 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52747660968#1** |  |  | 39 | 9 |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 2 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52747660968 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52747956430#1** |  |  | 6 | 0 |  |  |
| 52747956430 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52747956430 | Atomaton Check / signal-validation | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 1 |  |  |  |
| 52747956430 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52747956430 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52747956430 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52747956430 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52747351065#1** |  |  | 148 | 27 | 163 | -378 |
| 52747351065 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52747351065 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52747351065 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` | 7 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 7 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` | 4 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2436` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2436` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 52747351065 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52747448503#1** |  |  | 181 | 35 | 156 | -347 |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 33 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52747448503 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52747448503 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` | 6 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 6 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` | 4 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2435` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52747448503 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52748944359#1** |  |  | 3 | 0 |  |  |
| 52748944359 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 52748944359 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52748944359 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **52748028839#1** |  |  | 152 | 28 | 94 | 96 |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 52748028839 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52748028839 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` | 7 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` | 4 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52748028839 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2286` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 52748028839 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **52748132741#1** |  |  | 104 | 15 | 71 | 81 |
| 52748132741 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 52748132741 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` | 2 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52748132741 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52748132741 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **52748982085#1** |  |  | 123 | 31 | 48 | 31 |
| 52748982085 | Atomaton Runner / run | `api graphql` | 32 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 52748982085 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52748982085 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52748982085 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52748982085 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **52750376933#1** |  |  | 39 | 5 |  |  |
| 52750376933 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 52750376933 | Atomaton Validate PR / machinery | `api repos/:repo/compare/258118f14cc8f20e8c8a4ac1f1dff505caaa2744...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 2 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/statuses` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/compare/258118f14cc8f20e8c8a4ac1f1dff505caaa2744...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/statuses` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `issue comment` | 1 |  |  |  |
| 52750376933 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| **52750904262#1** |  |  | 23 | 2 |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/statuses` | 2 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/commits/cfd6915b0bd31ce6d320a1d166a720068dc663ed/check-runs` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/compare/cfd6915b0bd31ce6d320a1d166a720068dc663ed...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...cfd6915b0bd31ce6d320a1d166a720068dc663ed` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `api repos/:repo/statuses/ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 52750904262 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **52750990645#1** |  |  | 18 | 1 |  |  |
| 52750990645 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 52750990645 | Atomaton Validate PR / machinery | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 2 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52750990645 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52751410588#1** |  |  | 0 | 0 |  |  |
| **52751560494#1** |  |  | 43 | 0 | 39 | 11 |
| 52751560494 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52751560494 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52751560494 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 33 |  |  |  |
| 52751560494 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52751560494 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52751560494 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
