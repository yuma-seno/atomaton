# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,798 | 0.8% | 37 | 4,724 | 6 | 7.4 |
| Last 30 days | 4,292 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,120 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,120 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,922 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

767 sessions.

**Ran to an end without a report:** 164 of 764 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**584,642,151 tokens** over 1,040 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the 1,017 of 1,040 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 311,159 | 1,280,548 | 3,909,043 | 9,592,390 | 584,642,151 |
| messages per session | 44 | 128 | 247 | 345 | 45,899 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 255 | 33.2% |
| `reviewer` | 251 | 32.7% |
| `atomaton` | 198 | 25.8% |
| `architect` | 63 | 8.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,380 | 299 | 112 | 4.7% |
| `read` | 3,088 | 98 | 4 | 3.2% |
| `grep` | 2,077 | 191 | 7 | 9.2% |
| `edit` | 719 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 595 | 34 | 1 | 5.7% |
| `commit_and_push` | 477 | 53 | 1 | 11.1% |
| `create_pr` | 450 | 136 | 2 | 30.2% |
| `load_skill` | 363 | 16 | 2 | 4.4% |
| `get_issue_comments` | 323 | 14 | 1 | 4.3% |
| `get_issue` | 258 | 4 | 0 | 1.6% |
| `merge_base_into_branch` | 244 | 89 | 9 | 36.5% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `get_pr` | 226 | 10 | 1 | 4.4% |
| `request_close_issue` | 226 | 4 | 0 | 1.8% |
| `delegate` | 213 | 1 | 0 | 0.5% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `get_pr_diff` | 189 | 2 | 0 | 1.1% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `search_issues` | 184 | 1 | 0 | 0.5% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `fetch` | 161 | 6 | 0 | 3.7% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 148 | 7 | 0 | 4.7% |
| `get_check_runs` | 134 | 10 | 0 | 7.5% |
| `write` | 130 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 101 | 3 | 0 | 3% |
| `update_pr` | 93 | 6 | 0 | 6.5% |
| `delegate_large` | 69 | 0 | 0 | 0% |
| `list` | 63 | 3 | 0 | 4.8% |
| `create_root_issue` | 61 | 1 | 0 | 1.6% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `get_pr_reviews` | 23 | 1 | 0 | 4.3% |
| `sync_branch` | 23 | 7 | 0 | 30.4% |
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
| `other` | 4,432 | 69.5% |
| `edit` | 973 | 15.3% |
| `open` | 476 | 7.5% |
| `search` | 346 | 5.4% |
| `verify` | 153 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 210 | 57.9% |
| `conventions` | 136 | 37.5% |
| `invariant-shape` | 12 | 3.3% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,868 sessions.

**Ran to an end without a report:** 489 of 1,826 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,810,144,089 tokens** over 2,125 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,101 of 2,125 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,096,584 | 9,592,390 | 35,882,108 | 2,810,144,089 |
| messages per session | 78 | 224 | 340 | 598 | 189,991 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 654 | 35% |
| `engineer` | 629 | 33.7% |
| `atomaton` | 499 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,831 | 936 | 531 | 2.7% |
| `read` | 20,618 | 240 | 19 | 1.2% |
| `grep` | 10,695 | 293 | 26 | 2.7% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,616 | 17 | 3 | 1.1% |
| `fetch` | 1,459 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,420 | 44 | 1 | 3.1% |
| `get_issue_comments` | 1,330 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,235 | 108 | 2 | 8.7% |
| `get_pr` | 1,218 | 16 | 4 | 1.3% |
| `get_check_runs` | 1,151 | 49 | 0 | 4.3% |
| `get_issue` | 1,095 | 5 | 2 | 0.5% |
| `create_pr` | 974 | 193 | 3 | 19.8% |
| `write` | 787 | 13 | 0 | 1.7% |
| `get_branch` | 701 | 11 | 0 | 1.6% |
| `get_pr_diff` | 691 | 3 | 0 | 0.4% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 612 | 3 | 1 | 0.5% |
| `request_close_issue` | 596 | 8 | 0 | 1.3% |
| `merge_pr` | 521 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 473 | 2 | 0 | 0.4% |
| `search_issues` | 452 | 1 | 0 | 0.2% |
| `search_code` | 409 | 0 | 2 | 0% |
| `merge_base_into_branch` | 330 | 98 | 9 | 29.7% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `delegate` | 275 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 108 | 2 | 0 | 1.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_large` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 87 | 0 | 0 | 0% |
| `sync_branch` | 63 | 23 | 0 | 36.5% |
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
| `other` | 25,259 | 72.5% |
| `edit` | 3,922 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,627 | 4.7% |
| `verify` | 1,155 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 50.3% |
| `japanese` | 736 | 45.5% |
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

2,188 sessions.

**Ran to an end without a report:** 549 of 2,133 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,944,386,554 tokens** over 2,533 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,507 of 2,533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,535,337 | 11,776,383 | 73,718,100 | 3,944,386,554 |
| messages per session | 85 | 237 | 401 | 731 | 243,198 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 788 | 36% |
| `engineer` | 734 | 33.5% |
| `atomaton` | 579 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,304 | 1,107 | 653 | 2.6% |
| `read` | 27,082 | 274 | 19 | 1% |
| `grep` | 15,665 | 405 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,513 | 200 | 1 | 8% |
| `load_skill` | 1,715 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,691 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,641 | 44 | 1 | 2.7% |
| `get_pr` | 1,581 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,505 | 62 | 0 | 4.1% |
| `get_issue` | 1,460 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,441 | 118 | 2 | 8.2% |
| `create_pr` | 1,153 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 914 | 11 | 0 | 1.2% |
| `get_pr_diff` | 834 | 6 | 0 | 0.7% |
| `request_close_issue` | 706 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 584 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 335 | 98 | 9 | 29.3% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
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
| `other` | 32,011 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.2% |
| `japanese` | 736 | 38.2% |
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

2,311 sessions.

**Ran to an end without a report:** 549 of 2,133 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,944,386,554 tokens** over 2,533 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,507 of 2,533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,535,337 | 11,776,383 | 73,718,100 | 3,944,386,554 |
| messages per session | 79 | 234 | 398 | 731 | 243,710 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 823 | 35.6% |
| `reviewer` | 797 | 34.5% |
| `atomaton` | 603 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,304 | 1,107 | 653 | 2.6% |
| `read` | 27,082 | 274 | 19 | 1% |
| `grep` | 15,665 | 405 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,513 | 200 | 1 | 8% |
| `load_skill` | 1,715 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,691 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,641 | 44 | 1 | 2.7% |
| `get_pr` | 1,581 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,505 | 62 | 0 | 4.1% |
| `get_issue` | 1,460 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,441 | 118 | 2 | 8.2% |
| `create_pr` | 1,153 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 914 | 11 | 0 | 1.2% |
| `get_pr_diff` | 834 | 6 | 0 | 0.7% |
| `request_close_issue` | 706 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 584 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 335 | 98 | 9 | 29.3% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `list_workflow_runs` | 229 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 189 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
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
| `other` | 32,011 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.2% |
| `japanese` | 736 | 38.2% |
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
| **Atomaton Check** | (all) | 5198 |
| Atomaton Check | `run list` | 1876 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1363 |
| Atomaton Check | `api graphql` | 431 |
| Atomaton Check | `issue list` | 315 |
| Atomaton Check | `api repos/:repo/issues/:n` | 286 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 275 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 120 |
| Atomaton Check | `pr list` | 120 |
| Atomaton Check | `api repos/:repo/collaborators` | 105 |
| Atomaton Check | `issue create` | 105 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 30 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 30 |
| Atomaton Check | `workflow run` | 30 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 15 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Check | `issue close` | 15 |
| Atomaton Check | `issue comment` | 15 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `release download` | 2 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton Runner** | (all) | 3189 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 583 |
| Atomaton Runner | `api graphql` | 523 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 493 |
| Atomaton Runner | `run list` | 336 |
| Atomaton Runner | `pr view` | 251 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 113 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 106 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 62 |
| Atomaton Runner | `api rate_limit` | 60 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 60 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 53 |
| Atomaton Runner | `label create` | 53 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 48 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 42 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 42 |
| Atomaton Runner | `api repos/:repo/collaborators` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 30 |
| Atomaton Runner | `pr list` | 30 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 23 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Runner | `api repos/:repo/commits/48ebe2155ed61bc74ab9913332a96669dce2dc28/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a0e7d2087b270aa8a6258a200556ff1af49b53ce/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 6 |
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
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27469adbb99667c1b924e15cc9f36d188755f4b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2c28a607d7fed9c9826af4916f4fd013e66137ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...48fefee034ffc8a86efb6db8ed9b46425cde3080` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4c592431527c9b6780fdda7f5cfbef151f38feb4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a0e7d2087b270aa8a6258a200556ff1af49b53ce` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a62042d34930f4c3435fbfd41b7ff7561f450fa7` | 2 |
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
| Atomaton Runner | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| **Atomaton Validate PR** | (all) | 2009 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1572 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 102 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 67 |
| Atomaton Validate PR | `pr view` | 54 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 32 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `workflow run` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/1813474e0ff59fa544281cf99677b070b26bd433/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...5aa87327dfb08f36db21888e5cf6dc432eff6ebd` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/48ebe2155ed61bc74ab9913332a96669dce2dc28/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/48fefee034ffc8a86efb6db8ed9b46425cde3080/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a0e7d2087b270aa8a6258a200556ff1af49b53ce/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ac2f32d342545ae982bd70b6f74a625f3f46eb95/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ce1827afafb9a54f41783de03e949adfe286fad8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...5aa87327dfb08f36db21888e5cf6dc432eff6ebd` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Run Watch** | (all) | 422 |
| Atomaton Run Watch | `run list` | 125 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 75 |
| Atomaton Run Watch | `api graphql` | 60 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Run Watch | `api rate_limit` | 42 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Run Watch | `label create` | 12 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Run Watch | `pr view` | 9 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 315 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 68 |
| Atomaton Manual Comment | `run list` | 66 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Manual Comment | `api graphql` | 39 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 24 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 21 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| **Atomaton Patrol** | (all) | 261 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 171 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Sub-Issue Closed** | (all) | 175 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 76 |
| Atomaton Sub-Issue Closed | `api graphql` | 34 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 29 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 9 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Sub-Issue Closed | `pr list` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2185` | 2 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2177` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| **Atomaton PR Closed** | (all) | 75 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 19 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 5 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/5aa87327dfb08f36db21888e5cf6dc432eff6ebd/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 26 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 9 |
| Atomaton Deploy | `run view` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/de31934fa62828ca03ad8d508eaf83167e097e19...f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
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
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 11694 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 127 | 8775 | Atomaton Validate PR: 1531, Atomaton Run Watch: 389, Atomaton Manual Comment: 305, Atomaton Sub-Issue Closed: 151, Atomaton PR Closed: 43, Atomaton Deploy: 23, Atomaton Check: 3798, Atomaton Deploy Entry: 2, Atomaton Patrol: 259, Atomaton Runner: 2253, Atomaton New Release: 3, Atomaton Update: 18 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51321379346#1** |  |  | 5 |  |
| 51321379346 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51321379346 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51321379346 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51321461606#1** |  |  | 0 |  |
| **51320975725#1** |  |  | 113 | 177 |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51320975725 | Atomaton Runner / run | `run list` | 16 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51320975725 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51320975725 | Atomaton Runner / run | `pr view` | 11 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 4 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51320975725 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/compare/main...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51320975725 | Atomaton Runner / run | `label create` | 2 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51320975725 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51320975725 | Atomaton Runner / run | `pr list` | 1 |  |
| 51320975725 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51321379313#1** |  |  | 21 |  |
| 51321379313 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2177` | 1 |  |
| 51321379313 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51321379313 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| 51321379313 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51321379313 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51321379313 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51321379313 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51321379313 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51321379313 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51321379313 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51321379313 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| **51321226756#1** |  |  | 121 | 146 |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51321226756 | Atomaton Runner / run | `run list` | 16 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51321226756 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51321226756 | Atomaton Runner / run | `pr view` | 11 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 4 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51321226756 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/compare/main...b07a8833d184638b18ecf815e60c819c66460e31` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51321226756 | Atomaton Runner / run | `label create` | 2 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51321226756 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51321226756 | Atomaton Runner / run | `pr list` | 1 |  |
| 51321226756 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51322342349#1** |  |  | 67 |  |
| 51322342349 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51322342349 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51322342349 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51322342349 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51322342349 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 52 |  |
| 51322342349 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51322034723#1** |  |  | 0 |  |
| **51322088771#1** |  |  | 12 |  |
| 51322088771 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51322088771 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51322088771 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51322088771 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51322088771 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51322088771 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51322340701#1** |  |  | 5 |  |
| 51322340701 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51322340701 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51322340701 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51322322094#1** |  |  | 96 | 113 |
| 51322322094 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 86 |  |
| 51322322094 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |
| 51322322094 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51322322094 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51322322094 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51322359825#1** |  |  | 17 | 10 |
| 51322359825 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51322359825 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51322359825 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51322359825 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51322359825 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51322359825 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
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
| **51323490859#1** |  |  | 7 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323490859 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51323490859 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51323678151#1** |  |  | 17 | 0 |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51323678151 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51323678151 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |  |
| 51323678151 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51323678151 | Atomaton Run Watch / watch | `pr view` | 1 |  |
