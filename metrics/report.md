# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,929 | 1.5% | 42 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,502 | 3.1% | 94 | 5,108 | 9 | 10.1 |
| Last year | 5,335 | 4% | 117 | 10,246 | 10 | 11.1 |
| All time | 5,335 | 4% | 117 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,123 |
| `failed` | 161 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

786 sessions.

**Ran to an end without a report:** 174 of 775 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**631,355,946 tokens** over 1,098 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 1,075 of 1,098 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 331,294 | 1,292,449 | 3,909,043 | 9,592,390 | 631,355,946 |
| messages per session | 48 | 132 | 258 | 345 | 50,039 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 262 | 33.3% |
| `reviewer` | 256 | 32.6% |
| `atomaton` | 198 | 25.2% |
| `architect` | 70 | 8.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,691 | 296 | 109 | 4.4% |
| `read` | 3,559 | 101 | 2 | 2.8% |
| `grep` | 2,396 | 200 | 7 | 8.3% |
| `edit` | 708 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 692 | 35 | 1 | 5.1% |
| `commit_and_push` | 516 | 64 | 1 | 12.4% |
| `load_skill` | 448 | 14 | 2 | 3.1% |
| `create_pr` | 447 | 135 | 2 | 30.2% |
| `get_issue_comments` | 431 | 14 | 2 | 3.2% |
| `get_issue` | 311 | 3 | 0 | 1% |
| `list_workflow_runs` | 301 | 15 | 0 | 5% |
| `merge_base_into_branch` | 300 | 74 | 9 | 24.7% |
| `get_pr` | 262 | 8 | 2 | 3.1% |
| `search_issues` | 248 | 0 | 0 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `get_pr_diff` | 230 | 2 | 0 | 0.9% |
| `delegate` | 228 | 1 | 0 | 0.4% |
| `get_workflow_run` | 221 | 6 | 3 | 2.7% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 152 | 7 | 0 | 4.6% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `get_check_runs` | 147 | 11 | 0 | 7.5% |
| `get_branch` | 138 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `update_pr` | 114 | 6 | 0 | 5.3% |
| `glob` | 113 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 100 | 16 | 1 | 16% |
| `create_root_issue` | 73 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 72 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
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
| `other` | 4,613 | 68.9% |
| `edit` | 1,047 | 15.6% |
| `open` | 511 | 7.6% |
| `search` | 362 | 5.4% |
| `verify` | 158 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 271 | 60.5% |
| `conventions` | 153 | 34.2% |
| `invariant-shape` | 18 | 4% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,923 sessions.

**Ran to an end without a report:** 500 of 1,873 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,880,665,101 tokens** over 2,233 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,209 of 2,233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 3,035,123 | 9,427,728 | 35,882,108 | 2,880,665,101 |
| messages per session | 80 | 222 | 340 | 598 | 195,565 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 672 | 34.9% |
| `engineer` | 647 | 33.6% |
| `atomaton` | 510 | 26.5% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,284 | 943 | 537 | 2.7% |
| `read` | 21,144 | 246 | 19 | 1.2% |
| `grep` | 11,035 | 306 | 26 | 2.8% |
| `edit` | 5,827 | 141 | 1 | 2.4% |
| `load_skill` | 1,707 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,544 | 45 | 1 | 2.9% |
| `fetch` | 1,467 | 103 | 1 | 7% |
| `get_issue_comments` | 1,447 | 15 | 4 | 1% |
| `commit_and_push` | 1,292 | 121 | 2 | 9.4% |
| `get_pr` | 1,262 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,173 | 50 | 0 | 4.3% |
| `get_issue` | 1,156 | 4 | 2 | 0.3% |
| `create_pr` | 992 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 743 | 3 | 0 | 0.4% |
| `get_branch` | 709 | 11 | 0 | 1.6% |
| `list` | 627 | 7 | 0 | 1.1% |
| `glob` | 626 | 3 | 1 | 0.5% |
| `request_close_issue` | 603 | 8 | 0 | 1.3% |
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
| `other` | 25,500 | 72.3% |
| `edit` | 4,027 | 11.4% |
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
| `project/conventions` | 1 | 0.1% |

## Last year

2,245 sessions.

**Ran to an end without a report:** 561 of 2,182 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 86 | 236 | 400 | 731 | 249,002 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 807 | 35.9% |
| `engineer` | 753 | 33.5% |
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

2,368 sessions.

**Ran to an end without a report:** 561 of 2,182 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,015,110,193 tokens** over 2,642 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,616 of 2,642 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,420,967 | 11,772,980 | 73,718,100 | 4,015,110,193 |
| messages per session | 81 | 233 | 398 | 731 | 249,514 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 842 | 35.6% |
| `reviewer` | 816 | 34.5% |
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
| **Atomaton Check** | (all) | 3228 |
| Atomaton Check | `run list` | 1218 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 825 |
| Atomaton Check | `api graphql` | 267 |
| Atomaton Check | `issue list` | 189 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 180 |
| Atomaton Check | `api repos/:repo/issues/:n` | 162 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 72 |
| Atomaton Check | `pr list` | 72 |
| Atomaton Check | `api repos/:repo/collaborators` | 63 |
| Atomaton Check | `issue create` | 63 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 18 |
| Atomaton Check | `workflow run` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 9 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Check | `issue close` | 9 |
| Atomaton Check | `issue comment` | 9 |
| **Atomaton Runner** | (all) | 2736 |
| Atomaton Runner | `api graphql` | 517 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 479 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 445 |
| Atomaton Runner | `run list` | 284 |
| Atomaton Runner | `pr view` | 193 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 84 |
| Atomaton Runner | `api rate_limit` | 56 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 46 |
| Atomaton Runner | `label create` | 46 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 42 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 40 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 32 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |
| Atomaton Runner | `pr list` | 31 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1886` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 15 |
| Atomaton Runner | `workflow run` | 15 |
| Atomaton Runner | `api repos/:repo/pulls` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 10 |
| Atomaton Runner | `api repos/:repo/merges` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 10 |
| Atomaton Runner | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 9 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 8 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 7 |
| Atomaton Runner | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4018746324fb5ce811dcbc71d99d99406683f778/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |
| Atomaton Runner | `api repos/:repo/commits/17353c5e5af4fe9cfb723c3f1973664d9e1e2f60/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...8dabec45a5bddc608c706cdc9ea5ff3857e78255` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...0a05e683763d4c1b84f26496b59732287fa89043` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...b7afc21b1e08afb0ccf56122b284d72bdec0e752` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...b8d003922471da315319900b09cb5de5d1ad50df` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...17353c5e5af4fe9cfb723c3f1973664d9e1e2f60` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4018746324fb5ce811dcbc71d99d99406683f778` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...81cdbe3c1b651b4743a47cc528901a6d24982200` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f8b4511f392081d7037679aaffd362f3d34446e2` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 2 |
| Atomaton Runner | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2208` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2209` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 863 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 661 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 37 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api graphql` | 16 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/129b0ca2fea6d7db2fdec86dd48924e63147d23e...76730c9fc564a56ffaf7383a7d09c242f4a683be` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `release download` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Run Watch** | (all) | 578 |
| Atomaton Run Watch | `run list` | 139 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 86 |
| Atomaton Run Watch | `api graphql` | 78 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 75 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 59 |
| Atomaton Run Watch | `api rate_limit` | 50 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 19 |
| Atomaton Run Watch | `label create` | 19 |
| Atomaton Run Watch | `pr view` | 13 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 439 |
| Atomaton Manual Comment | `run list` | 99 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 70 |
| Atomaton Manual Comment | `api graphql` | 65 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 54 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 38 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 21 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Manual Comment | `pr view` | 11 |
| Atomaton Manual Comment | `workflow run` | 11 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `api repos/:repo/merges` | 1 |
| **Atomaton Patrol** | (all) | 221 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 132 |
| Atomaton Patrol | `api graphql` | 69 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Entry** | (all) | 89 |
| Atomaton Entry | `api graphql` | 25 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 17 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 29 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton PR Entry** | (all) | 15 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton PR Entry | `pr view` | 3 |
| Atomaton PR Entry | `run list` | 3 |
| Atomaton PR Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 8200 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 94 | 6212 | Atomaton Validate PR: 831, Atomaton Manual Comment: 242, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 481, Atomaton Runner: 1878, Atomaton Check: 2518, Atomaton Patrol: 221, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51380091295#1** |  |  | 0 |  |
| **51380771825#1** |  |  | 0 |  |
| **51381700675#1** |  |  | 11 |  |
| 51381700675 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51381700675 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51381700675 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51381700675 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51381700675 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51381889692#1** |  |  | 18 |  |
| 51381889692 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51381889692 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51382051173#1** |  |  | 16 |  |
| 51382051173 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51382051173 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51382051173 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51382051173 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51380704277#1** |  |  | 131 | 127 |
| 51380704277 | Atomaton Runner / run | `api graphql` | 24 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |
| 51380704277 | Atomaton Runner / run | `run list` | 14 |  |
| 51380704277 | Atomaton Runner / run | `pr view` | 11 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 5 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1886` | 5 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51380704277 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1886...8dabec45a5bddc608c706cdc9ea5ff3857e78255` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51380704277 | Atomaton Runner / run | `label create` | 2 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51380704277 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51380704277 | Atomaton Runner / run | `pr list` | 1 |  |
| 51380704277 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51380866605#1** |  |  | 0 |  |
| **51381302213#1** |  |  | 18 | 3 |
| 51381302213 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51381302213 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51381302213 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51381302213 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51381302213 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51381302213 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51381302213 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51381687714#1** |  |  | 27 | 3 |
| 51381687714 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51381687714 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51381687714 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51381687714 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51381687714 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51381687714 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51382144735#1** |  |  | 31 | 11 |
| 51382144735 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |
| 51382144735 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51382144735 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51382144735 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51381037657#1** |  |  | 131 | 161 |
| 51381037657 | Atomaton Runner / run | `api graphql` | 23 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51381037657 | Atomaton Runner / run | `run list` | 14 |  |
| 51381037657 | Atomaton Runner / run | `pr view` | 11 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 5 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |  |
| 51381037657 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51381037657 | Atomaton Runner / run | `label create` | 2 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51381037657 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51381037657 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51381037657 | Atomaton Runner / run | `pr list` | 1 |  |
| **51382196215#1** |  |  | 108 | 65 |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51382196215 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51382196215 | Atomaton Runner / run | `run list` | 12 |  |
| 51382196215 | Atomaton Runner / run | `pr view` | 11 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 5 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 5 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51382196215 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51382196215 | Atomaton Runner / run | `label create` | 2 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51382196215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51382196215 | Atomaton Runner / run | `pr list` | 1 |  |
| **51383390170#1** |  |  | 60 | 62 |
| 51383390170 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 51 |  |
| 51383390170 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51383390170 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51383390170 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51383390170 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51382804844#1** |  |  | 21 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 6 |  |
| 51382804844 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51382804844 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51382804844 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51382804844 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51382295501#1** |  |  | 35 | 10 |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 10 |  |
| 51382295501 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51382295501 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51382295501 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51382295501 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51382295501 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51382295501 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51383548027#1** |  |  | 21 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 6 |  |
| 51383548027 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51383548027 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51383548027 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51383548027 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51383632515#1** |  |  | 45 | 5 |
| 51383632515 | Atomaton Run Watch / watch | `api graphql` | 18 |  |
| 51383632515 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 10 |  |
| 51383632515 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 5 |  |
| 51383632515 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51383632515 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51383632515 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51383632515 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51383632515 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51383838296#1** |  |  | 39 | 16 |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 14 |  |
| 51383838296 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51383838296 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51383838296 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51383838296 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51383838296 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51383838296 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51384004025#1** |  |  | 40 | 18 |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 16 |  |
| 51384004025 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51384004025 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51384004025 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |  |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51384004025 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51384004025 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51384004025 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51384570475#1** |  |  | 26 | 17 |
| 51384570475 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51384570475 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51384570475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51384570475 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51384570475 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51384570475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51384570475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51384570475 | Atomaton Run Watch / watch | `label create` | 1 |  |
