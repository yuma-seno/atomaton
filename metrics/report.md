# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,935 | 2% | 42 | 4,724 | 6 | 7.9 |
| Last 30 days | 4,511 | 3.3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,345 | 4.2% | 117 | 10,246 | 10 | 11.1 |
| All time | 5,345 | 4.2% | 117 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,123 |
| `failed` | 171 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

785 sessions.

**Ran to an end without a report:** 174 of 764 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**631,162,755 tokens** over 1,096 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 1,073 of 1,096 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 331,927 | 1,292,449 | 3,909,043 | 9,592,390 | 631,162,755 |
| messages per session | 48 | 132 | 258 | 345 | 50,029 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 264 | 33.6% |
| `reviewer` | 256 | 32.6% |
| `atomaton` | 196 | 25% |
| `architect` | 69 | 8.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,688 | 296 | 109 | 4.4% |
| `read` | 3,559 | 101 | 2 | 2.8% |
| `grep` | 2,395 | 200 | 7 | 8.4% |
| `edit` | 708 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 692 | 35 | 1 | 5.1% |
| `commit_and_push` | 516 | 64 | 1 | 12.4% |
| `create_pr` | 447 | 135 | 2 | 30.2% |
| `load_skill` | 447 | 14 | 2 | 3.1% |
| `get_issue_comments` | 431 | 14 | 2 | 3.2% |
| `get_issue` | 311 | 3 | 0 | 1% |
| `list_workflow_runs` | 301 | 15 | 0 | 5% |
| `merge_base_into_branch` | 300 | 74 | 9 | 24.7% |
| `get_pr` | 262 | 8 | 2 | 3.1% |
| `search_issues` | 246 | 0 | 0 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `get_pr_diff` | 230 | 2 | 0 | 0.9% |
| `delegate` | 228 | 1 | 0 | 0.4% |
| `get_workflow_run` | 221 | 6 | 3 | 2.7% |
| `request_close_issue` | 219 | 4 | 0 | 1.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 152 | 7 | 0 | 4.6% |
| `search_code` | 150 | 0 | 0 | 0% |
| `get_check_runs` | 147 | 11 | 0 | 7.5% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `get_branch` | 136 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `update_pr` | 114 | 6 | 0 | 5.3% |
| `glob` | 113 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 97 | 16 | 1 | 16.5% |
| `create_root_issue` | 73 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 72 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,611 | 68.9% |
| `edit` | 1,047 | 15.7% |
| `open` | 510 | 7.6% |
| `search` | 362 | 5.4% |
| `verify` | 158 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 270 | 60.4% |
| `conventions` | 153 | 34.2% |
| `invariant-shape` | 18 | 4% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,924 sessions.

**Ran to an end without a report:** 499 of 1,864 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,880,665,101 tokens** over 2,233 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,209 of 2,233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 3,035,123 | 9,427,728 | 35,882,108 | 2,880,665,101 |
| messages per session | 80 | 222 | 340 | 598 | 195,493 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 672 | 34.9% |
| `engineer` | 648 | 33.7% |
| `atomaton` | 510 | 26.5% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,237 | 943 | 537 | 2.7% |
| `read` | 21,138 | 246 | 19 | 1.2% |
| `grep` | 11,035 | 306 | 26 | 2.8% |
| `edit` | 5,824 | 141 | 1 | 2.4% |
| `load_skill` | 1,706 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,544 | 45 | 1 | 2.9% |
| `fetch` | 1,465 | 103 | 1 | 7% |
| `get_issue_comments` | 1,447 | 15 | 4 | 1% |
| `commit_and_push` | 1,291 | 121 | 2 | 9.4% |
| `get_pr` | 1,262 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,173 | 50 | 0 | 4.3% |
| `get_issue` | 1,154 | 4 | 2 | 0.3% |
| `create_pr` | 991 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 743 | 3 | 0 | 0.4% |
| `get_branch` | 709 | 11 | 0 | 1.6% |
| `list` | 627 | 7 | 0 | 1.1% |
| `glob` | 626 | 3 | 1 | 0.5% |
| `request_close_issue` | 602 | 8 | 0 | 1.3% |
| `merge_pr` | 525 | 4 | 0 | 0.8% |
| `search_issues` | 516 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 481 | 1 | 0 | 0.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `merge_base_into_branch` | 393 | 86 | 9 | 21.9% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 301 | 15 | 0 | 5% |
| `delegate` | 291 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `get_workflow_run` | 221 | 6 | 3 | 2.7% |
| `launch_sub_agent` | 201 | 18 | 1 | 9% |
| `list_prs` | 158 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly_large` | 100 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 45 | 2 | 0 | 4.4% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,455 | 72.2% |
| `edit` | 4,025 | 11.4% |
| `search` | 2,905 | 8.2% |
| `open` | 1,682 | 4.8% |
| `verify` | 1,170 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 835 | 48.9% |
| `japanese` | 799 | 46.8% |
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

2,247 sessions.

**Ran to an end without a report:** 561 of 2,174 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 86 | 236 | 400 | 731 | 249,054 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 807 | 35.9% |
| `engineer` | 755 | 33.6% |
| `atomaton` | 590 | 26.3% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,814 | 1,115 | 660 | 2.5% |
| `read` | 27,630 | 280 | 19 | 1% |
| `grep` | 16,016 | 418 | 46 | 2.6% |
| `edit` | 8,057 | 179 | 1 | 2.2% |
| `fetch` | 2,526 | 201 | 1 | 8% |
| `get_issue_comments` | 1,809 | 15 | 14 | 0.8% |
| `load_skill` | 1,807 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,766 | 45 | 1 | 2.5% |
| `get_pr` | 1,627 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,528 | 63 | 0 | 4.1% |
| `get_issue` | 1,521 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,499 | 131 | 2 | 8.7% |
| `create_pr` | 1,173 | 254 | 3 | 21.7% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 922 | 11 | 0 | 1.2% |
| `get_pr_diff` | 886 | 6 | 0 | 0.7% |
| `request_close_issue` | 714 | 9 | 0 | 1.3% |
| `search_issues` | 650 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 398 | 86 | 9 | 21.6% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 320 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 301 | 15 | 0 | 5% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 221 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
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
| `other` | 32,302 | 73.7% |
| `edit` | 4,698 | 10.7% |
| `search` | 3,442 | 7.9% |
| `open` | 1,955 | 4.5% |
| `verify` | 1,417 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 835 | 41.4% |
| `japanese` | 799 | 39.6% |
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

2,370 sessions.

**Ran to an end without a report:** 561 of 2,174 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 80 | 233 | 398 | 731 | 249,566 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 844 | 35.6% |
| `reviewer` | 816 | 34.4% |
| `atomaton` | 614 | 25.9% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,814 | 1,115 | 660 | 2.5% |
| `read` | 27,630 | 280 | 19 | 1% |
| `grep` | 16,016 | 418 | 46 | 2.6% |
| `edit` | 8,057 | 179 | 1 | 2.2% |
| `fetch` | 2,526 | 201 | 1 | 8% |
| `get_issue_comments` | 1,809 | 15 | 14 | 0.8% |
| `load_skill` | 1,807 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,766 | 45 | 1 | 2.5% |
| `get_pr` | 1,627 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,528 | 63 | 0 | 4.1% |
| `get_issue` | 1,521 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,499 | 131 | 2 | 8.7% |
| `create_pr` | 1,173 | 254 | 3 | 21.7% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 922 | 11 | 0 | 1.2% |
| `get_pr_diff` | 886 | 6 | 0 | 0.7% |
| `request_close_issue` | 714 | 9 | 0 | 1.3% |
| `search_issues` | 650 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 398 | 86 | 9 | 21.6% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 339 | 26 | 0 | 7.7% |
| `delegate` | 320 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 301 | 15 | 0 | 5% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 221 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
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
| `other` | 32,302 | 73.7% |
| `edit` | 4,698 | 10.7% |
| `search` | 3,442 | 7.9% |
| `open` | 1,955 | 4.5% |
| `verify` | 1,417 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 835 | 41.4% |
| `japanese` | 799 | 39.6% |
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
| 2026-12-23 | `search` | 2 | 2 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |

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
| **Atomaton Check** | (all) | 3701 |
| Atomaton Check | `run list` | 1413 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 928 |
| Atomaton Check | `api graphql` | 317 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 208 |
| Atomaton Check | `api repos/:repo/issues/:n` | 188 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 80 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `workflow run` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Check | `api rate_limit` | 1 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Validate PR** | (all) | 1452 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1221 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 46 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 30 |
| Atomaton Validate PR | `pr view` | 29 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api graphql` | 18 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 16 |
| Atomaton Validate PR | `workflow run` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/17353c5e5af4fe9cfb723c3f1973664d9e1e2f60/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a38e65514bb488ca9fb3271f6d4610c66b73ef5b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Runner** | (all) | 1346 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 202 |
| Atomaton Runner | `api graphql` | 194 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 191 |
| Atomaton Runner | `run list` | 144 |
| Atomaton Runner | `pr view` | 118 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 87 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 35 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 33 |
| Atomaton Runner | `api rate_limit` | 28 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 24 |
| Atomaton Runner | `label create` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 20 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Runner | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/17353c5e5af4fe9cfb723c3f1973664d9e1e2f60/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1886` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 5 |
| Atomaton Runner | `api repos/:repo/merges` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...8dabec45a5bddc608c706cdc9ea5ff3857e78255` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...e1969fffddd27a00cbb8fd641ca93a8f8182f48d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...11307408a7a06b5639b0bfe567bb5afa72f28452` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...17353c5e5af4fe9cfb723c3f1973664d9e1e2f60` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2a640fc12e3ab8fc5f28a6e2948518e07ad63c41` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...76730c9fc564a56ffaf7383a7d09c242f4a683be` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...81cdbe3c1b651b4743a47cc528901a6d24982200` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 159 |
| Atomaton Patrol | `api graphql` | 69 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 67 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Run Watch** | (all) | 113 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 38 |
| Atomaton Run Watch | `run list` | 20 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 14 |
| Atomaton Run Watch | `api rate_limit` | 10 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 10 |
| Atomaton Run Watch | `api graphql` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Run Watch | `label create` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Manual Comment** | (all) | 45 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api graphql` | 5 |
| Atomaton Manual Comment | `run list` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 6818 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 22 | 3800 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 749, Atomaton Patrol: 155, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51384314902#1** |  |  | 2 |  |
| 51384314902 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51384314902 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51384401486#1** |  |  | 2 |  |
| 51384401486 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51384401486 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51386318318#1** |  |  | 27 | 15 |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51386318318 | Atomaton Runner / run | `pr view` | 4 |  |
| 51386318318 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51386318318 | Atomaton Runner / run | `api graphql` | 1 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51386318318 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51386438540#1** |  |  | 36 | 13 |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51386438540 | Atomaton Runner / run | `api graphql` | 7 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51386438540 | Atomaton Runner / run | `pr view` | 4 |  |
| 51386438540 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51386438540 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51386438540 | Atomaton Runner / run | `pr list` | 1 |  |
| **51385677044#1** |  |  | 373 |  |
| 51385677044 | Atomaton Check / checks-w1 | `run list` | 142 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 96 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api graphql` | 31 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 21 |  |
| 51385677044 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51385677044 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51385677044 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51385677044 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51385677044 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51385677044 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51387767851#1** |  |  | 4 | 0 |
| 51387767851 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51387767851 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51387767851 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51386561749#1** |  |  | 420 |  |
| 51386561749 | Atomaton Check / checks-w1 | `run list` | 155 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 104 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |
| 51386561749 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51386561749 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51386561749 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51386561749 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `pr view` | 1 |  |
| 51386561749 | Atomaton Check / checks-w1 | `release download` | 1 |  |
| **51388117204#1** |  |  | 5 |  |
| 51388117204 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51388117204 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51388117204 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51388203597#1** |  |  | 4 | 0 |
| 51388203597 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51388203597 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51388203597 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51388992687#1** |  |  | 100 | 94 |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51388992687 | Atomaton Runner / run | `run list` | 12 |  |
| 51388992687 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51388992687 | Atomaton Runner / run | `pr view` | 11 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 5 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51388992687 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/compare/main...c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51388992687 | Atomaton Runner / run | `label create` | 2 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51388992687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51388992687 | Atomaton Runner / run | `pr list` | 1 |  |
| **51388999128#1** |  |  | 104 | 90 |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51388999128 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51388999128 | Atomaton Runner / run | `run list` | 12 |  |
| 51388999128 | Atomaton Runner / run | `pr view` | 11 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/commits/17353c5e5af4fe9cfb723c3f1973664d9e1e2f60/check-runs` | 5 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51388999128 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/compare/main...17353c5e5af4fe9cfb723c3f1973664d9e1e2f60` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51388999128 | Atomaton Runner / run | `label create` | 2 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51388999128 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51388999128 | Atomaton Runner / run | `pr list` | 1 |  |
| **51390343004#1** |  |  | 2 |  |
| 51390343004 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51390343004 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51390267564#1** |  |  | 139 | -998 |
| 51390267564 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 59 |  |
| 51390267564 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51390267564 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51390267564 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51390267564 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| 51390267564 | Atomaton Patrol / dashboard | `api graphql` | 69 |  |
| 51390267564 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51390145670#1** |  |  | 104 | -1074 |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51390145670 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51390145670 | Atomaton Runner / run | `run list` | 12 |  |
| 51390145670 | Atomaton Runner / run | `pr view` | 11 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 5 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51390145670 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/compare/main...81cdbe3c1b651b4743a47cc528901a6d24982200` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51390145670 | Atomaton Runner / run | `label create` | 2 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51390145670 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51390145670 | Atomaton Runner / run | `pr list` | 1 |  |
| **51390508325#1** |  |  | 77 | -1130 |
| 51390508325 | Atomaton Runner / run | `api graphql` | 23 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51390508325 | Atomaton Runner / run | `run list` | 12 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51390508325 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51390508325 | Atomaton Runner / run | `label create` | 2 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |  |
| 51390508325 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51390508325 | Atomaton Runner / run | `pr list` | 1 |  |
| **51390623051#1** |  |  | 77 | -1125 |
| 51390623051 | Atomaton Runner / run | `api graphql` | 23 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51390623051 | Atomaton Runner / run | `run list` | 12 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51390623051 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51390623051 | Atomaton Runner / run | `label create` | 2 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |  |
| 51390623051 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51390623051 | Atomaton Runner / run | `pr list` | 1 |  |
| **51390815805#1** |  |  | 85 | 104 |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51390815805 | Atomaton Runner / run | `run list` | 12 |  |
| 51390815805 | Atomaton Runner / run | `pr view` | 11 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 5 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51390815805 | Atomaton Runner / run | `api graphql` | 3 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51390815805 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/compare/main...11307408a7a06b5639b0bfe567bb5afa72f28452` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51390815805 | Atomaton Runner / run | `label create` | 2 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51390815805 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51391167932#1** |  |  | 102 | 69 |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51391167932 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51391167932 | Atomaton Runner / run | `run list` | 12 |  |
| 51391167932 | Atomaton Runner / run | `pr view` | 11 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 5 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51391167932 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/compare/main...2a640fc12e3ab8fc5f28a6e2948518e07ad63c41` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51391167932 | Atomaton Runner / run | `label create` | 2 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51391167932 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51391167932 | Atomaton Runner / run | `pr list` | 1 |  |
| **51388998660#1** |  |  | 100 | -899 |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51388998660 | Atomaton Runner / run | `run list` | 12 |  |
| 51388998660 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51388998660 | Atomaton Runner / run | `pr view` | 11 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 5 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51388998660 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/compare/main...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51388998660 | Atomaton Runner / run | `label create` | 2 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51388998660 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51388998660 | Atomaton Runner / run | `pr list` | 1 |  |
| **51395987120#1** |  |  | 16 | 14 |
| 51395987120 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 8 |  |
| 51395987120 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51395987120 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51395987120 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51395987120 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
