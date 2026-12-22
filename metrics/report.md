# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,592 | 0.8% | 34 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,028 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,833 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,833 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,636 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

689 sessions.

**Ran to an end without a report:** 153 of 686 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**458,769,222 tokens** over 904 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 883 of 904 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 269,607 | 1,076,888 | 3,600,761 | 9,592,390 | 458,769,222 |
| messages per session | 41 | 117 | 242 | 345 | 37,519 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 33.1% |
| `engineer` | 227 | 32.9% |
| `atomaton` | 171 | 24.8% |
| `architect` | 62 | 9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,452 | 241 | 101 | 4.4% |
| `read` | 2,337 | 88 | 5 | 3.8% |
| `grep` | 1,619 | 154 | 6 | 9.5% |
| `edit` | 712 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 439 | 11 | 1 | 2.5% |
| `create_pr` | 415 | 127 | 3 | 30.6% |
| `commit_and_push` | 394 | 29 | 2 | 7.4% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `load_skill` | 224 | 6 | 3 | 2.7% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_issue` | 182 | 2 | 0 | 1.1% |
| `get_pr` | 181 | 7 | 2 | 3.9% |
| `get_issue_comments` | 172 | 7 | 2 | 4.1% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `write` | 155 | 3 | 0 | 1.9% |
| `merge_base_into_branch` | 149 | 40 | 9 | 26.8% |
| `search_code` | 141 | 0 | 0 | 0% |
| `fetch` | 128 | 4 | 0 | 3.1% |
| `get_pr_diff` | 126 | 1 | 0 | 0.8% |
| `delegate` | 123 | 1 | 0 | 0.8% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `search_issues` | 119 | 1 | 0 | 0.8% |
| `get_branch` | 116 | 3 | 0 | 2.6% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `launch_sub_agent` | 103 | 12 | 1 | 11.7% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `get_check_runs` | 100 | 3 | 0 | 3% |
| `glob` | 77 | 2 | 0 | 2.6% |
| `update_pr` | 68 | 3 | 0 | 4.4% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 56 | 0 | 0 | 0% |
| `list` | 50 | 1 | 0 | 2% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 25 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 19 | 1 | 0 | 5.3% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,783 | 69.4% |
| `edit` | 865 | 15.9% |
| `open` | 356 | 6.5% |
| `search` | 312 | 5.7% |
| `verify` | 136 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 105 | 46.9% |
| `conventions` | 103 | 46% |
| `invariant-shape` | 8 | 3.6% |
| `reference-repos` | 3 | 1.3% |
| `web-search` | 2 | 0.9% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,769 sessions.

**Ran to an end without a report:** 475 of 1,727 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,670,738,345 tokens** over 1,961 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,939 of 1,961 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 3,185,897 | 10,378,153 | 35,882,108 | 2,670,738,345 |
| messages per session | 78 | 224 | 340 | 598 | 179,878 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 625 | 35.3% |
| `engineer` | 594 | 33.6% |
| `atomaton` | 469 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,491 | 849 | 510 | 2.5% |
| `read` | 19,855 | 225 | 19 | 1.1% |
| `grep` | 10,236 | 253 | 25 | 2.5% |
| `edit` | 5,787 | 141 | 1 | 2.4% |
| `load_skill` | 1,466 | 6 | 3 | 0.4% |
| `fetch` | 1,407 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,259 | 21 | 1 | 1.7% |
| `get_issue_comments` | 1,164 | 8 | 3 | 0.7% |
| `get_pr` | 1,162 | 12 | 4 | 1% |
| `commit_and_push` | 1,136 | 82 | 2 | 7.2% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `get_issue` | 1,013 | 3 | 2 | 0.3% |
| `create_pr` | 927 | 182 | 3 | 19.6% |
| `write` | 763 | 13 | 0 | 1.7% |
| `get_branch` | 662 | 7 | 0 | 1.1% |
| `get_pr_diff` | 624 | 2 | 0 | 0.3% |
| `list` | 611 | 5 | 0 | 0.8% |
| `request_close_issue` | 589 | 6 | 0 | 1% |
| `glob` | 585 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 397 | 0 | 2 | 0% |
| `search_issues` | 383 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 231 | 45 | 9 | 19.5% |
| `launch_sub_agent` | 189 | 14 | 1 | 7.4% |
| `delegate` | 178 | 3 | 0 | 1.7% |
| `list_prs` | 139 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 85 | 3 | 0 | 3.5% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 1 | 0 | 1.4% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 21 | 1 | 0 | 4.8% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,353 | 72.7% |
| `edit` | 3,769 | 11.3% |
| `search` | 2,777 | 8.3% |
| `open` | 1,457 | 4.4% |
| `verify` | 1,135 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 52.5% |
| `japanese` | 627 | 42.8% |
| `invariant-shape` | 23 | 1.6% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 10 | 0.7% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,080 sessions.

**Ran to an end without a report:** 531 of 2,025 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,799,581,222 tokens** over 2,360 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,336 of 2,360 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,669,745 | 12,553,063 | 73,718,100 | 3,799,581,222 |
| messages per session | 85 | 239 | 402 | 731 | 232,447 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 754 | 36.3% |
| `engineer` | 695 | 33.4% |
| `atomaton` | 549 | 26.4% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,901 | 1,020 | 632 | 2.4% |
| `read` | 26,215 | 259 | 19 | 1% |
| `grep` | 15,145 | 365 | 45 | 2.4% |
| `edit` | 7,982 | 176 | 1 | 2.2% |
| `fetch` | 2,461 | 198 | 1 | 8% |
| `load_skill` | 1,557 | 15 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,522 | 8 | 13 | 0.5% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,472 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,378 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,336 | 92 | 2 | 6.9% |
| `create_pr` | 1,101 | 238 | 3 | 21.6% |
| `list` | 998 | 10 | 0 | 1% |
| `write` | 963 | 15 | 0 | 1.6% |
| `glob` | 909 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 764 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 515 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 215 | 16 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate` | 207 | 3 | 0 | 1.4% |
| `list_prs` | 206 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `create_root_issue` | 103 | 2 | 0 | 1.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 93 | 3 | 0 | 3.2% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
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
| `other` | 31,061 | 74.1% |
| `edit` | 4,425 | 10.6% |
| `search` | 3,310 | 7.9% |
| `open` | 1,725 | 4.1% |
| `verify` | 1,380 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 43.5% |
| `japanese` | 627 | 35.5% |
| `project/conventions` | 241 | 13.6% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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

2,202 sessions.

**Ran to an end without a report:** 531 of 2,025 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,799,581,222 tokens** over 2,360 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,336 of 2,360 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,669,745 | 12,553,063 | 73,718,100 | 3,799,581,222 |
| messages per session | 79 | 235 | 400 | 731 | 232,956 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 783 | 35.6% |
| `reviewer` | 763 | 34.7% |
| `atomaton` | 573 | 26% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,901 | 1,020 | 632 | 2.4% |
| `read` | 26,215 | 259 | 19 | 1% |
| `grep` | 15,145 | 365 | 45 | 2.4% |
| `edit` | 7,982 | 176 | 1 | 2.2% |
| `fetch` | 2,461 | 198 | 1 | 8% |
| `load_skill` | 1,557 | 15 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,522 | 8 | 13 | 0.5% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,472 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,378 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,336 | 92 | 2 | 6.9% |
| `create_pr` | 1,101 | 238 | 3 | 21.6% |
| `list` | 998 | 10 | 0 | 1% |
| `write` | 963 | 15 | 0 | 1.6% |
| `glob` | 909 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 764 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 515 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 215 | 16 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate` | 207 | 3 | 0 | 1.4% |
| `list_prs` | 206 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `create_root_issue` | 103 | 2 | 0 | 1.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 93 | 3 | 0 | 3.2% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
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
| `other` | 31,061 | 74.1% |
| `edit` | 4,425 | 10.6% |
| `search` | 3,310 | 7.9% |
| `open` | 1,725 | 4.1% |
| `verify` | 1,380 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 43.5% |
| `japanese` | 627 | 35.5% |
| `project/conventions` | 241 | 13.6% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `github` | 1 | 1 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 1 | 1 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 5585 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 4009 |
| Atomaton Runner | `api graphql` | 1025 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 151 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 114 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 57 |
| Atomaton Runner | `api rate_limit` | 34 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 21 |
| Atomaton Runner | `run list` | 21 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 17 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `pr list` | 5 |
| Atomaton Runner | `api repos/:repo/commits/83d2d861ebcc89bc1ba977a1d864a9b045edeb6b/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...83d2d861ebcc89bc1ba977a1d864a9b045edeb6b` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2077` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2082` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2086` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2089` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 1833 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 1256 |
| Atomaton Manual Comment | `api graphql` | 309 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 66 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 44 |
| Atomaton Manual Comment | `run list` | 40 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 30 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 28 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 15 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 1140 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1024 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 26 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Validate PR | `pr view` | 17 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Validate PR | `workflow run` | 10 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/757e6759f94336b741210d5c38b493368f2843d1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9ef5c88c9964329b08c1320267e073ec3888482b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fa335cf8b2a69fe881d31cdeb177650a30e177f3/check-runs` | 1 |
| **Atomaton Entry** | (all) | 661 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 458 |
| Atomaton Entry | `api graphql` | 139 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 2 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2080` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| **Atomaton Run Watch** | (all) | 135 |
| Atomaton Run Watch | `api rate_limit` | 38 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Run Watch | `api graphql` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 22 |
| Atomaton Run Watch | `run list` | 8 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 111 |
| Atomaton Sub-Issue Closed | `api graphql` | 93 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2090` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Patrol** | (all) | 13 |
| Atomaton Patrol | `api rate_limit` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton Check** | (all) | 6 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 9486 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 13:00 | 45 | 8418 | Atomaton Validate PR: 316, Atomaton Runner: 4870, Atomaton Check: 1349, Atomaton Deploy: 3, Atomaton Patrol: 1060, Atomaton Run Watch: 290, Atomaton Manual Comment: 528, Atomaton New Release: 2 |
| 2026-12-22 14:00 | 64 | 10664 | Atomaton Runner: 5480, Atomaton Validate PR: 830, Atomaton Check: 2375, Atomaton Run Watch: 141, Atomaton Manual Comment: 691, Atomaton Patrol: 6, Atomaton Entry: 1139, Atomaton New Release: 2 |
| 2026-12-22 15:00 | 65 | 11198 | Atomaton Check: 1014, Atomaton Run Watch: 448, Atomaton Entry: 441, Atomaton Manual Comment: 3113, Atomaton Runner: 4915, Atomaton Validate PR: 453, Atomaton Sub-Issue Closed: 146, Atomaton Patrol: 663, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-22 16:00 | 41 | 5076 | Atomaton Run Watch: 117, Atomaton Manual Comment: 75, Atomaton Entry: 1663, Atomaton Check: 1691, Atomaton Runner: 1370, Atomaton Validate PR: 142, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-22 17:00 | 88 | 11736 | Atomaton Runner: 6732, Atomaton Run Watch: 222, Atomaton Entry: 1258, Atomaton Validate PR: 1140, Atomaton Manual Comment: 1921, Atomaton Patrol: 6, Atomaton Check: 343, Atomaton Sub-Issue Closed: 112, Atomaton New Release: 2 |
| 2026-12-22 18:00 | 3 | 10 | Atomaton Check: 1, Atomaton Validate PR: 0, Atomaton Patrol: 9 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51064185733#1** |  |  | 338 | -1467 |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 122 |  |
| 51064185733 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51064185733 | Atomaton Runner / run | `run list` | 12 |  |
| 51064185733 | Atomaton Runner / run | `pr view` | 11 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51064185733 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51064185733 | Atomaton Runner / run | `label create` | 2 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51064185733 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51064185733 | Atomaton Runner / run | `pr list` | 1 |  |
| 51064185733 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51060776807#1** |  |  | 87 | 39 |
| 51060776807 | Atomaton Run Watch / watch | `api graphql` | 42 |  |
| 51060776807 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 27 |  |
| 51060776807 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51060776807 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51060776807 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51060776807 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51060776807 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51060776807 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51060776807 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51059839796#1** |  |  | 96 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 78 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51059839796 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 2 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51059839796 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51059839796 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51059839796 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51059839796 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51058640064#1** |  |  | 470 | 63 |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 214 |  |
| 51058640064 | Atomaton Patrol / patrol | `api graphql` | 187 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 29 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 7 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51058640064 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51058640064 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 3 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |  |
| 51058640064 | Atomaton Patrol / patrol | `label create` | 3 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51058640064 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51058640064 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51058640064 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| **51058434460#1** |  |  | 312 | 621 |
| 51058434460 | Atomaton Manual Comment / run | `api graphql` | 117 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 113 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 19 |  |
| 51058434460 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51058434460 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51058434460 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51058434460 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51058434460 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| 51058434460 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51058434460 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51058434460 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51058434460 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51058434460 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51063674097#1** |  |  | 16 |  |
| 51063674097 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51063674097 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51063674097 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51063674097 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51060214782#1** |  |  | 25 | 45 |
| 51060214782 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51060214782 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51060214782 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51060214782 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51060214782 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51060214782 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51060214782 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51058443301#1** |  |  | 342 | 483 |
| 51058443301 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51058443301 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51058443301 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51058443301 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51058443301 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `api graphql` | 136 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 115 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 38 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |
| 51058443301 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51058443301 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51058443301 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51061427371#1** |  |  | 25 | 5 |
| 51061427371 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51061427371 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51061427371 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51061427371 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51061427371 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51061427371 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51061427371 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51054390123#1** |  |  | 276 |  |
| 51054390123 | Atomaton Validate PR / validate | `release download` | 178 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 77 |  |
| 51054390123 | Atomaton Validate PR / validate | `pr view` | 4 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 2 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/compare/dbd366931ef252d0efc83a32df469359ffe7e98e...6624e587d462718a567691402584e23e5aba37e5` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `api repos/:repo/releases` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `issue list` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51054390123 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51060185016#1** |  |  | 279 | 538 |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 114 |  |
| 51060185016 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51060185016 | Atomaton Runner / run | `run list` | 8 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51060185016 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51060185016 | Atomaton Runner / run | `label create` | 2 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |
| 51060185016 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51060185016 | Atomaton Runner / run | `pr list` | 1 |  |
| **51057834095#1** |  |  | 4 |  |
| 51057834095 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/dbd366931ef252d0efc83a32df469359ffe7e98e...11ff9c88f6dd1d1bf806232502fafeb3053ce865` | 1 |  |
| 51057834095 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51057834095 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057834095 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51058067272#1** |  |  | 314 | 459 |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 113 |  |
| 51058067272 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51058067272 | Atomaton Runner / run | `run list` | 12 |  |
| 51058067272 | Atomaton Runner / run | `pr view` | 11 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51058067272 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51058067272 | Atomaton Runner / run | `label create` | 2 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51058067272 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51058067272 | Atomaton Runner / run | `pr list` | 1 |  |
| **51058442974#1** |  |  | 312 | 355 |
| 51058442974 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51058442974 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51058442974 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51058442974 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51058442974 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `api graphql` | 117 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 113 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 19 |  |
| 51058442974 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51058442974 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51058442974 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| **51061398600#1** |  |  | 304 | 331 |
| 51061398600 | Atomaton Runner / run | `api graphql` | 117 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 114 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51061398600 | Atomaton Runner / run | `run list` | 12 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51061398600 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51061398600 | Atomaton Runner / run | `label create` | 2 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51061398600 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51061398600 | Atomaton Runner / run | `pr list` | 1 |  |
| 51061398600 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51057787376#1** |  |  | 8 |  |
| 51057787376 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51057787376 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51057787376 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51053951150#1** |  |  | 298 |  |
| 51053951150 | Atomaton Update / update | `release download` | 176 |  |
| 51053951150 | Atomaton Update / update | `pr view` | 104 |  |
| 51053951150 | Atomaton Update / update | `pr list` | 2 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/actions/runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/compare/main...6624e587d462718a567691402584e23e5aba37e5` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/releases` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053951150 | Atomaton Update / update | `api user` | 1 |  |
| 51053951150 | Atomaton Update / update | `issue list` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr checks` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr create` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr merge` | 1 |  |
| **51054766868#1** |  |  | 336 |  |
| 51054766868 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51054766868 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51057785049#1** |  |  | 1 |  |
| 51057785049 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51057621961#1** |  |  | 15 |  |
| 51057621961 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
