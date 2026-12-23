# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,786 | 0.8% | 37 | 4,724 | 6 | 7.3 |
| Last 30 days | 4,268 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,096 | 3.9% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,096 | 3.9% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,898 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

770 sessions.

**Ran to an end without a report:** 165 of 767 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**573,669,191 tokens** over 1,028 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the 1,005 of 1,028 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 308,292 | 1,264,097 | 3,909,043 | 9,592,390 | 573,669,191 |
| messages per session | 44 | 125 | 247 | 345 | 45,727 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 257 | 33.4% |
| `reviewer` | 251 | 32.6% |
| `atomaton` | 198 | 25.7% |
| `architect` | 64 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,418 | 293 | 114 | 4.6% |
| `read` | 3,065 | 99 | 4 | 3.2% |
| `grep` | 2,058 | 191 | 7 | 9.3% |
| `edit` | 729 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 577 | 35 | 1 | 6.1% |
| `commit_and_push` | 478 | 54 | 1 | 11.3% |
| `create_pr` | 452 | 137 | 2 | 30.3% |
| `load_skill` | 362 | 14 | 2 | 3.9% |
| `get_issue_comments` | 313 | 14 | 1 | 4.5% |
| `get_issue` | 255 | 4 | 0 | 1.6% |
| `merge_base_into_branch` | 234 | 81 | 9 | 34.6% |
| `request_close_issue` | 227 | 2 | 0 | 0.9% |
| `get_pr` | 221 | 10 | 1 | 4.5% |
| `list_workflow_runs` | 221 | 10 | 0 | 4.5% |
| `delegate` | 213 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_issues` | 180 | 1 | 0 | 0.6% |
| `get_pr_diff` | 179 | 3 | 0 | 1.7% |
| `fetch` | 166 | 6 | 0 | 3.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 144 | 7 | 0 | 4.9% |
| `get_check_runs` | 134 | 10 | 0 | 7.5% |
| `write` | 134 | 3 | 0 | 2.2% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 102 | 3 | 0 | 2.9% |
| `update_pr` | 93 | 6 | 0 | 6.5% |
| `delegate_large` | 69 | 0 | 0 | 0% |
| `list` | 63 | 3 | 0 | 4.8% |
| `create_root_issue` | 61 | 1 | 0 | 1.6% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 23 | 8 | 0 | 34.8% |
| `get_pr_reviews` | 22 | 1 | 0 | 4.5% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,441 | 69.2% |
| `edit` | 982 | 15.3% |
| `open` | 491 | 7.7% |
| `search` | 349 | 5.4% |
| `verify` | 155 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 208 | 57.5% |
| `conventions` | 137 | 37.8% |
| `invariant-shape` | 12 | 3.3% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,866 sessions.

**Ran to an end without a report:** 489 of 1,824 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,797,668,382 tokens** over 2,108 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,084 of 2,108 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,115,372 | 9,592,390 | 35,882,108 | 2,797,668,382 |
| messages per session | 78 | 223 | 340 | 598 | 189,558 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 652 | 34.9% |
| `engineer` | 629 | 33.7% |
| `atomaton` | 499 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,814 | 927 | 531 | 2.7% |
| `read` | 20,585 | 240 | 19 | 1.2% |
| `grep` | 10,673 | 293 | 26 | 2.7% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,613 | 15 | 3 | 0.9% |
| `fetch` | 1,458 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,400 | 45 | 1 | 3.2% |
| `get_issue_comments` | 1,320 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,233 | 108 | 2 | 8.8% |
| `get_pr` | 1,211 | 16 | 4 | 1.3% |
| `get_check_runs` | 1,148 | 49 | 0 | 4.3% |
| `get_issue` | 1,092 | 5 | 2 | 0.5% |
| `create_pr` | 973 | 193 | 3 | 19.8% |
| `write` | 787 | 13 | 0 | 1.7% |
| `get_branch` | 695 | 11 | 0 | 1.6% |
| `get_pr_diff` | 681 | 4 | 0 | 0.6% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 612 | 3 | 1 | 0.5% |
| `request_close_issue` | 595 | 6 | 0 | 1% |
| `merge_pr` | 520 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 472 | 2 | 0 | 0.4% |
| `search_issues` | 447 | 1 | 0 | 0.2% |
| `search_code` | 409 | 0 | 2 | 0% |
| `merge_base_into_branch` | 319 | 89 | 9 | 27.9% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `delegate` | 275 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `list_workflow_runs` | 221 | 10 | 0 | 4.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 108 | 2 | 0 | 1.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_large` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `sync_branch` | 62 | 23 | 0 | 37.1% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,242 | 72.5% |
| `edit` | 3,922 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,627 | 4.7% |
| `verify` | 1,155 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 50.4% |
| `japanese` | 733 | 45.4% |
| `invariant-shape` | 28 | 1.7% |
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

2,186 sessions.

**Ran to an end without a report:** 549 of 2,131 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,931,910,847 tokens** over 2,516 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,490 of 2,516 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 658,861 | 3,561,766 | 11,776,383 | 73,718,100 | 3,931,910,847 |
| messages per session | 85 | 237 | 401 | 731 | 242,765 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 786 | 36% |
| `engineer` | 734 | 33.6% |
| `atomaton` | 579 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,287 | 1,098 | 653 | 2.5% |
| `read` | 27,049 | 274 | 19 | 1% |
| `grep` | 15,643 | 405 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,712 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,681 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,621 | 45 | 1 | 2.8% |
| `get_pr` | 1,574 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,502 | 62 | 0 | 4.1% |
| `get_issue` | 1,457 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,439 | 118 | 2 | 8.2% |
| `create_pr` | 1,152 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 908 | 11 | 0 | 1.2% |
| `get_pr_diff` | 824 | 7 | 0 | 0.8% |
| `request_close_issue` | 705 | 7 | 0 | 1% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 579 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 563 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 324 | 89 | 9 | 27.5% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_workflow_runs` | 221 | 10 | 0 | 4.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 33 | 5 | 0 | 15.2% |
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
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,994 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.3% |
| `japanese` | 733 | 38.1% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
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

2,309 sessions.

**Ran to an end without a report:** 549 of 2,131 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,931,910,847 tokens** over 2,516 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,490 of 2,516 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 658,861 | 3,561,766 | 11,776,383 | 73,718,100 | 3,931,910,847 |
| messages per session | 79 | 234 | 398 | 731 | 243,277 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 823 | 35.6% |
| `reviewer` | 795 | 34.4% |
| `atomaton` | 603 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,287 | 1,098 | 653 | 2.5% |
| `read` | 27,049 | 274 | 19 | 1% |
| `grep` | 15,643 | 405 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,712 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,681 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,621 | 45 | 1 | 2.8% |
| `get_pr` | 1,574 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,502 | 62 | 0 | 4.1% |
| `get_issue` | 1,457 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,439 | 118 | 2 | 8.2% |
| `create_pr` | 1,152 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 908 | 11 | 0 | 1.2% |
| `get_pr_diff` | 824 | 7 | 0 | 0.8% |
| `request_close_issue` | 705 | 7 | 0 | 1% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 579 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 563 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 324 | 89 | 9 | 27.5% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_workflow_runs` | 221 | 10 | 0 | 4.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 33 | 5 | 0 | 15.2% |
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
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,994 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.3% |
| `japanese` | 733 | 38.1% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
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
| **Atomaton Check** | (all) | 6131 |
| Atomaton Check | `run list` | 2209 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1612 |
| Atomaton Check | `api graphql` | 497 |
| Atomaton Check | `issue list` | 378 |
| Atomaton Check | `api repos/:repo/issues/:n` | 332 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 325 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 144 |
| Atomaton Check | `pr list` | 144 |
| Atomaton Check | `api repos/:repo/collaborators` | 126 |
| Atomaton Check | `issue create` | 126 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 36 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 36 |
| Atomaton Check | `workflow run` | 36 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 18 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Check | `issue close` | 18 |
| Atomaton Check | `issue comment` | 18 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Runner** | (all) | 2536 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 467 |
| Atomaton Runner | `api graphql` | 442 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 384 |
| Atomaton Runner | `run list` | 264 |
| Atomaton Runner | `pr view` | 184 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 88 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 67 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 50 |
| Atomaton Runner | `api rate_limit` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 46 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 42 |
| Atomaton Runner | `label create` | 42 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 38 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 30 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 30 |
| Atomaton Runner | `pr list` | 25 |
| Atomaton Runner | `api repos/:repo/collaborators` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 19 |
| Atomaton Runner | `workflow run` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 11 |
| Atomaton Runner | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 10 |
| Atomaton Runner | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...a62042d34930f4c3435fbfd41b7ff7561f450fa7` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/merges` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...2a3a3eb812e7b97144a292e956f4b71cb930c746` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27469adbb99667c1b924e15cc9f36d188755f4b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4c592431527c9b6780fdda7f5cfbef151f38feb4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9116a06edb20ccf103c9539f990df5413f7458d2` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ac451c28f2b595fa5168ccf57926ca9899d9476a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f088e038682f6571c25411d248c43f7e92340f56` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f4a3ff291084092c98412080b7278ce4882b2d60` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 2 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5e876ca2ce9f606dd67933dc61ae246892cda382/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| **Atomaton Validate PR** | (all) | 1864 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1506 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 80 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 56 |
| Atomaton Validate PR | `pr view` | 46 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api graphql` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `workflow run` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `release download` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/1813474e0ff59fa544281cf99677b070b26bd433/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e2053371511915ff27da308feb120219ede5d12e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/48ebe2155ed61bc74ab9913332a96669dce2dc28/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Manual Comment** | (all) | 283 |
| Atomaton Manual Comment | `api graphql` | 92 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Manual Comment | `run list` | 42 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 28 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 28 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `api repos/:repo/merges` | 1 |
| **Atomaton Patrol** | (all) | 244 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 155 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Run Watch** | (all) | 163 |
| Atomaton Run Watch | `run list` | 52 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 27 |
| Atomaton Run Watch | `api graphql` | 22 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 22 |
| Atomaton Run Watch | `api rate_limit` | 18 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Entry** | (all) | 92 |
| Atomaton Entry | `api graphql` | 25 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 53 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 13 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 5 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 29 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton Sub-Issue Closed | `api graphql` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2185` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 19 |
| Atomaton Deploy | `run view` | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 10 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 11426 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 22 | 2028 | Atomaton Validate PR: 450, Atomaton Run Watch: 27, Atomaton Manual Comment: 64, Atomaton Sub-Issue Closed: 5, Atomaton PR Closed: 21, Atomaton Deploy: 16, Atomaton Check: 1352, Atomaton Deploy Entry: 1, Atomaton Patrol: 92 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51313286217#1** |  |  | 72 | 163 |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51313286217 | Atomaton Runner / run | `api graphql` | 8 |  |
| 51313286217 | Atomaton Runner / run | `pr view` | 6 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51313286217 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 1 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51313286217 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51313286217 | Atomaton Runner / run | `label create` | 1 |  |
| 51313286217 | Atomaton Runner / run | `pr list` | 1 |  |
| **51314952162#1** |  |  | 4 | 0 |
| 51314952162 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51314952162 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51314952162 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51314710492#1** |  |  | 2 |  |
| 51314710492 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51314710492 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51313432184#1** |  |  | 66 | 164 |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51313432184 | Atomaton Runner / run | `api graphql` | 10 |  |
| 51313432184 | Atomaton Runner / run | `pr view` | 6 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51313432184 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51313432184 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51313432184 | Atomaton Runner / run | `label create` | 1 |  |
| 51313432184 | Atomaton Runner / run | `pr list` | 1 |  |
| **51314804682#1** |  |  | 2 |  |
| 51314804682 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51314804682 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51315121486#1** |  |  | 5 |  |
| 51315121486 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51315121486 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51315121486 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51315124212#1** |  |  | 12 |  |
| 51315124212 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51315124212 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51315124212 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51315124212 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51315124212 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51315124212 | Atomaton PR Closed / resolve-parent | `api graphql` | 2 |  |
| 51315124212 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |
| 51315124212 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51315124212 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |
| 51315124212 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |
| **51315211007#1** |  |  | 4 | 0 |
| 51315211007 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51315211007 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51315211007 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51315683382#1** |  |  | 4 | 0 |
| 51315683382 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51315683382 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51315683382 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51315704165#1** |  |  | 5 |  |
| 51315704165 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51315704165 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51315704165 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2185` | 1 |  |
| 51315704165 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51315702750#1** |  |  | 5 |  |
| 51315702750 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51315702750 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51315702750 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51315801831#1** |  |  | 23 | 7 |
| 51315801831 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51315801831 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51315801831 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51315801831 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51315801831 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51315801831 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51315801831 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51316240563#1** |  |  | 1 |  |
| 51316240563 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51316240441#1** |  |  | 21 |  |
| 51316240441 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51316240441 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51316240441 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |
| 51316240441 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51316240441 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |  |
| 51316240441 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51316240441 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51316240441 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51316240441 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51316240441 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51316240441 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51316240441 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51316240441 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51316278253#1** |  |  | 13 |  |
| 51316278253 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...764b7dace2187b283a107d72986538330f2ce831` | 1 |  |
| 51316278253 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51316278253 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51316278253 | Atomaton Deploy / dispatch-new-tags | `run view` | 6 |  |
| 51316278253 | Atomaton Deploy / dispatch-new-tags | `run list` | 2 |  |
| 51316278253 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51316278253 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |
| **51316411357#1** |  |  | 0 |  |
| **51316539647#1** |  |  | 3 |  |
| 51316539647 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...764b7dace2187b283a107d72986538330f2ce831` | 1 |  |
| 51316539647 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51316539647 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51316768738#1** |  |  | 0 |  |
| **51316776226#1** |  |  | 0 |  |
| **51317113893#1** |  |  | 92 | 165 |
| 51317113893 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 85 |  |
| 51317113893 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51317113893 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51317113893 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
