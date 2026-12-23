# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,789 | 0.8% | 37 | 4,724 | 6 | 7.4 |
| Last 30 days | 4,297 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,125 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,125 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,927 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

760 sessions.

**Ran to an end without a report:** 164 of 757 sessions whose last run the core recorded as `completed` — 21.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**580,673,811 tokens** over 1,033 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the 1,010 of 1,033 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 311,108 | 1,266,163 | 3,909,043 | 9,592,390 | 580,673,811 |
| messages per session | 45 | 129 | 247 | 345 | 45,664 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 253 | 33.3% |
| `reviewer` | 248 | 32.6% |
| `atomaton` | 196 | 25.8% |
| `architect` | 63 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,346 | 295 | 110 | 4.6% |
| `read` | 3,078 | 98 | 4 | 3.2% |
| `grep` | 2,083 | 191 | 7 | 9.2% |
| `edit` | 717 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 595 | 37 | 1 | 6.2% |
| `commit_and_push` | 478 | 59 | 1 | 12.3% |
| `create_pr` | 444 | 135 | 2 | 30.4% |
| `load_skill` | 362 | 16 | 2 | 4.4% |
| `get_issue_comments` | 321 | 14 | 1 | 4.4% |
| `get_issue` | 257 | 4 | 0 | 1.6% |
| `merge_base_into_branch` | 242 | 88 | 9 | 36.4% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `get_pr` | 223 | 10 | 1 | 4.5% |
| `request_close_issue` | 223 | 4 | 0 | 1.8% |
| `delegate` | 214 | 1 | 0 | 0.5% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `merge_pr` | 189 | 2 | 0 | 1.1% |
| `get_pr_diff` | 188 | 3 | 0 | 1.6% |
| `search_issues` | 184 | 1 | 0 | 0.5% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `fetch` | 149 | 6 | 0 | 4% |
| `search_code` | 147 | 0 | 0 | 0% |
| `get_branch` | 141 | 7 | 0 | 5% |
| `get_check_runs` | 133 | 11 | 0 | 8.3% |
| `write` | 126 | 3 | 0 | 2.4% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 99 | 3 | 0 | 3% |
| `update_pr` | 92 | 6 | 0 | 6.5% |
| `delegate_large` | 70 | 0 | 0 | 0% |
| `create_root_issue` | 62 | 1 | 0 | 1.6% |
| `list` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `reload_environment` | 27 | 6 | 0 | 22.2% |
| `get_pr_reviews` | 23 | 1 | 0 | 4.3% |
| `sync_branch` | 22 | 6 | 0 | 27.3% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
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
| `other` | 4,404 | 69.4% |
| `edit` | 971 | 15.3% |
| `open` | 474 | 7.5% |
| `search` | 343 | 5.4% |
| `verify` | 154 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 211 | 58.3% |
| `conventions` | 134 | 37% |
| `invariant-shape` | 12 | 3.3% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,869 sessions.

**Ran to an end without a report:** 489 of 1,827 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,810,144,089 tokens** over 2,125 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,101 of 2,125 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,096,584 | 9,592,390 | 35,882,108 | 2,810,144,089 |
| messages per session | 78 | 224 | 340 | 598 | 190,120 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 654 | 35% |
| `engineer` | 630 | 33.7% |
| `atomaton` | 499 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,837 | 936 | 531 | 2.7% |
| `read` | 20,625 | 242 | 19 | 1.2% |
| `grep` | 10,705 | 293 | 26 | 2.7% |
| `edit` | 5,826 | 141 | 1 | 2.4% |
| `load_skill` | 1,618 | 17 | 3 | 1.1% |
| `fetch` | 1,459 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,423 | 47 | 1 | 3.3% |
| `get_issue_comments` | 1,330 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,242 | 114 | 2 | 9.2% |
| `get_pr` | 1,218 | 16 | 4 | 1.3% |
| `get_check_runs` | 1,152 | 50 | 0 | 4.3% |
| `get_issue` | 1,096 | 5 | 2 | 0.5% |
| `create_pr` | 974 | 194 | 3 | 19.9% |
| `write` | 789 | 13 | 0 | 1.6% |
| `get_branch` | 701 | 11 | 0 | 1.6% |
| `get_pr_diff` | 693 | 4 | 0 | 0.6% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 613 | 3 | 1 | 0.5% |
| `request_close_issue` | 596 | 8 | 0 | 1.3% |
| `merge_pr` | 521 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 473 | 2 | 0 | 0.4% |
| `search_issues` | 452 | 1 | 0 | 0.2% |
| `search_code` | 409 | 0 | 2 | 0% |
| `merge_base_into_branch` | 330 | 98 | 9 | 29.7% |
| `update_pr` | 316 | 26 | 0 | 8.2% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `delegate` | 277 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 109 | 2 | 0 | 1.8% |
| `delegate_large` | 104 | 3 | 0 | 2.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_readonly_large` | 87 | 0 | 0 | 0% |
| `sync_branch` | 63 | 23 | 0 | 36.5% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 33 | 6 | 0 | 18.2% |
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
| `other` | 25,262 | 72.5% |
| `edit` | 3,924 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,627 | 4.7% |
| `verify` | 1,156 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 814 | 50.3% |
| `japanese` | 737 | 45.6% |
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

2,189 sessions.

**Ran to an end without a report:** 549 of 2,134 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,944,386,554 tokens** over 2,533 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,507 of 2,533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,535,337 | 11,776,383 | 73,718,100 | 3,944,386,554 |
| messages per session | 85 | 237 | 401 | 731 | 243,327 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 788 | 36% |
| `engineer` | 735 | 33.6% |
| `atomaton` | 579 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,310 | 1,107 | 653 | 2.6% |
| `read` | 27,089 | 276 | 19 | 1% |
| `grep` | 15,675 | 405 | 46 | 2.6% |
| `edit` | 8,040 | 179 | 1 | 2.2% |
| `fetch` | 2,513 | 200 | 1 | 8% |
| `load_skill` | 1,717 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,691 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,644 | 47 | 1 | 2.9% |
| `get_pr` | 1,581 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,506 | 63 | 0 | 4.2% |
| `get_issue` | 1,461 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,448 | 124 | 2 | 8.6% |
| `create_pr` | 1,153 | 251 | 3 | 21.8% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 992 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 914 | 11 | 0 | 1.2% |
| `get_pr_diff` | 836 | 7 | 0 | 0.8% |
| `request_close_issue` | 706 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 584 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 335 | 98 | 9 | 29.3% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 316 | 26 | 0 | 8.2% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 143 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 112 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 34 | 6 | 0 | 17.6% |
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
| `other` | 32,014 | 73.9% |
| `edit` | 4,590 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,403 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 814 | 42.2% |
| `japanese` | 737 | 38.2% |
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

2,312 sessions.

**Ran to an end without a report:** 549 of 2,134 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,944,386,554 tokens** over 2,533 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,507 of 2,533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,535,337 | 11,776,383 | 73,718,100 | 3,944,386,554 |
| messages per session | 80 | 234 | 398 | 731 | 243,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 824 | 35.6% |
| `reviewer` | 797 | 34.5% |
| `atomaton` | 603 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,310 | 1,107 | 653 | 2.6% |
| `read` | 27,089 | 276 | 19 | 1% |
| `grep` | 15,675 | 405 | 46 | 2.6% |
| `edit` | 8,040 | 179 | 1 | 2.2% |
| `fetch` | 2,513 | 200 | 1 | 8% |
| `load_skill` | 1,717 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,691 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,644 | 47 | 1 | 2.9% |
| `get_pr` | 1,581 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,506 | 63 | 0 | 4.2% |
| `get_issue` | 1,461 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,448 | 124 | 2 | 8.6% |
| `create_pr` | 1,153 | 251 | 3 | 21.8% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 992 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 914 | 11 | 0 | 1.2% |
| `get_pr_diff` | 836 | 7 | 0 | 0.8% |
| `request_close_issue` | 706 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 584 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 335 | 98 | 9 | 29.3% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 316 | 26 | 0 | 8.2% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 143 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 112 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 34 | 6 | 0 | 17.6% |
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
| `other` | 32,014 | 73.9% |
| `edit` | 4,590 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,403 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 814 | 42.2% |
| `japanese` | 737 | 38.2% |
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
| **Atomaton Check** | (all) | 2446 |
| Atomaton Check | `run list` | 887 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 639 |
| Atomaton Check | `api graphql` | 204 |
| Atomaton Check | `issue list` | 147 |
| Atomaton Check | `api repos/:repo/issues/:n` | 134 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 130 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 56 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 49 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `workflow run` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Runner** | (all) | 2253 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 393 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 333 |
| Atomaton Runner | `api graphql` | 302 |
| Atomaton Runner | `run list` | 272 |
| Atomaton Runner | `pr view` | 199 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 91 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 73 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 56 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 46 |
| Atomaton Runner | `api rate_limit` | 40 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 39 |
| Atomaton Runner | `label create` | 39 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 38 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 36 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 23 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `pr list` | 20 |
| Atomaton Runner | `workflow run` | 17 |
| Atomaton Runner | `api repos/:repo/commits/48ebe2155ed61bc74ab9913332a96669dce2dc28/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 8 |
| Atomaton Runner | `api repos/:repo/commits/a0e7d2087b270aa8a6258a200556ff1af49b53ce/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ac2f32d342545ae982bd70b6f74a625f3f46eb95/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2c28a607d7fed9c9826af4916f4fd013e66137ff/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/48fefee034ffc8a86efb6db8ed9b46425cde3080/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...48ebe2155ed61bc74ab9913332a96669dce2dc28` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...a7ca75fdad029491a43c4639d849843ddbbea81e` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...2c28a607d7fed9c9826af4916f4fd013e66137ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...48fefee034ffc8a86efb6db8ed9b46425cde3080` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4c592431527c9b6780fdda7f5cfbef151f38feb4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a0e7d2087b270aa8a6258a200556ff1af49b53ce` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ac2f32d342545ae982bd70b6f74a625f3f46eb95` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ac451c28f2b595fa5168ccf57926ca9899d9476a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b07a8833d184638b18ecf815e60c819c66460e31` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...cb73379df28d156f32ff499072e725b8878d0876` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...cb781f3930890ad5d2c5caa63c9927a6e9655736` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f4a3ff291084092c98412080b7278ce4882b2d60` | 2 |
| Atomaton Runner | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c8c1f6da99f16bcf04924d4415738451a5a7c463/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ed87befc4b0fd25fe8d18275124ef4bfa884ac57/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| **Atomaton Validate PR** | (all) | 2252 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1771 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 105 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 74 |
| Atomaton Validate PR | `pr view` | 57 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api graphql` | 43 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `workflow run` | 25 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Validate PR | `release download` | 12 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...5aa87327dfb08f36db21888e5cf6dc432eff6ebd` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2c28a607d7fed9c9826af4916f4fd013e66137ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/48fefee034ffc8a86efb6db8ed9b46425cde3080/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5f59552c900bd5d5e3b188b41d1751fdc44ce117/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a0e7d2087b270aa8a6258a200556ff1af49b53ce/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ac2f32d342545ae982bd70b6f74a625f3f46eb95/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ce1827afafb9a54f41783de03e949adfe286fad8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...71312c9157acde0117317df3950ae1a9cc775875` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/063f0f6de2d38341fcf32d792423a044b8fe6491...c8a83cebf6562500bbd08a6be508cbbabd24c5fd` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...b07a8833d184638b18ecf815e60c819c66460e31` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/de31934fa62828ca03ad8d508eaf83167e097e19...5f59552c900bd5d5e3b188b41d1751fdc44ce117` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...5aa87327dfb08f36db21888e5cf6dc432eff6ebd` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Run Watch** | (all) | 374 |
| Atomaton Run Watch | `run list` | 109 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 67 |
| Atomaton Run Watch | `api graphql` | 54 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Run Watch | `api rate_limit` | 38 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Run Watch | `label create` | 10 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Run Watch | `pr view` | 8 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 259 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 171 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Manual Comment** | (all) | 246 |
| Atomaton Manual Comment | `run list` | 66 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 59 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Manual Comment | `api graphql` | 23 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 151 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 76 |
| Atomaton Sub-Issue Closed | `api graphql` | 31 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 22 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 8 |
| Atomaton Sub-Issue Closed | `pr list` | 5 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2177` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2185` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton PR Closed** | (all) | 27 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton PR Closed | `pr view` | 5 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api graphql` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/5aa87327dfb08f36db21888e5cf6dc432eff6ebd` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/de31934fa62828ca03ad8d508eaf83167e097e19...f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 8037 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 135 | 8814 | Atomaton Validate PR: 1543, Atomaton Run Watch: 401, Atomaton Manual Comment: 310, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 23, Atomaton Check: 3798, Atomaton Deploy Entry: 2, Atomaton Patrol: 259, Atomaton Runner: 2253, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-23 12:00 | 7 | 1159 | Atomaton Validate PR: 1159 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51322498739#1** |  |  | 15 |  |
| 51322498739 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51322498739 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51323063714#1** |  |  | 18 | 3 |
| 51323063714 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51323063714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51323063714 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51323063714 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51323063714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51323063714 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51323063714 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| **51323274125#1** |  |  | 5 |  |
| 51323274125 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51323274125 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51323274125 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51323386262#1** |  |  | 8 |  |
| 51323386262 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51323386262 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/check-runs` | 1 |  |
| 51323386262 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323386262 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51323386262 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51323386262 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51323386262 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51323274081#1** |  |  | 21 |  |
| 51323274081 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51323274081 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51323274081 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| 51323274081 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51323274081 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51323274081 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| **51323486909#1** |  |  | 5 |  |
| 51323486909 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51323486909 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51323486909 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51323410981#1** |  |  | 16 | 4 |
| 51323410981 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51323410981 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51323410981 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51323410981 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51323410981 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51323490859#1** |  |  | 12 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51323490859 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51323490859 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| 51323490859 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |
| 51323490859 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51323490859 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |
| 51323490859 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |
| **51323678151#1** |  |  | 17 | 0 |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51323678151 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51323678151 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323678151 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51324219008#1** |  |  | 5 |  |
| 51324219008 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51324219008 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51324219008 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |  |
| 51324219008 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51324474784#1** |  |  | 4 | 0 |
| 51324474784 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51324474784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51324474784 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51324216247#1** |  |  | 5 |  |
| 51324216247 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51324216247 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51324216247 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51324635183#1** |  |  | 4 | 0 |
| 51324635183 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51324635183 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51324635183 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51324236029#1** |  |  | 5 |  |
| 51324236029 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51324236029 | Atomaton Validate PR / validate | `api repos/:repo/compare/063f0f6de2d38341fcf32d792423a044b8fe6491...c8a83cebf6562500bbd08a6be508cbbabd24c5fd` | 1 |  |
| 51324236029 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51324236029 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51324552454#1** |  |  | 2 |  |
| 51324552454 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51324552454 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51325680064#1** |  |  | 4 | 0 |
| 51325680064 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51325680064 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51325680064 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51325898164#1** |  |  | 5 |  |
| 51325898164 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51325898164 | Atomaton Validate PR / validate | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...71312c9157acde0117317df3950ae1a9cc775875` | 1 |  |
| 51325898164 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51325898164 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51323119168#1** |  |  | 132 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 111 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51323119168 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51323119168 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51323119168 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/commits/5f59552c900bd5d5e3b188b41d1751fdc44ce117/check-runs` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/compare/de31934fa62828ca03ad8d508eaf83167e097e19...5f59552c900bd5d5e3b188b41d1751fdc44ce117` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51323119168 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51322399715#1** |  |  | 152 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 119 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51322399715 | Atomaton Validate PR / validate | `pr view` | 4 |  |
| 51322399715 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51322399715 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 2 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51322399715 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51322511102#1** |  |  | 145 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 116 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51322511102 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51322511102 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51322511102 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51322511102 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...b07a8833d184638b18ecf815e60c819c66460e31` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51322511102 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
