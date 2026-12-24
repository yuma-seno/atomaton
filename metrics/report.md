# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,729 | 4.5% | 65 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,478 | 4.3% | 97 | 5,108 | 9 | 10.1 |
| Last year | 6,312 | 4.9% | 116 | 10,246 | 9 | 11.1 |
| All time | 6,312 | 4.9% | 116 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,004 |
| `failed` | 185 |
| `context_limit` | 82 |
| `stopped` | 41 |

## Last 7 days

881 sessions.

**Ran to an end without a report:** 220 of 864 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**854,219,652 tokens** over 1,315 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 1,294 of 1,315 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 389,809 | 1,410,810 | 4,049,856 | 9,592,390 | 854,219,652 |
| messages per session | 59 | 149 | 283 | 345 | 66,447 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 313 | 35.5% |
| `engineer` | 307 | 34.8% |
| `atomaton` | 200 | 22.7% |
| `architect` | 61 | 6.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,667 | 383 | 138 | 4.4% |
| `read` | 5,060 | 100 | 3 | 2% |
| `grep` | 3,090 | 243 | 7 | 7.9% |
| `check_merge_readiness` | 1,040 | 41 | 2 | 3.9% |
| `edit` | 699 | 16 | 0 | 2.3% |
| `get_issue_comments` | 681 | 16 | 3 | 2.3% |
| `commit_and_push` | 636 | 65 | 4 | 10.2% |
| `load_skill` | 633 | 13 | 1 | 2.1% |
| `merge_base_into_branch` | 484 | 62 | 9 | 12.8% |
| `create_pr` | 475 | 123 | 2 | 25.9% |
| `get_issue` | 461 | 5 | 0 | 1.1% |
| `list_workflow_runs` | 424 | 20 | 1 | 4.7% |
| `get_pr` | 423 | 9 | 1 | 2.1% |
| `get_pr_diff` | 383 | 2 | 0 | 0.5% |
| `get_workflow_run` | 285 | 9 | 3 | 3.2% |
| `search_issues` | 276 | 0 | 0 | 0% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 248 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 218 | 13 | 0 | 6% |
| `get_branch` | 194 | 5 | 1 | 2.6% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `update_pr` | 184 | 6 | 0 | 3.3% |
| `fetch` | 179 | 10 | 0 | 5.6% |
| `create_sub_issue` | 144 | 8 | 1 | 5.6% |
| `write` | 141 | 3 | 0 | 2.1% |
| `search_code` | 128 | 0 | 0 | 0% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `delegate_large` | 100 | 0 | 0 | 0% |
| `launch_sub_agent` | 96 | 15 | 1 | 15.6% |
| `delegate_readonly_large` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 80 | 0 | 1 | 0% |
| `list` | 58 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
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
| `other` | 5,884 | 67.9% |
| `edit` | 1,522 | 17.6% |
| `open` | 643 | 7.4% |
| `search` | 402 | 4.6% |
| `verify` | 216 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 397 | 62.7% |
| `conventions` | 197 | 31.1% |
| `invariant-shape` | 26 | 4.1% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `testing` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `object-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,088 sessions.

**Ran to an end without a report:** 552 of 2,032 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,139,551,693 tokens** over 2,553 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,528 of 2,553 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,646 | 2,803,923 | 9,217,315 | 35,882,108 | 3,139,551,693 |
| messages per session | 84 | 221 | 338 | 598 | 214,912 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 752 | 36% |
| `engineer` | 710 | 34% |
| `atomaton` | 531 | 25.4% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,558 | 1,038 | 572 | 2.8% |
| `read` | 22,875 | 250 | 20 | 1.1% |
| `grep` | 11,897 | 364 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,930 | 51 | 2 | 2.6% |
| `load_skill` | 1,909 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,704 | 17 | 5 | 1% |
| `fetch` | 1,506 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,441 | 122 | 5 | 8.5% |
| `get_pr` | 1,431 | 15 | 4 | 1% |
| `get_issue` | 1,312 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,249 | 52 | 0 | 4.2% |
| `create_pr` | 1,058 | 197 | 3 | 18.6% |
| `get_pr_diff` | 904 | 3 | 0 | 0.3% |
| `write` | 821 | 13 | 0 | 1.6% |
| `get_branch` | 769 | 9 | 1 | 1.2% |
| `request_close_issue` | 659 | 8 | 0 | 1.2% |
| `glob` | 640 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 578 | 74 | 9 | 12.8% |
| `search_issues` | 568 | 1 | 0 | 0.2% |
| `merge_pr` | 550 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 294 | 9 | 3 | 3.1% |
| `get_job_log` | 256 | 9 | 1 | 3.5% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 200 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 110 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 26,964 | 71.8% |
| `edit` | 4,551 | 12.1% |
| `search` | 2,970 | 7.9% |
| `open` | 1,836 | 4.9% |
| `verify` | 1,237 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 935 | 49% |
| `conventions` | 886 | 46.4% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `testing` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `object-design` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,411 sessions.

**Ran to an end without a report:** 614 of 2,342 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,273,996,785 tokens** over 2,962 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,935 of 2,962 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,273,996,785 |
| messages per session | 89 | 234 | 397 | 731 | 268,473 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 887 | 36.8% |
| `engineer` | 817 | 33.9% |
| `atomaton` | 611 | 25.3% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,135 | 1,210 | 695 | 2.6% |
| `read` | 29,367 | 284 | 20 | 1% |
| `grep` | 16,878 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,152 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,066 | 17 | 15 | 0.8% |
| `load_skill` | 2,010 | 23 | 3 | 1.1% |
| `get_pr` | 1,796 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,649 | 132 | 5 | 8% |
| `get_check_runs` | 1,604 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,240 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,047 | 6 | 0 | 0.6% |
| `write` | 1,026 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 982 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 771 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 583 | 74 | 9 | 12.7% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 294 | 9 | 3 | 3.1% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `get_job_log` | 256 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,811 | 73.3% |
| `edit` | 5,224 | 11.3% |
| `search` | 3,507 | 7.6% |
| `open` | 2,109 | 4.6% |
| `verify` | 1,484 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 935 | 42.1% |
| `conventions` | 886 | 39.9% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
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
| `testing` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `object-design` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,544 sessions.

**Ran to an end without a report:** 614 of 2,342 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 133 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,273,996,785 tokens** over 2,962 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,935 of 2,962 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,273,996,785 |
| messages per session | 84 | 231 | 396 | 731 | 269,091 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 912 | 35.8% |
| `reviewer` | 900 | 35.4% |
| `atomaton` | 635 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,135 | 1,210 | 695 | 2.6% |
| `read` | 29,367 | 284 | 20 | 1% |
| `grep` | 16,878 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,152 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,066 | 17 | 15 | 0.8% |
| `load_skill` | 2,010 | 23 | 3 | 1.1% |
| `get_pr` | 1,796 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,649 | 132 | 5 | 8% |
| `get_check_runs` | 1,604 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,240 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,047 | 6 | 0 | 0.6% |
| `write` | 1,026 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 982 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 771 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 583 | 74 | 9 | 12.7% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 294 | 9 | 3 | 3.1% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `get_job_log` | 256 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,811 | 73.3% |
| `edit` | 5,224 | 11.3% |
| `search` | 3,507 | 7.6% |
| `open` | 2,109 | 4.6% |
| `verify` | 1,484 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 935 | 42.1% |
| `conventions` | 886 | 39.9% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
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
| `testing` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `object-design` | 1 | 0% |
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
| **Atomaton Check** | (all) | 2156 |
| Atomaton Check | `run list` | 798 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 547 |
| Atomaton Check | `api graphql` | 175 |
| Atomaton Check | `api repos/:repo/issues/:n` | 132 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 110 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 40 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `workflow run` | 16 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `pr view` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `api rate_limit` | 5 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 5 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Check | `api user` | 5 |
| Atomaton Check | `issue close` | 5 |
| Atomaton Check | `issue comment` | 5 |
| Atomaton Check | `release download` | 5 |
| Atomaton Check | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1379 |
| Atomaton Runner | `api graphql` | 360 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 321 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 150 |
| Atomaton Runner | `run list` | 132 |
| Atomaton Runner | `pr view` | 63 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 35 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 22 |
| Atomaton Runner | `api rate_limit` | 20 |
| Atomaton Runner | `issue view` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 17 |
| Atomaton Runner | `pr list` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `api repos/:repo/collaborators` | 13 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `api repos/:repo/pulls` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...0c458d72cf6741453fc476216b90d759f10a54cc` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b63fbe363e0db491a3555885906e24f8ad479532` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2299` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2300` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f78bbd61/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `issue list` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 935 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 348 |
| Atomaton Patrol | `api graphql` | 267 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 97 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 66 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 35 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `pr view` | 15 |
| Atomaton Patrol | `run list` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 10 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 441 |
| Atomaton Manual Comment | `api graphql` | 170 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 101 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 43 |
| Atomaton Manual Comment | `run list` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `pr list` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `issue comment` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `issue create` | 3 |
| Atomaton Manual Comment | `issue list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `issue edit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1943` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1944` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1945` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-1958` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 311 |
| Atomaton Sub-Issue Closed | `api graphql` | 172 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 25 |
| Atomaton Sub-Issue Closed | `pr list` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `issue comment` | 3 |
| Atomaton Sub-Issue Closed | `workflow run` | 2 |
| **Atomaton Validate PR** | (all) | 266 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 37 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `pr view` | 25 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 8 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `release download` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 5493 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 31 | 2898 | 314 | Atomaton Validate PR: 170, Atomaton Manual Comment: 351, Atomaton Check: 1292, Atomaton Patrol: 414, Atomaton Runner: 666, Atomaton Deploy: 3, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51593290905#1** |  |  | 8 | 1 |  |  |
| 51593290905 | Atomaton Validate PR / validate | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 2 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51593290905 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51593725484#1** |  |  | 421 | 0 |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51593725484 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51593725484 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51593725484 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51593725484 | Atomaton Check / signal-validation | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 1 |  |  |  |
| 51593725484 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51593725484 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51593725484 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51593725484 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51593781409#1** |  |  | 8 | 1 |  |  |
| 51593781409 | Atomaton Validate PR / validate | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 2 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51593781409 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51593960773#1** |  |  | 3 | 0 |  |  |
| 51593960773 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51593960773 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51593960773 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51592810540#1** |  |  | 111 | 16 | -326 | -293 |
| 51592810540 | Atomaton Runner / run | `api graphql` | 36 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51592810540 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2300` | 2 |  |  |  |
| 51592810540 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1958` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51592810540 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51594150765#1** |  |  | 7 | 0 |  |  |
| 51594150765 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51594150765 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51594150765 | Atomaton Check / signal-validation | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 1 |  |  |  |
| 51594150765 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51594150765 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51594150765 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51594150765 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51592983347#1** |  |  | 149 | 27 | 84 | -294 |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51592983347 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51592983347 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 7 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/compare/main...0c458d72cf6741453fc476216b90d759f10a54cc` | 4 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51592983347 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2183` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51592983347 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51594565332#1** |  |  | 8 | 1 |  |  |
| 51594565332 | Atomaton Validate PR / validate | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 2 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51594565332 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51592780681#1** |  |  | 123 | 16 | -292 | -275 |
| 51592780681 | Atomaton Runner / run | `api graphql` | 40 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51592780681 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2299` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1958` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51592780681 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51594616311#1** |  |  | 28 | 4 |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 2 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51594616311 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51594891931#1** |  |  | 0 | 0 |  |  |
| **51593990892#1** |  |  | 99 | 15 | 42 | 38 |
| 51593990892 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51593990892 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51593990892 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51593990892 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/commits/f78bbd61/check-runs` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51593990892 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51595278041#1** |  |  | 0 | 0 |  |  |
| **51588843521#1** |  |  | 184 | 27 | -87 | -72 |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 90 |  |  |  |
| 51588843521 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51588843521 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 3 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51588843521 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51588843521 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/compare/main...b63fbe363e0db491a3555885906e24f8ad479532` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 1 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51588843521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51588843521 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51595508901#1** |  |  | 8 | 1 |  |  |
| 51595508901 | Atomaton Validate PR / validate | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 2 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51595508901 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51595552294#1** |  |  | 8 | 1 |  |  |
| 51595552294 | Atomaton Validate PR / validate | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 2 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51595552294 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51595748950#1** |  |  | 22 | 5 |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 2 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51595748950 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51595908173#1** |  |  | 0 | 0 |  |  |
| **51595917741#1** |  |  | 0 | 0 |  |  |
| **51595958120#1** |  |  | 50 | 0 | 49 | 1 |
| 51595958120 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 43 |  |  |  |
| 51595958120 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51595958120 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51595958120 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51595958120 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
