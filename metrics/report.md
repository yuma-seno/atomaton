# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,753 | 0.8% | 36 | 4,724 | 6 | 7.2 |
| Last 30 days | 4,217 | 3.1% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,042 | 3.9% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,042 | 3.9% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,844 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

761 sessions.

**Ran to an end without a report:** 169 of 758 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**538,826,509 tokens** over 992 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 970 of 992 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 295,622 | 1,211,457 | 3,909,043 | 9,592,390 | 538,826,509 |
| messages per session | 44 | 124 | 245 | 345 | 44,907 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 256 | 33.6% |
| `reviewer` | 245 | 32.2% |
| `atomaton` | 195 | 25.6% |
| `architect` | 65 | 8.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,405 | 287 | 117 | 4.5% |
| `read` | 3,006 | 101 | 4 | 3.4% |
| `grep` | 2,004 | 186 | 7 | 9.3% |
| `edit` | 736 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 540 | 28 | 1 | 5.2% |
| `commit_and_push` | 470 | 50 | 1 | 10.6% |
| `create_pr` | 451 | 137 | 2 | 30.4% |
| `load_skill` | 345 | 12 | 2 | 3.5% |
| `get_issue_comments` | 297 | 12 | 1 | 4% |
| `get_issue` | 250 | 3 | 0 | 1.2% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 214 | 10 | 2 | 4.7% |
| `delegate` | 211 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 207 | 66 | 9 | 31.9% |
| `get_job_log` | 203 | 11 | 1 | 5.4% |
| `list_workflow_runs` | 197 | 9 | 0 | 4.6% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `get_workflow_run` | 179 | 7 | 3 | 3.9% |
| `search_issues` | 174 | 1 | 0 | 0.6% |
| `get_pr_diff` | 166 | 4 | 0 | 2.4% |
| `fetch` | 163 | 6 | 0 | 3.7% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `write` | 152 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 145 | 7 | 0 | 4.8% |
| `get_check_runs` | 126 | 9 | 0 | 7.1% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 99 | 3 | 0 | 3% |
| `update_pr` | 88 | 4 | 0 | 4.5% |
| `list` | 64 | 3 | 0 | 4.7% |
| `delegate_large` | 63 | 0 | 0 | 0% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
| `sync_branch` | 23 | 8 | 0 | 34.8% |
| `get_pr_reviews` | 22 | 2 | 0 | 9.1% |
| `search_remote_code` | 14 | 5 | 0 | 35.7% |
| `list_issues` | 9 | 0 | 0 | 0% |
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
| `other` | 4,421 | 69% |
| `edit` | 990 | 15.5% |
| `open` | 482 | 7.5% |
| `search` | 361 | 5.6% |
| `verify` | 151 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 192 | 55.7% |
| `conventions` | 134 | 38.8% |
| `invariant-shape` | 13 | 3.8% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,853 sessions.

**Ran to an end without a report:** 490 of 1,811 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,757,539,583 tokens** over 2,065 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,042 of 2,065 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,131,587 | 9,765,436 | 35,882,108 | 2,757,539,583 |
| messages per session | 78 | 222 | 340 | 598 | 188,068 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 646 | 34.9% |
| `engineer` | 625 | 33.7% |
| `atomaton` | 496 | 26.8% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,638 | 905 | 532 | 2.6% |
| `read` | 20,501 | 241 | 19 | 1.2% |
| `grep` | 10,604 | 286 | 26 | 2.7% |
| `edit` | 5,816 | 140 | 1 | 2.4% |
| `load_skill` | 1,590 | 13 | 3 | 0.8% |
| `fetch` | 1,449 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,363 | 38 | 1 | 2.8% |
| `get_issue_comments` | 1,299 | 13 | 3 | 1% |
| `commit_and_push` | 1,216 | 104 | 2 | 8.6% |
| `get_pr` | 1,199 | 15 | 4 | 1.3% |
| `get_check_runs` | 1,135 | 46 | 0 | 4.1% |
| `get_issue` | 1,085 | 4 | 2 | 0.4% |
| `create_pr` | 968 | 192 | 3 | 19.8% |
| `write` | 785 | 13 | 0 | 1.7% |
| `get_branch` | 692 | 11 | 0 | 1.6% |
| `get_pr_diff` | 668 | 5 | 0 | 0.7% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 609 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 517 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 472 | 2 | 0 | 0.4% |
| `search_issues` | 440 | 1 | 0 | 0.2% |
| `search_code` | 407 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 307 | 24 | 0 | 7.8% |
| `merge_base_into_branch` | 291 | 74 | 9 | 25.4% |
| `delegate` | 271 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 203 | 11 | 1 | 5.4% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 197 | 9 | 0 | 4.6% |
| `get_workflow_run` | 179 | 7 | 3 | 3.9% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 103 | 2 | 0 | 1.9% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 82 | 0 | 0 | 0% |
| `sync_branch` | 62 | 23 | 0 | 37.1% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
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
| `other` | 25,142 | 72.6% |
| `edit` | 3,908 | 11.3% |
| `search` | 2,848 | 8.2% |
| `open` | 1,591 | 4.6% |
| `verify` | 1,149 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 50.8% |
| `japanese` | 716 | 45% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,172 sessions.

**Ran to an end without a report:** 550 of 2,117 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,891,633,625 tokens** over 2,472 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,447 of 2,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,567,922 | 11,979,849 | 73,718,100 | 3,891,633,625 |
| messages per session | 85 | 237 | 401 | 731 | 241,234 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 779 | 35.9% |
| `engineer` | 730 | 33.6% |
| `atomaton` | 576 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,111 | 1,076 | 654 | 2.5% |
| `read` | 26,958 | 275 | 19 | 1% |
| `grep` | 15,568 | 398 | 46 | 2.6% |
| `edit` | 8,030 | 178 | 1 | 2.2% |
| `fetch` | 2,503 | 200 | 1 | 8% |
| `load_skill` | 1,689 | 22 | 3 | 1.3% |
| `get_issue_comments` | 1,660 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,583 | 38 | 1 | 2.4% |
| `get_pr` | 1,561 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,489 | 59 | 0 | 4% |
| `get_issue` | 1,450 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,422 | 114 | 2 | 8% |
| `create_pr` | 1,147 | 249 | 3 | 21.7% |
| `list` | 1,014 | 12 | 0 | 1.2% |
| `write` | 988 | 15 | 0 | 1.5% |
| `glob` | 937 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 810 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 572 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 562 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 307 | 24 | 0 | 7.8% |
| `delegate` | 300 | 3 | 0 | 1% |
| `merge_base_into_branch` | 296 | 74 | 9 | 25% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 203 | 11 | 1 | 5.4% |
| `list_workflow_runs` | 197 | 9 | 0 | 4.6% |
| `get_workflow_run` | 179 | 7 | 3 | 3.9% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 137 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 89 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 57 | 2 | 0 | 3.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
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
| `other` | 31,894 | 74% |
| `edit` | 4,574 | 10.6% |
| `search` | 3,384 | 7.8% |
| `open` | 1,863 | 4.3% |
| `verify` | 1,396 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 42.5% |
| `japanese` | 716 | 37.7% |
| `project/conventions` | 241 | 12.7% |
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

2,295 sessions.

**Ran to an end without a report:** 550 of 2,117 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,891,633,625 tokens** over 2,472 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,447 of 2,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,567,922 | 11,979,849 | 73,718,100 | 3,891,633,625 |
| messages per session | 79 | 234 | 400 | 731 | 241,746 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 819 | 35.7% |
| `reviewer` | 788 | 34.3% |
| `atomaton` | 600 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,111 | 1,076 | 654 | 2.5% |
| `read` | 26,958 | 275 | 19 | 1% |
| `grep` | 15,568 | 398 | 46 | 2.6% |
| `edit` | 8,030 | 178 | 1 | 2.2% |
| `fetch` | 2,503 | 200 | 1 | 8% |
| `load_skill` | 1,689 | 22 | 3 | 1.3% |
| `get_issue_comments` | 1,660 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,583 | 38 | 1 | 2.4% |
| `get_pr` | 1,561 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,489 | 59 | 0 | 4% |
| `get_issue` | 1,450 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,422 | 114 | 2 | 8% |
| `create_pr` | 1,147 | 249 | 3 | 21.7% |
| `list` | 1,014 | 12 | 0 | 1.2% |
| `write` | 988 | 15 | 0 | 1.5% |
| `glob` | 937 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 810 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 572 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 562 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 307 | 24 | 0 | 7.8% |
| `delegate` | 300 | 3 | 0 | 1% |
| `merge_base_into_branch` | 296 | 74 | 9 | 25% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 203 | 11 | 1 | 5.4% |
| `list_workflow_runs` | 197 | 9 | 0 | 4.6% |
| `get_workflow_run` | 179 | 7 | 3 | 3.9% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 137 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 89 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 57 | 2 | 0 | 3.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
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
| `other` | 31,894 | 74% |
| `edit` | 4,574 | 10.6% |
| `search` | 3,384 | 7.8% |
| `open` | 1,863 | 4.3% |
| `verify` | 1,396 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 42.5% |
| `japanese` | 716 | 37.7% |
| `project/conventions` | 241 | 12.7% |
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
| 2026-12-23 | `github` | 11 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Check** | (all) | 3049 |
| Atomaton Check | `run list` | 1098 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 801 |
| Atomaton Check | `api graphql` | 243 |
| Atomaton Check | `issue list` | 189 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 162 |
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
| Atomaton Check | `api repos/:repo/releases/latest` | 7 |
| **Atomaton Runner** | (all) | 2516 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 475 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 458 |
| Atomaton Runner | `api graphql` | 426 |
| Atomaton Runner | `run list` | 239 |
| Atomaton Runner | `pr view` | 182 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 84 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 72 |
| Atomaton Runner | `api rate_limit` | 62 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 44 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 41 |
| Atomaton Runner | `label create` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 30 |
| Atomaton Runner | `pr list` | 28 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 26 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 15 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...07fd4947dda44ebdd00ea98a018b5106f37a338a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...255b95a0f1291fb0277bbda9e14ce38379b75996` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...62a27777119de4184fd4e18bd2eeb380905f6045` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e18093f84569a96ac473b3a89d97d4a07c73aca5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f3631e89f80b4173322ce466744887ff293c62ab` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 2 |
| Atomaton Runner | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| **Atomaton Validate PR** | (all) | 1269 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 910 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 87 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 64 |
| Atomaton Validate PR | `pr view` | 53 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api graphql` | 27 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `workflow run` | 19 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...bb5646f72a65f5419bb522bb36dbf0f1e77a7e14` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e089d43198e6f860c64aed39190a78f7554fe08d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...d5adc09b6a319701a8c4feb144de6c7b3936ff61` | 1 |
| **Atomaton Manual Comment** | (all) | 549 |
| Atomaton Manual Comment | `run list` | 98 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 94 |
| Atomaton Manual Comment | `api graphql` | 92 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 87 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 71 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 26 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Manual Comment | `api rate_limit` | 10 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2078` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| **Atomaton Run Watch** | (all) | 523 |
| Atomaton Run Watch | `run list` | 124 |
| Atomaton Run Watch | `api graphql` | 110 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 97 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Run Watch | `api rate_limit` | 60 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Run Watch | `label create` | 9 |
| Atomaton Run Watch | `pr view` | 7 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 302 |
| Atomaton Sub-Issue Closed | `api graphql` | 70 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 68 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 66 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 16 |
| Atomaton Sub-Issue Closed | `issue comment` | 11 |
| Atomaton Sub-Issue Closed | `pr list` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2066` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2136` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2137` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2138` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2170` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2174` | 1 |
| **Atomaton Patrol** | (all) | 221 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 136 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |

Total: 8432 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 04:00 | 8 | 583 | Atomaton Deploy: 3, Atomaton Validate PR: 348, Atomaton Sub-Issue Closed: 13, Atomaton Runner: 196, Atomaton New Release: 2, Atomaton Run Watch: 16, Atomaton Manual Comment: 5 |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 33 | 2582 | Atomaton Validate PR: 704, Atomaton Check: 1016, Atomaton Runner: 544, Atomaton Patrol: 149, Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 57, Atomaton Run Watch: 92 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51292863403#1** |  |  | 113 | 176 |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51292863403 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51292863403 | Atomaton Runner / run | `run list` | 12 |  |
| 51292863403 | Atomaton Runner / run | `pr view` | 11 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 5 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51292863403 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/compare/main...e18093f84569a96ac473b3a89d97d4a07c73aca5` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51292863403 | Atomaton Runner / run | `label create` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51292863403 | Atomaton Runner / run | `pr list` | 1 |  |
| 51292863403 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51293823517#1** |  |  | 0 |  |
| **51287931936#1** |  |  | 67 | 1051 |
| 51287931936 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51287931936 | Atomaton Runner / run | `run list` | 8 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51287931936 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51287931936 | Atomaton Runner / run | `label create` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 1 |  |
| 51287931936 | Atomaton Runner / run | `pr list` | 1 |  |
| **51294059107#1** |  |  | 2 |  |
| 51294059107 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 1 |  |
| 51294059107 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51294203081#1** |  |  | 0 |  |
| **51294367700#1** |  |  | 0 |  |
| **51293360243#1** |  |  | 115 | 171 |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51293360243 | Atomaton Runner / run | `api graphql` | 15 |  |
| 51293360243 | Atomaton Runner / run | `run list` | 12 |  |
| 51293360243 | Atomaton Runner / run | `pr view` | 11 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 5 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51293360243 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51293360243 | Atomaton Runner / run | `label create` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51293360243 | Atomaton Runner / run | `pr list` | 1 |  |
| 51293360243 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51292861352#1** |  |  | 111 | 250 |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51292861352 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51292861352 | Atomaton Runner / run | `run list` | 12 |  |
| 51292861352 | Atomaton Runner / run | `pr view` | 11 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 5 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51292861352 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/compare/main...20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51292861352 | Atomaton Runner / run | `label create` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51292861352 | Atomaton Runner / run | `pr list` | 1 |  |
| 51292861352 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51294433400#1** |  |  | 149 | -1605 |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 74 |  |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51294433400 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51294433400 | Atomaton Patrol / dashboard | `api graphql` | 67 |  |
| 51294433400 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51295265471#1** |  |  | 5 |  |
| 51295265471 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51295265471 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51295265471 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51295270511#1** |  |  | 18 |  |
| 51295270511 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51295270511 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51295265364#1** |  |  | 20 |  |
| 51295265364 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2174` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51295265364 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51295265364 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51295265364 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51295265364 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51295265364 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51294863036#1** |  |  | 0 |  |
| **51295278413#1** |  |  | 16 |  |
| 51295278413 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51295278413 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51295377106#1** |  |  | 17 | 2 |
| 51295377106 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51295377106 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51295377106 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51295377106 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51295377106 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51295377106 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| **51295488857#1** |  |  | 25 | 7 |
| 51295488857 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51295488857 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51295488857 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51295488857 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51295488857 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51295488857 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51295841780#1** |  |  | 18 |  |
| 51295841780 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51295841780 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51295720910#1** |  |  | 25 | 6 |
| 51295720910 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51295720910 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51295720910 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51295720910 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |  |
| 51295720910 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51295720910 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51295995015#1** |  |  | 25 | 5 |
| 51295995015 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51295995015 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51295995015 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51295995015 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51295995015 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51295995015 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51294727908#1** |  |  | 63 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 47 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51294727908 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51294727908 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/commits/e089d43198e6f860c64aed39190a78f7554fe08d/check-runs` | 1 |  |
| 51294727908 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51294727908 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
