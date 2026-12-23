# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,688 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,119 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,929 | 4% | 119 | 10,246 | 10 | 11.1 |
| All time | 4,929 | 4% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,731 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

738 sessions.

**Ran to an end without a report:** 164 of 735 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**502,788,961 tokens** over 955 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 933 of 955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 284,349 | 1,164,241 | 3,909,043 | 9,592,390 | 502,788,961 |
| messages per session | 43 | 119 | 242 | 345 | 41,855 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 245 | 33.2% |
| `reviewer` | 244 | 33.1% |
| `atomaton` | 183 | 24.8% |
| `architect` | 65 | 8.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,984 | 260 | 115 | 4.3% |
| `read` | 2,816 | 96 | 6 | 3.4% |
| `grep` | 1,880 | 169 | 7 | 9% |
| `edit` | 731 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 482 | 12 | 1 | 2.5% |
| `create_pr` | 446 | 138 | 3 | 30.9% |
| `commit_and_push` | 434 | 38 | 2 | 8.8% |
| `load_skill` | 298 | 8 | 3 | 2.7% |
| `request_close_issue` | 231 | 2 | 0 | 0.9% |
| `get_issue_comments` | 228 | 8 | 2 | 3.5% |
| `get_issue` | 219 | 2 | 0 | 0.9% |
| `get_pr` | 199 | 7 | 2 | 3.5% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `write` | 170 | 3 | 0 | 1.8% |
| `merge_base_into_branch` | 168 | 51 | 9 | 30.4% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `delegate` | 155 | 1 | 0 | 0.6% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `search_issues` | 148 | 1 | 0 | 0.7% |
| `search_code` | 147 | 0 | 0 | 0% |
| `get_pr_diff` | 146 | 4 | 0 | 2.7% |
| `fetch` | 143 | 4 | 0 | 2.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 134 | 2 | 0 | 1.5% |
| `get_branch` | 130 | 4 | 0 | 3.1% |
| `get_check_runs` | 112 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `glob` | 92 | 3 | 0 | 3.3% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `delegate_readonly_large` | 62 | 0 | 0 | 0% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 38 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 25 | 8 | 0 | 32% |
| `get_pr_reviews` | 15 | 1 | 0 | 6.7% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,181 | 69.9% |
| `edit` | 930 | 15.5% |
| `open` | 402 | 6.7% |
| `search` | 331 | 5.5% |
| `verify` | 140 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 155 | 52% |
| `conventions` | 124 | 41.6% |
| `invariant-shape` | 11 | 3.7% |
| `reference-repos` | 3 | 1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,817 sessions.

**Ran to an end without a report:** 486 of 1,775 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,711,121,319 tokens** over 2,009 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 1,986 of 2,009 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,171,499 | 9,765,436 | 35,882,108 | 2,711,121,319 |
| messages per session | 77 | 223 | 340 | 598 | 184,111 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 640 | 35.2% |
| `engineer` | 612 | 33.7% |
| `atomaton` | 481 | 26.5% |
| `architect` | 76 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,023 | 868 | 524 | 2.6% |
| `read` | 20,311 | 233 | 20 | 1.1% |
| `grep` | 10,471 | 268 | 26 | 2.6% |
| `edit` | 5,806 | 141 | 1 | 2.4% |
| `load_skill` | 1,539 | 8 | 3 | 0.5% |
| `fetch` | 1,422 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,301 | 22 | 1 | 1.7% |
| `get_issue_comments` | 1,218 | 9 | 3 | 0.7% |
| `get_pr` | 1,178 | 12 | 4 | 1% |
| `commit_and_push` | 1,176 | 91 | 2 | 7.7% |
| `get_check_runs` | 1,116 | 40 | 0 | 3.6% |
| `get_issue` | 1,050 | 3 | 2 | 0.3% |
| `create_pr` | 958 | 193 | 3 | 20.1% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 674 | 8 | 0 | 1.2% |
| `get_pr_diff` | 643 | 5 | 0 | 0.8% |
| `list` | 616 | 6 | 0 | 1% |
| `glob` | 599 | 3 | 1 | 0.5% |
| `request_close_issue` | 592 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 468 | 1 | 0 | 0.2% |
| `search_issues` | 412 | 1 | 0 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `create_sub_issue` | 309 | 12 | 2 | 3.9% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 250 | 56 | 9 | 22.4% |
| `delegate` | 210 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 195 | 16 | 1 | 8.2% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `list_prs` | 143 | 0 | 4 | 0% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 134 | 2 | 0 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 84 | 1 | 0 | 1.2% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `sync_branch` | 60 | 22 | 0 | 36.7% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,751 | 72.7% |
| `edit` | 3,834 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,503 | 4.4% |
| `verify` | 1,139 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 790 | 51.3% |
| `japanese` | 677 | 44% |
| `invariant-shape` | 26 | 1.7% |
| `web-search` | 16 | 1% |
| `project/conventions` | 9 | 0.6% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,129 sessions.

**Ran to an end without a report:** 542 of 2,074 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,843,600,961 tokens** over 2,411 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,386 of 2,411 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 660,317 | 3,627,295 | 11,979,849 | 73,718,100 | 3,843,600,961 |
| messages per session | 84 | 238 | 401 | 731 | 236,783 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 770 | 36.2% |
| `engineer` | 713 | 33.5% |
| `atomaton` | 561 | 26.4% |
| `architect` | 77 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,433 | 1,039 | 646 | 2.4% |
| `read` | 26,694 | 267 | 20 | 1% |
| `grep` | 15,406 | 380 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,631 | 17 | 3 | 1% |
| `get_issue_comments` | 1,578 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,536 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,515 | 22 | 1 | 1.5% |
| `get_check_runs` | 1,466 | 53 | 0 | 3.6% |
| `get_issue` | 1,415 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 101 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 886 | 8 | 0 | 0.9% |
| `get_pr_diff` | 784 | 8 | 0 | 1% |
| `request_close_issue` | 698 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 555 | 1 | 0 | 0.2% |
| `search_issues` | 544 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 56 | 9 | 22% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 210 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 134 | 2 | 0 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 118 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 86 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,459 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 790 | 42.9% |
| `japanese` | 677 | 36.8% |
| `project/conventions` | 241 | 13.1% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 26 | 1.4% |
| `web-search` | 16 | 0.9% |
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

2,252 sessions.

**Ran to an end without a report:** 542 of 2,074 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,843,600,961 tokens** over 2,411 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,386 of 2,411 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 660,317 | 3,627,295 | 11,979,849 | 73,718,100 | 3,843,600,961 |
| messages per session | 79 | 234 | 400 | 731 | 237,295 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 802 | 35.6% |
| `reviewer` | 779 | 34.6% |
| `atomaton` | 585 | 26% |
| `architect` | 77 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,433 | 1,039 | 646 | 2.4% |
| `read` | 26,694 | 267 | 20 | 1% |
| `grep` | 15,406 | 380 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,631 | 17 | 3 | 1% |
| `get_issue_comments` | 1,578 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,536 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,515 | 22 | 1 | 1.5% |
| `get_check_runs` | 1,466 | 53 | 0 | 3.6% |
| `get_issue` | 1,415 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 101 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 886 | 8 | 0 | 0.9% |
| `get_pr_diff` | 784 | 8 | 0 | 1% |
| `request_close_issue` | 698 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 555 | 1 | 0 | 0.2% |
| `search_issues` | 544 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 56 | 9 | 22% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 210 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 134 | 2 | 0 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 118 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 86 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,459 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 790 | 42.9% |
| `japanese` | 677 | 36.8% |
| `project/conventions` | 241 | 13.1% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 26 | 1.4% |
| `web-search` | 16 | 0.9% |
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
| 2026-12-23 | `github` | 7 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Check** | (all) | 2034 |
| Atomaton Check | `run list` | 732 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 534 |
| Atomaton Check | `api graphql` | 162 |
| Atomaton Check | `issue list` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 108 |
| Atomaton Check | `api repos/:repo/issues/:n` | 108 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 48 |
| Atomaton Check | `pr list` | 48 |
| Atomaton Check | `api repos/:repo/collaborators` | 42 |
| Atomaton Check | `issue create` | 42 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 6 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Check | `api repos/:repo/releases/latest` | 6 |
| Atomaton Check | `issue close` | 6 |
| Atomaton Check | `issue comment` | 6 |
| **Atomaton Runner** | (all) | 1854 |
| Atomaton Runner | `api graphql` | 994 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 173 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 164 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 113 |
| Atomaton Runner | `pr view` | 53 |
| Atomaton Runner | `run list` | 51 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 28 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 23 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 14 |
| Atomaton Runner | `label create` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 11 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 7 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1d7784ac237ea793fd7cf3da3fe3586bdd618ea5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e77dd16babd4ee2abf57f54b1d920a6697f30896` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/commits/4494aa500c81c3fc0b3322ec8a90ddd143eb913f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...058ff9d2284988ad2e39f343e9abcc0ecfc3d83a` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2127` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Validate PR** | (all) | 568 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 443 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 21 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api graphql` | 12 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Patrol** | (all) | 8 |
| Atomaton Patrol | `api rate_limit` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton Entry** | (all) | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| **Atomaton Manual Comment** | (all) | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton Sub-Issue Closed | `api graphql` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Run Watch** | (all) | 4 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 4486 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 22 | 2028 | Atomaton Patrol: 4, Atomaton Check: 678, Atomaton Validate PR: 568, Atomaton New Release: 2, Atomaton Runner: 770, Atomaton Entry: 6 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51214636694#1** |  |  | 106 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 81 |  |
| 51214636694 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51214636694 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51214636694 | Atomaton Validate PR / validate | `api graphql` | 2 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 2 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51214636694 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51214763000#1** |  |  | 28 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51214763000 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51214763000 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51214763000 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| **51214923781#1** |  |  | 339 |  |
| 51214923781 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51214923781 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51214923781 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51214923781 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51214923781 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51214923781 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51214923781 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51214406324#1** |  |  | 2 | 181 |
| 51214406324 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51214034816#1** |  |  | 202 | 208 |
| 51214034816 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51214034816 | Atomaton Runner / run | `run list` | 12 |  |
| 51214034816 | Atomaton Runner / run | `pr view` | 11 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 5 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51214034816 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51214034816 | Atomaton Runner / run | `label create` | 2 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51214034816 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51214034816 | Atomaton Runner / run | `pr list` | 1 |  |
| **51215588533#1** |  |  | 2 |  |
| 51215588533 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51215588533 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51214028766#1** |  |  | 213 | 217 |
| 51214028766 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 18 |  |
| 51214028766 | Atomaton Runner / run | `run list` | 12 |  |
| 51214028766 | Atomaton Runner / run | `pr view` | 11 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 5 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51214028766 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/compare/main...1d7784ac237ea793fd7cf3da3fe3586bdd618ea5` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51214028766 | Atomaton Runner / run | `label create` | 2 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51214028766 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51214028766 | Atomaton Runner / run | `pr list` | 1 |  |
| 51214028766 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51216642995#1** |  |  | 0 |  |
| **51216948224#1** |  |  | 339 |  |
| 51216948224 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51216948224 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51216948224 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51216948224 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51216948224 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51216948224 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51216948224 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51215672740#1** |  |  | 198 | 47 |
| 51215672740 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51215672740 | Atomaton Runner / run | `run list` | 15 |  |
| 51215672740 | Atomaton Runner / run | `pr view` | 11 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 4 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51215672740 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/compare/main...e77dd16babd4ee2abf57f54b1d920a6697f30896` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51215672740 | Atomaton Runner / run | `label create` | 2 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51215672740 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51215672740 | Atomaton Runner / run | `pr list` | 1 |  |
| 51215672740 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51217388694#1** |  |  | 87 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 58 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51217388694 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51217388694 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51217388694 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 2 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51217388694 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51217388694 | Atomaton Validate PR / validate | `label create` | 1 |  |
| **51218100891#1** |  |  | 0 |  |
| **51218461442#1** |  |  | 0 |  |
| **51218662574#1** |  |  | 3 |  |
| 51218662574 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51218662574 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51218665286#1** |  |  | 3 |  |
| 51218665286 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51218665286 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51214590376#1** |  |  | 157 | 211 |
| 51214590376 | Atomaton Runner / run | `api graphql` | 99 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51214590376 | Atomaton Runner / run | `run list` | 8 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51214590376 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51214590376 | Atomaton Runner / run | `label create` | 2 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51214590376 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51214590376 | Atomaton Runner / run | `pr list` | 1 |  |
| **51219375567#1** |  |  | 0 |  |
| **51219442172#1** |  |  | 0 |  |
| **51219762937#1** |  |  | 0 |  |
| **51219285067#1** |  |  | 2 | 96 |
| 51219285067 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
