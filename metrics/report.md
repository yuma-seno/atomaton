# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,630 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,066 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,871 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,871 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,674 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

710 sessions.

**Ran to an end without a report:** 158 of 707 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**472,474,220 tokens** over 922 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 901 of 922 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 273,391 | 1,133,537 | 3,600,761 | 9,592,390 | 472,474,220 |
| messages per session | 43 | 117 | 237 | 345 | 39,286 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 237 | 33.4% |
| `engineer` | 234 | 33% |
| `atomaton` | 176 | 24.8% |
| `architect` | 62 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,682 | 253 | 103 | 4.5% |
| `read` | 2,559 | 91 | 5 | 3.6% |
| `grep` | 1,719 | 159 | 7 | 9.2% |
| `edit` | 722 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 460 | 10 | 1 | 2.2% |
| `create_pr` | 428 | 130 | 3 | 30.4% |
| `commit_and_push` | 408 | 28 | 2 | 6.9% |
| `load_skill` | 255 | 6 | 3 | 2.4% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_issue` | 191 | 2 | 0 | 1% |
| `get_issue_comments` | 191 | 7 | 2 | 3.7% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `get_pr` | 186 | 7 | 2 | 3.8% |
| `write` | 158 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 155 | 43 | 9 | 27.7% |
| `search_code` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 136 | 4 | 0 | 2.9% |
| `fetch` | 135 | 4 | 0 | 3% |
| `delegate` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `search_issues` | 126 | 1 | 0 | 0.8% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `get_branch` | 119 | 3 | 0 | 2.5% |
| `list_workflow_runs` | 115 | 1 | 0 | 0.9% |
| `get_check_runs` | 105 | 3 | 0 | 2.9% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `glob` | 83 | 3 | 0 | 3.6% |
| `update_pr` | 70 | 3 | 0 | 4.3% |
| `delegate_large` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `create_root_issue` | 29 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 20 | 1 | 0 | 5% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 12 | 1 | 0 | 8.3% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,958 | 69.7% |
| `edit` | 889 | 15.6% |
| `open` | 376 | 6.6% |
| `search` | 321 | 5.6% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 125 | 49% |
| `conventions` | 113 | 44.3% |
| `invariant-shape` | 9 | 3.5% |
| `reference-repos` | 3 | 1.2% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,790 sessions.

**Ran to an end without a report:** 480 of 1,748 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,684,443,343 tokens** over 1,979 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,957 of 1,979 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,181,471 | 10,378,153 | 35,882,108 | 2,684,443,343 |
| messages per session | 77 | 223 | 342 | 598 | 181,645 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 634 | 35.4% |
| `engineer` | 601 | 33.6% |
| `atomaton` | 474 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,721 | 861 | 512 | 2.6% |
| `read` | 20,077 | 228 | 19 | 1.1% |
| `grep` | 10,336 | 258 | 26 | 2.5% |
| `edit` | 5,797 | 141 | 1 | 2.4% |
| `load_skill` | 1,497 | 6 | 3 | 0.4% |
| `fetch` | 1,414 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,280 | 20 | 1 | 1.6% |
| `get_issue_comments` | 1,183 | 8 | 3 | 0.7% |
| `get_pr` | 1,167 | 12 | 4 | 1% |
| `commit_and_push` | 1,150 | 81 | 2 | 7% |
| `get_check_runs` | 1,111 | 40 | 0 | 3.6% |
| `get_issue` | 1,022 | 3 | 2 | 0.3% |
| `create_pr` | 940 | 185 | 3 | 19.7% |
| `write` | 766 | 13 | 0 | 1.7% |
| `get_branch` | 665 | 7 | 0 | 1.1% |
| `get_pr_diff` | 634 | 5 | 0 | 0.8% |
| `list` | 613 | 6 | 0 | 1% |
| `glob` | 591 | 3 | 1 | 0.5% |
| `request_close_issue` | 590 | 6 | 0 | 1% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 467 | 1 | 0 | 0.2% |
| `search_code` | 398 | 0 | 2 | 0% |
| `search_issues` | 390 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `merge_base_into_branch` | 237 | 48 | 9 | 20.3% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `delegate` | 188 | 3 | 0 | 1.6% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `list_workflow_runs` | 115 | 1 | 0 | 0.9% |
| `delegate_readonly` | 97 | 0 | 0 | 0% |
| `delegate_large` | 89 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 76 | 0 | 0 | 0% |
| `create_root_issue` | 75 | 1 | 0 | 1.3% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 36 | 2 | 0 | 5.6% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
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
| `other` | 24,528 | 72.7% |
| `edit` | 3,793 | 11.2% |
| `search` | 2,786 | 8.3% |
| `open` | 1,477 | 4.4% |
| `verify` | 1,137 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 779 | 52% |
| `japanese` | 647 | 43.2% |
| `invariant-shape` | 24 | 1.6% |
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

2,101 sessions.

**Ran to an end without a report:** 536 of 2,046 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,813,286,220 tokens** over 2,378 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,354 of 2,378 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,663,305 | 12,553,063 | 73,718,100 | 3,813,286,220 |
| messages per session | 85 | 238 | 401 | 731 | 234,214 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 763 | 36.3% |
| `engineer` | 702 | 33.4% |
| `atomaton` | 554 | 26.4% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,131 | 1,032 | 634 | 2.4% |
| `read` | 26,437 | 262 | 19 | 1% |
| `grep` | 15,245 | 370 | 46 | 2.4% |
| `edit` | 7,992 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,588 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,541 | 8 | 13 | 0.5% |
| `get_pr` | 1,523 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,493 | 20 | 1 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,387 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,350 | 91 | 2 | 6.7% |
| `create_pr` | 1,114 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 915 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 774 | 8 | 0 | 1% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 552 | 1 | 0 | 0.2% |
| `search_issues` | 522 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 241 | 48 | 9 | 19.9% |
| `delegate` | 217 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `delegate_readonly` | 126 | 0 | 0 | 0% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 115 | 1 | 0 | 0.9% |
| `create_root_issue` | 109 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 83 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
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
| `other` | 31,236 | 74.1% |
| `edit` | 4,449 | 10.6% |
| `search` | 3,319 | 7.9% |
| `open` | 1,745 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 779 | 43.3% |
| `japanese` | 647 | 36% |
| `project/conventions` | 241 | 13.4% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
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

2,223 sessions.

**Ran to an end without a report:** 536 of 2,046 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,813,286,220 tokens** over 2,378 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,354 of 2,378 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,663,305 | 12,553,063 | 73,718,100 | 3,813,286,220 |
| messages per session | 79 | 234 | 400 | 731 | 234,723 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 790 | 35.5% |
| `reviewer` | 772 | 34.7% |
| `atomaton` | 578 | 26% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,131 | 1,032 | 634 | 2.4% |
| `read` | 26,437 | 262 | 19 | 1% |
| `grep` | 15,245 | 370 | 46 | 2.4% |
| `edit` | 7,992 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,588 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,541 | 8 | 13 | 0.5% |
| `get_pr` | 1,523 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,493 | 20 | 1 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,387 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,350 | 91 | 2 | 6.7% |
| `create_pr` | 1,114 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 915 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 774 | 8 | 0 | 1% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 552 | 1 | 0 | 0.2% |
| `search_issues` | 522 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 241 | 48 | 9 | 19.9% |
| `delegate` | 217 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `delegate_readonly` | 126 | 0 | 0 | 0% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 115 | 1 | 0 | 0.9% |
| `create_root_issue` | 109 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 83 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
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
| `other` | 31,236 | 74.1% |
| `edit` | 4,449 | 10.6% |
| `search` | 3,319 | 7.9% |
| `open` | 1,745 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 779 | 43.3% |
| `japanese` | 647 | 36% |
| `project/conventions` | 241 | 13.4% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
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
| 2026-12-22 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 3 | 2 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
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
| **Atomaton Runner** | (all) | 4483 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 3141 |
| Atomaton Runner | `api graphql` | 691 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 123 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 115 |
| Atomaton Runner | `run list` | 86 |
| Atomaton Runner | `pr view` | 54 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 37 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 14 |
| Atomaton Runner | `label create` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 7 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42e40f4ed350ea6d77342fcce266ebfc682d3bdf` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5fcb51d5b4fe682cc88d8945bed746377af36721` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Check** | (all) | 1694 |
| Atomaton Check | `run list` | 610 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 444 |
| Atomaton Check | `api graphql` | 135 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 90 |
| Atomaton Check | `api repos/:repo/issues/:n` | 90 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 40 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `workflow run` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 5 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Check | `api repos/:repo/releases/latest` | 5 |
| Atomaton Check | `issue close` | 5 |
| Atomaton Check | `issue comment` | 5 |
| **Atomaton Entry** | (all) | 697 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 524 |
| Atomaton Entry | `api graphql` | 101 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 329 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 233 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 16 |
| Atomaton Validate PR | `pr view` | 11 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `api graphql` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 100 |
| Atomaton Run Watch | `run list` | 33 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Run Watch | `api graphql` | 12 |
| Atomaton Run Watch | `api rate_limit` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Manual Comment** | (all) | 99 |
| Atomaton Manual Comment | `run list` | 37 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Manual Comment | `api graphql` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 2 |
| Atomaton Patrol | `api rate_limit` | 2 |
| **Atomaton Sub-Issue Closed** | (all) | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |

Total: 7405 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 19:00 | 22 | 6283 | Atomaton Deploy: 3, Atomaton Check: 1697, Atomaton Runner: 3579, Atomaton Validate PR: 265, Atomaton Manual Comment: 717, Atomaton Run Watch: 22 |
| 2026-12-22 20:00 | 34 | 6448 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3575, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11 |
| 2026-12-22 21:00 | 13 | 1472 | Atomaton Validate PR: 17, Atomaton Manual Comment: 40, Atomaton Runner: 1414, Atomaton Check: 0, Atomaton Sub-Issue Closed: 1 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51150683179#1** |  |  | 339 |  |
| 51150683179 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51150683179 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51150683179 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51150683179 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51150683179 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51150683179 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51155019486#1** |  |  | 123 | 0 |
| 51155019486 | Atomaton Runner / run | `api graphql` | 67 |  |
| 51155019486 | Atomaton Runner / run | `run list` | 20 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 9 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51155019486 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51155019486 | Atomaton Runner / run | `label create` | 2 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2083` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51155019486 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 1 |  |
| 51155019486 | Atomaton Runner / run | `pr list` | 1 |  |
| **51150430992#1** |  |  | 103 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 85 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51150430992 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51150430992 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51150430992 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |  |
| 51150430992 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51150430992 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51150827854#1** |  |  | 339 |  |
| 51150827854 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51150827854 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51150827854 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51150827854 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51150827854 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51150827854 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51151324673#1** |  |  | 339 |  |
| 51151324673 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51151324673 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51151324673 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51151324673 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51151324673 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51151324673 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51151324673 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51156503128#1** |  |  | 9 | 0 |
| 51156503128 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51156503128 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51156503128 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51156503128 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51156503128 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |
| **51150864852#1** |  |  | 733 | 2626 |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 556 |  |
| 51150864852 | Atomaton Runner / run | `api graphql` | 85 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51150864852 | Atomaton Runner / run | `run list` | 12 |  |
| 51150864852 | Atomaton Runner / run | `pr view` | 11 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 7 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 5 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51150864852 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/compare/main...569e5a1c6f2a6e11ed96a0383a44418b28c58ea1` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51150864852 | Atomaton Runner / run | `label create` | 2 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51150864852 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51154158007#1** |  |  | 31 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51154158007 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51154158007 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51154158007 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 2 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51154158007 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51154158007 | Atomaton Validate PR / validate | `label create` | 1 |  |
| **51155027997#1** |  |  | 1 |  |
| 51155027997 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| **51152357809#1** |  |  | 717 | 2565 |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 557 |  |
| 51152357809 | Atomaton Manual Comment / run | `api graphql` | 100 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 14 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51152357809 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 7 |  |
| 51152357809 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51152357809 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |  |
| 51152357809 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51152357809 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51151002222#1** |  |  | 733 | 3238 |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 558 |  |
| 51151002222 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51151002222 | Atomaton Runner / run | `run list` | 8 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 7 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51151002222 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2082` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51151002222 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51151002222 | Atomaton Runner / run | `label create` | 1 |  |
| 51151002222 | Atomaton Runner / run | `pr list` | 1 |  |
| **51150556953#1** |  |  | 339 |  |
| 51150556953 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51150556953 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51150556953 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51150556953 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51150556953 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51150556953 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51154328475#1** |  |  | 184 | 401 |
| 51154328475 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51154328475 | Atomaton Runner / run | `run list` | 12 |  |
| 51154328475 | Atomaton Runner / run | `pr view` | 10 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 4 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51154328475 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/compare/main...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51154328475 | Atomaton Runner / run | `label create` | 2 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51154328475 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51154328475 | Atomaton Runner / run | `pr list` | 1 |  |
| **51154489768#1** |  |  | 0 |  |
| **51150634439#1** |  |  | 778 | 2946 |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 556 |  |
| 51150634439 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51150634439 | Atomaton Runner / run | `run list` | 12 |  |
| 51150634439 | Atomaton Runner / run | `pr view` | 11 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 7 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/commits/3191b49e6616b579407f9a427840dac9d8d9f5d1/check-runs` | 5 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51150634439 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/compare/main...3191b49e6616b579407f9a427840dac9d8d9f5d1` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51150634439 | Atomaton Runner / run | `label create` | 2 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51150634439 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51150634439 | Atomaton Runner / run | `pr list` | 1 |  |
| 51150634439 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51153863275#1** |  |  | 195 | 695 |
| 51153863275 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51153863275 | Atomaton Runner / run | `run list` | 12 |  |
| 51153863275 | Atomaton Runner / run | `pr view` | 10 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/commits/3191b49e6616b579407f9a427840dac9d8d9f5d1/check-runs` | 4 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51153863275 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/compare/main...3191b49e6616b579407f9a427840dac9d8d9f5d1` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51153863275 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51153863275 | Atomaton Runner / run | `label create` | 1 |  |
| 51153863275 | Atomaton Runner / run | `pr list` | 1 |  |
| **51150509296#1** |  |  | 339 |  |
| 51150509296 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51150509296 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51150509296 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51150509296 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51150509296 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51150509296 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51150509296 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51155568057#1** |  |  | 22 | 0 |
| 51155568057 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51155568057 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51155568057 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51155568057 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51155568057 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51155568057 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51155568057 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51149385579#1** |  |  | 763 | 1479 |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 554 |  |
| 51149385579 | Atomaton Runner / run | `api graphql` | 103 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51149385579 | Atomaton Runner / run | `pr view` | 12 |  |
| 51149385579 | Atomaton Runner / run | `run list` | 12 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 7 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/commits/6de34de01179a0e22c1e861440712eee85971999/check-runs` | 6 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 6 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51149385579 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2076...6de34de01179a0e22c1e861440712eee85971999` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51149385579 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51149385579 | Atomaton Runner / run | `label create` | 1 |  |
| 51149385579 | Atomaton Runner / run | `pr list` | 1 |  |
| **51150244483#1** |  |  | 100 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 80 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51150244483 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51150244483 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51150244483 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |  |
| 51150244483 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51150244483 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51150244483 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
