# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,949 | 2.1% | 42 | 4,724 | 6 | 7.8 |
| Last 30 days | 4,529 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,363 | 4.2% | 116 | 10,246 | 10 | 11.1 |
| All time | 5,363 | 4.2% | 116 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,138 |
| `failed` | 174 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

787 sessions.

**Ran to an end without a report:** 177 of 767 sessions whose last run the core recorded as `completed` — 23.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**630,754,217 tokens** over 1,094 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,072 of 1,094 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 331,927 | 1,292,449 | 3,909,043 | 9,592,390 | 630,754,217 |
| messages per session | 48 | 132 | 262 | 345 | 50,397 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 265 | 33.7% |
| `reviewer` | 257 | 32.7% |
| `atomaton` | 196 | 24.9% |
| `architect` | 69 | 8.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,705 | 295 | 109 | 4.4% |
| `read` | 3,593 | 102 | 2 | 2.8% |
| `grep` | 2,412 | 202 | 7 | 8.4% |
| `edit` | 709 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 702 | 34 | 1 | 4.8% |
| `commit_and_push` | 518 | 64 | 1 | 12.4% |
| `load_skill` | 453 | 14 | 2 | 3.1% |
| `create_pr` | 449 | 135 | 2 | 30.1% |
| `get_issue_comments` | 439 | 14 | 2 | 3.2% |
| `get_issue` | 318 | 3 | 0 | 0.9% |
| `list_workflow_runs` | 306 | 15 | 0 | 4.9% |
| `merge_base_into_branch` | 306 | 72 | 9 | 23.5% |
| `get_pr` | 268 | 8 | 2 | 3% |
| `search_issues` | 246 | 0 | 0 | 0% |
| `get_pr_diff` | 236 | 2 | 0 | 0.8% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `delegate` | 229 | 1 | 0 | 0.4% |
| `get_workflow_run` | 222 | 6 | 3 | 2.7% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 154 | 7 | 0 | 4.5% |
| `get_check_runs` | 150 | 11 | 0 | 7.3% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `get_branch` | 139 | 7 | 0 | 5% |
| `write` | 135 | 3 | 0 | 2.2% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `update_pr` | 114 | 6 | 0 | 5.3% |
| `launch_sub_agent` | 98 | 16 | 1 | 16.3% |
| `create_root_issue` | 74 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 72 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 42 | 0 | 0 | 0% |
| `get_pr_reviews` | 33 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,622 | 68.9% |
| `edit` | 1,049 | 15.6% |
| `open` | 512 | 7.6% |
| `search` | 363 | 5.4% |
| `verify` | 159 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 275 | 60.7% |
| `conventions` | 154 | 34% |
| `invariant-shape` | 18 | 4% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,926 sessions.

**Ran to an end without a report:** 502 of 1,867 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,880,665,101 tokens** over 2,233 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,209 of 2,233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 3,035,123 | 9,427,728 | 35,882,108 | 2,880,665,101 |
| messages per session | 80 | 222 | 340 | 598 | 195,861 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 673 | 34.9% |
| `engineer` | 649 | 33.7% |
| `atomaton` | 510 | 26.5% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,254 | 942 | 537 | 2.7% |
| `read` | 21,172 | 247 | 19 | 1.2% |
| `grep` | 11,052 | 308 | 26 | 2.8% |
| `edit` | 5,825 | 141 | 1 | 2.4% |
| `load_skill` | 1,712 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,554 | 44 | 1 | 2.8% |
| `fetch` | 1,467 | 103 | 1 | 7% |
| `get_issue_comments` | 1,455 | 15 | 4 | 1% |
| `commit_and_push` | 1,293 | 121 | 2 | 9.4% |
| `get_pr` | 1,268 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,176 | 50 | 0 | 4.3% |
| `get_issue` | 1,161 | 4 | 2 | 0.3% |
| `create_pr` | 993 | 196 | 3 | 19.7% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 749 | 3 | 0 | 0.4% |
| `get_branch` | 712 | 11 | 0 | 1.5% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 603 | 8 | 0 | 1.3% |
| `merge_pr` | 525 | 4 | 0 | 0.8% |
| `search_issues` | 516 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `merge_base_into_branch` | 399 | 84 | 9 | 21.1% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 306 | 15 | 0 | 4.9% |
| `delegate` | 292 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `get_workflow_run` | 222 | 6 | 3 | 2.7% |
| `launch_sub_agent` | 202 | 18 | 1 | 8.9% |
| `list_prs` | 161 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 120 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly_large` | 100 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 45 | 2 | 0 | 4.4% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,466 | 72.2% |
| `edit` | 4,027 | 11.4% |
| `search` | 2,906 | 8.2% |
| `open` | 1,684 | 4.8% |
| `verify` | 1,171 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 48.8% |
| `japanese` | 804 | 47% |
| `invariant-shape` | 34 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,249 sessions.

**Ran to an end without a report:** 564 of 2,177 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 86 | 236 | 400 | 731 | 249,422 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 808 | 35.9% |
| `engineer` | 756 | 33.6% |
| `atomaton` | 590 | 26.2% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,831 | 1,114 | 660 | 2.5% |
| `read` | 27,664 | 281 | 19 | 1% |
| `grep` | 16,033 | 420 | 46 | 2.6% |
| `edit` | 8,058 | 179 | 1 | 2.2% |
| `fetch` | 2,528 | 201 | 1 | 8% |
| `get_issue_comments` | 1,817 | 15 | 14 | 0.8% |
| `load_skill` | 1,813 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,776 | 44 | 1 | 2.5% |
| `get_pr` | 1,633 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,531 | 63 | 0 | 4.1% |
| `get_issue` | 1,528 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,501 | 131 | 2 | 8.7% |
| `create_pr` | 1,175 | 254 | 3 | 21.6% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 925 | 11 | 0 | 1.2% |
| `get_pr_diff` | 892 | 6 | 0 | 0.7% |
| `request_close_issue` | 715 | 9 | 0 | 1.3% |
| `search_issues` | 650 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 574 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 404 | 84 | 9 | 20.8% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 321 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 306 | 15 | 0 | 4.9% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `list_prs` | 229 | 0 | 4 | 0% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `get_workflow_run` | 222 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 107 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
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
| `other` | 32,313 | 73.7% |
| `edit` | 4,700 | 10.7% |
| `search` | 3,443 | 7.9% |
| `open` | 1,957 | 4.5% |
| `verify` | 1,418 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 41.3% |
| `japanese` | 804 | 39.7% |
| `project/conventions` | 241 | 11.9% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,372 sessions.

**Ran to an end without a report:** 564 of 2,177 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 81 | 233 | 398 | 731 | 249,934 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 845 | 35.6% |
| `reviewer` | 817 | 34.4% |
| `atomaton` | 614 | 25.9% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,831 | 1,114 | 660 | 2.5% |
| `read` | 27,664 | 281 | 19 | 1% |
| `grep` | 16,033 | 420 | 46 | 2.6% |
| `edit` | 8,058 | 179 | 1 | 2.2% |
| `fetch` | 2,528 | 201 | 1 | 8% |
| `get_issue_comments` | 1,817 | 15 | 14 | 0.8% |
| `load_skill` | 1,813 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,776 | 44 | 1 | 2.5% |
| `get_pr` | 1,633 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,531 | 63 | 0 | 4.1% |
| `get_issue` | 1,528 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,501 | 131 | 2 | 8.7% |
| `create_pr` | 1,175 | 254 | 3 | 21.6% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 925 | 11 | 0 | 1.2% |
| `get_pr_diff` | 892 | 6 | 0 | 0.7% |
| `request_close_issue` | 715 | 9 | 0 | 1.3% |
| `search_issues` | 650 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 574 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 404 | 84 | 9 | 20.8% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 321 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 306 | 15 | 0 | 4.9% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `list_prs` | 229 | 0 | 4 | 0% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `get_workflow_run` | 222 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 107 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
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
| `other` | 32,313 | 73.7% |
| `edit` | 4,700 | 10.7% |
| `search` | 3,443 | 7.9% |
| `open` | 1,957 | 4.5% |
| `verify` | 1,418 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 41.3% |
| `japanese` | 804 | 39.7% |
| `project/conventions` | 241 | 11.9% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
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
| **Atomaton Validate PR** | (all) | 342 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 190 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 44 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 31 |
| Atomaton Validate PR | `pr view` | 19 |
| Atomaton Validate PR | `api graphql` | 13 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/b49aea6d40ccb9ed55e71e473b9ccd85333bf529/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2bbc370b03d365d636e810af8bc0884b918ed23d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/da8ebabe9c760a8e208f237bbd81d95cdfeb137e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Runner** | (all) | 296 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 45 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Runner | `run list` | 36 |
| Atomaton Runner | `api graphql` | 35 |
| Atomaton Runner | `pr view` | 33 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Runner | `label create` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa59378fc467014cccf470a5ab95cf9d111a143` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...58e88e1f50e1265fdd1514cebd5317a6485d0e80` | 2 |
| **Atomaton Run Watch** | (all) | 278 |
| Atomaton Run Watch | `run list` | 72 |
| Atomaton Run Watch | `api graphql` | 54 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 44 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 41 |
| Atomaton Run Watch | `api rate_limit` | 22 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Run Watch | `label create` | 9 |
| Atomaton Run Watch | `pr view` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Manual Comment** | (all) | 139 |
| Atomaton Manual Comment | `run list` | 45 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 34 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 11 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api graphql` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 108 |
| Atomaton Patrol | `api graphql` | 69 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 21 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton PR Closed** | (all) | 64 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 14 |
| Atomaton PR Closed | `api graphql` | 9 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/2bbc370b03d365d636e810af8bc0884b918ed23d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/a38e65514bb488ca9fb3271f6d4610c66b73ef5b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/da8ebabe9c760a8e208f237bbd81d95cdfeb137e/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/8fa810007457364548318c6944e6ad794ac015d2...585512f8562f89086ac84e6d6920f3ffcc18e3cf` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 1237 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 43 | 923 | Atomaton PR Closed: 64, Atomaton PR Entry: 4, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Validate PR: 342, Atomaton Manual Comment: 139, Atomaton Patrol: 90, Atomaton Run Watch: 278, Atomaton Entry: 1 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51405632268#1** |  |  | 43 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51405632268 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51405632268 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51405632268 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 1 |  |
| 51405632268 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51405632268 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51406713314#1** |  |  | 46 | 9 |
| 51406713314 | Atomaton Run Watch / watch | `api graphql` | 18 |  |
| 51406713314 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 11 |  |
| 51406713314 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51406713314 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51406713314 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51406713314 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406713314 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406713314 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51406781936#1** |  |  | 15 |  |
| 51406781936 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51406781936 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |  |
| 51406781936 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51406781936 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51406781936 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51406781936 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51406781936 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51406781936 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |
| 51406781936 | Atomaton PR Closed / notify-rejected | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406781936 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |
| 51406781936 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51406781936 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |
| 51406781936 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |
| 51406781936 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51406395965#1** |  |  | 14 |  |
| 51406395965 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51406395965 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51406395965 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51406395965 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51406395965 | Atomaton Validate PR / validate | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |  |
| 51406395965 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51406395965 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51406783418#1** |  |  | 12 |  |
| 51406783418 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51406783418 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51406783418 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51406783418 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406783418 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51406783418 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51404300277#1** |  |  | 73 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 56 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51404300277 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/commits/b49aea6d40ccb9ed55e71e473b9ccd85333bf529/check-runs` | 2 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51404300277 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51404300277 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51404300277 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51404300277 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51406864808#1** |  |  | 13 |  |
| 51406864808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51406864808 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51406864808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51406864808 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51406864808 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51406917995#1** |  |  | 18 | 11 |
| 51406917995 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51406917995 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51406917995 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51406917995 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51406917995 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51406917995 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406917995 | Atomaton Run Watch / watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |  |
| 51406917995 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51406917995 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51406953784#1** |  |  | 25 | 10 |
| 51406953784 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51406953784 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51406953784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51406953784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51406953784 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51406953784 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51406953784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406953784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51406953784 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51406978246#1** |  |  | 18 | 9 |
| 51406978246 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51406978246 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51406978246 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51406978246 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51406978246 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51406978246 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51406978246 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51407061543#1** |  |  | 20 |  |
| 51407061543 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51407061543 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/da8ebabe9c760a8e208f237bbd81d95cdfeb137e/check-runs` | 1 |  |
| 51407061543 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51407061543 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51407061543 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51407061543 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51407061543 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51407061543 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51407061543 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51407061543 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51407061543 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51407061543 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51407081987#1** |  |  | 11 |  |
| 51407081987 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51407081987 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51407081987 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51407081987 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51407081987 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51407176828#1** |  |  | 15 |  |
| 51407176828 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51407176828 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51407176828 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51407176828 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51407176828 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51407176828 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51407176828 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51407176828 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51407374256#1** |  |  | 5 |  |
| 51407374256 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51407374256 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51407374256 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51407347118#1** |  |  | 16 |  |
| 51407347118 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51407347118 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51407347118 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51407347118 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51407388273#1** |  |  | 25 | 14 |
| 51407388273 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51407388273 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51407388273 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51407388273 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51407388273 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51407388273 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51407466776#1** |  |  | 30 | 9 |
| 51407466776 | Atomaton Run Watch / watch | `api graphql` | 12 |  |
| 51407466776 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51407466776 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51407466776 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51407466776 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51407466776 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51407466776 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51407539947#1** |  |  | 25 | 9 |
| 51407539947 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51407539947 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51407539947 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51407539947 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |  |
| 51407539947 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51407539947 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51407315119#1** |  |  | 17 |  |
| 51407315119 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51407315119 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51407315119 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51407315119 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51407315119 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51407315119 | Atomaton Validate PR / validate | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |  |
| 51407315119 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51407315119 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51407461297#1** |  |  | 21 |  |
| 51407461297 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51407461297 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51407461297 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51407461297 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51407461297 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51407461297 | Atomaton Validate PR / validate | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |  |
| 51407461297 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |  |
| 51407461297 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
