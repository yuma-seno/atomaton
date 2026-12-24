# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,758 | 4.7% | 68 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,527 | 4.4% | 98 | 5,108 | 9 | 10.1 |
| Last year | 6,361 | 5% | 117 | 10,246 | 9 | 11.1 |
| All time | 6,361 | 5% | 117 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,046 |
| `failed` | 185 |
| `context_limit` | 89 |
| `stopped` | 41 |

## Last 7 days

887 sessions.

**Ran to an end without a report:** 218 of 870 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**852,578,624 tokens** over 1,308 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,288 of 1,308 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 392,080 | 1,410,810 | 4,049,856 | 9,592,390 | 852,578,624 |
| messages per session | 60 | 148 | 283 | 345 | 67,000 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 318 | 35.9% |
| `engineer` | 308 | 34.7% |
| `atomaton` | 200 | 22.5% |
| `architect` | 61 | 6.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,632 | 372 | 136 | 4.3% |
| `read` | 5,151 | 98 | 3 | 1.9% |
| `grep` | 3,142 | 248 | 7 | 7.9% |
| `check_merge_readiness` | 1,046 | 41 | 2 | 3.9% |
| `edit` | 699 | 16 | 0 | 2.3% |
| `get_issue_comments` | 682 | 16 | 2 | 2.3% |
| `load_skill` | 641 | 13 | 1 | 2% |
| `commit_and_push` | 639 | 65 | 4 | 10.2% |
| `merge_base_into_branch` | 489 | 62 | 9 | 12.7% |
| `create_pr` | 474 | 122 | 2 | 25.7% |
| `get_issue` | 461 | 5 | 0 | 1.1% |
| `get_pr` | 427 | 9 | 1 | 2.1% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `get_pr_diff` | 383 | 2 | 0 | 0.5% |
| `get_workflow_run` | 287 | 9 | 3 | 3.1% |
| `search_issues` | 276 | 0 | 0 | 0% |
| `get_job_log` | 270 | 7 | 1 | 2.6% |
| `request_close_issue` | 253 | 4 | 0 | 1.6% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 215 | 13 | 0 | 6% |
| `get_branch` | 193 | 5 | 1 | 2.6% |
| `merge_pr` | 190 | 2 | 0 | 1.1% |
| `update_pr` | 189 | 6 | 0 | 3.2% |
| `fetch` | 179 | 10 | 0 | 5.6% |
| `create_sub_issue` | 144 | 8 | 1 | 5.6% |
| `write` | 142 | 3 | 0 | 2.1% |
| `search_code` | 129 | 0 | 0 | 0% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `delegate_large` | 100 | 0 | 0 | 0% |
| `launch_sub_agent` | 96 | 15 | 1 | 15.6% |
| `delegate_readonly_large` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 80 | 0 | 1 | 0% |
| `list` | 58 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `reload_environment` | 29 | 7 | 0 | 24.1% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 23 | 0 | 0 | 0% |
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
| `other` | 5,863 | 67.9% |
| `edit` | 1,520 | 17.6% |
| `open` | 634 | 7.3% |
| `search` | 402 | 4.7% |
| `verify` | 213 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 401 | 62.6% |
| `conventions` | 197 | 30.7% |
| `invariant-shape` | 26 | 4.1% |
| `testing` | 5 | 0.8% |
| `reference-repos` | 4 | 0.6% |
| `object-design` | 3 | 0.5% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,097 sessions.

**Ran to an end without a report:** 550 of 2,041 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,147,850,237 tokens** over 2,562 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,537 of 2,562 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,803,923 | 9,217,315 | 35,882,108 | 3,147,850,237 |
| messages per session | 84 | 220 | 338 | 598 | 215,817 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 758 | 36.1% |
| `engineer` | 713 | 34% |
| `atomaton` | 531 | 25.3% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,617 | 1,041 | 570 | 2.8% |
| `read` | 22,996 | 250 | 20 | 1.1% |
| `grep` | 11,953 | 370 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,938 | 51 | 2 | 2.6% |
| `load_skill` | 1,919 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,705 | 17 | 4 | 1% |
| `fetch` | 1,506 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,447 | 122 | 5 | 8.4% |
| `get_pr` | 1,437 | 15 | 4 | 1% |
| `get_issue` | 1,312 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,249 | 52 | 0 | 4.2% |
| `create_pr` | 1,060 | 197 | 3 | 18.6% |
| `get_pr_diff` | 905 | 3 | 0 | 0.3% |
| `write` | 823 | 13 | 0 | 1.6% |
| `get_branch` | 769 | 9 | 1 | 1.2% |
| `request_close_issue` | 659 | 8 | 0 | 1.2% |
| `glob` | 642 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 583 | 74 | 9 | 12.7% |
| `search_issues` | 568 | 1 | 0 | 0.2% |
| `merge_pr` | 550 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `search_code` | 421 | 0 | 2 | 0% |
| `update_pr` | 416 | 26 | 0 | 6.3% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 304 | 3 | 0 | 1% |
| `get_workflow_run` | 297 | 9 | 3 | 3% |
| `get_job_log` | 279 | 9 | 1 | 3.2% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 200 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 23 | 0 | 0 | 0% |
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
| `other` | 26,985 | 71.7% |
| `edit` | 4,568 | 12.1% |
| `search` | 2,983 | 7.9% |
| `open` | 1,842 | 4.9% |
| `verify` | 1,239 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 939 | 48.9% |
| `conventions` | 888 | 46.3% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `object-design` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,420 sessions.

**Ran to an end without a report:** 612 of 2,351 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,282,295,329 tokens** over 2,971 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,944 of 2,971 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,282,295,329 |
| messages per session | 89 | 234 | 397 | 731 | 269,378 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 893 | 36.9% |
| `engineer` | 820 | 33.9% |
| `atomaton` | 611 | 25.2% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,194 | 1,213 | 693 | 2.6% |
| `read` | 29,488 | 284 | 20 | 1% |
| `grep` | 16,934 | 482 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,160 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,067 | 17 | 14 | 0.8% |
| `load_skill` | 2,020 | 23 | 3 | 1.1% |
| `get_pr` | 1,802 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,655 | 132 | 5 | 8% |
| `get_check_runs` | 1,604 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,242 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,048 | 6 | 0 | 0.6% |
| `write` | 1,028 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 982 | 9 | 1 | 0.9% |
| `glob` | 974 | 4 | 2 | 0.4% |
| `request_close_issue` | 771 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 588 | 74 | 9 | 12.6% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `update_pr` | 416 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 333 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 297 | 9 | 3 | 3% |
| `get_job_log` | 279 | 9 | 1 | 3.2% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 140 | 0 | 0 | 0% |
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
| `get_issue_family` | 23 | 0 | 0 | 0% |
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
| `other` | 33,832 | 73.2% |
| `edit` | 5,241 | 11.3% |
| `search` | 3,520 | 7.6% |
| `open` | 2,115 | 4.6% |
| `verify` | 1,486 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 939 | 42.1% |
| `conventions` | 888 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `object-design` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,553 sessions.

**Ran to an end without a report:** 612 of 2,351 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 133 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,282,295,329 tokens** over 2,971 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,944 of 2,971 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,282,295,329 |
| messages per session | 84 | 231 | 396 | 731 | 269,996 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 915 | 35.8% |
| `reviewer` | 906 | 35.5% |
| `atomaton` | 635 | 24.9% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,194 | 1,213 | 693 | 2.6% |
| `read` | 29,488 | 284 | 20 | 1% |
| `grep` | 16,934 | 482 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,160 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,067 | 17 | 14 | 0.8% |
| `load_skill` | 2,020 | 23 | 3 | 1.1% |
| `get_pr` | 1,802 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,655 | 132 | 5 | 8% |
| `get_check_runs` | 1,604 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,242 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,048 | 6 | 0 | 0.6% |
| `write` | 1,028 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 982 | 9 | 1 | 0.9% |
| `glob` | 974 | 4 | 2 | 0.4% |
| `request_close_issue` | 771 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 588 | 74 | 9 | 12.6% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 428 | 20 | 1 | 4.7% |
| `update_pr` | 416 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 333 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 297 | 9 | 3 | 3% |
| `get_job_log` | 279 | 9 | 1 | 3.2% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 140 | 0 | 0 | 0% |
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
| `get_issue_family` | 23 | 0 | 0 | 0% |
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
| `other` | 33,832 | 73.2% |
| `edit` | 5,241 | 11.3% |
| `search` | 3,520 | 7.6% |
| `open` | 2,115 | 4.6% |
| `verify` | 1,486 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 939 | 42.1% |
| `conventions` | 888 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `object-design` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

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
| **Atomaton Check** | (all) | 2154 |
| Atomaton Check | `run list` | 778 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 553 |
| Atomaton Check | `api graphql` | 175 |
| Atomaton Check | `api repos/:repo/issues/:n` | 131 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 110 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 41 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `workflow run` | 17 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Check | `pr view` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 7 |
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
| Atomaton Check | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 4 |
| Atomaton Check | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1774 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 431 |
| Atomaton Runner | `api graphql` | 304 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 205 |
| Atomaton Runner | `run list` | 194 |
| Atomaton Runner | `pr view` | 122 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 54 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 49 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 39 |
| Atomaton Runner | `workflow run` | 29 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 28 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 28 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 27 |
| Atomaton Runner | `api rate_limit` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 25 |
| Atomaton Runner | `pr list` | 22 |
| Atomaton Runner | `api repos/:repo/collaborators` | 17 |
| Atomaton Runner | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...1dc5f20135d5c1acb02be0a8917ff20f42dc3845` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...b63fbe363e0db491a3555885906e24f8ad479532` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...36fb633fb622bb8a6a14baad0ad03f7f6a8b1445` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...6d754f76ed89834881ca68b3eef66b4866007f3e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...a82ad90afcb2ff559a37b90e828caba0dd1f0d9a` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ba59f1e2e4e4024b96521832c2c4979354695f4b` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...515ca3a38f2f23e2e123f3b608348b08ee4b9bdc` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2299` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f78bbd61/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Patrol** | (all) | 643 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 190 |
| Atomaton Patrol | `api graphql` | 189 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 129 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 37 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 480 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 72 |
| Atomaton Validate PR | `api graphql` | 59 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 46 |
| Atomaton Validate PR | `pr view` | 40 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 30 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 24 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Validate PR | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 16 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/36fb633fb622bb8a6a14baad0ad03f7f6a8b1445/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 58 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 44 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Manual Comment** | (all) | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |

Total: 5111 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 62 | 5318 | 708 | Atomaton Validate PR: 400, Atomaton Manual Comment: 351, Atomaton Check: 2177, Atomaton Patrol: 910, Atomaton Runner: 1475, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 22 | 1740 | 177 | Atomaton Validate PR: 176, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 58, Atomaton Check: 848, Atomaton Runner: 559, Atomaton Patrol: 97 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51599632720#1** |  |  | 7 | 1 |  |  |
| 51599632720 | Atomaton Validate PR / validate | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 2 |  |  |  |
| 51599632720 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51599632720 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51599632720 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51599632720 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51599632720 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51598324899#1** |  |  | 137 | 26 | 104 | 64 |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51598324899 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51598324899 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51598324899 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 3 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51598324899 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/compare/main...515ca3a38f2f23e2e123f3b608348b08ee4b9bdc` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/commits/a82ad90afcb2ff559a37b90e828caba0dd1f0d9a/check-runs` | 1 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51598324899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51598324899 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51598934305#1** |  |  | 139 | 33 | 57 | 38 |
| 51598934305 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51598934305 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51598934305 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 4 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51598934305 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/compare/main...1dc5f20135d5c1acb02be0a8917ff20f42dc3845` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51598934305 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51599841443#1** |  |  | 7 | 1 |  |  |
| 51599841443 | Atomaton Validate PR / validate | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 2 |  |  |  |
| 51599841443 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51599841443 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51599841443 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51599841443 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51599841443 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51599865746#1** |  |  | 8 | 1 |  |  |
| 51599865746 | Atomaton Validate PR / validate | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 2 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51599865746 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51600180570#1** |  |  | 34 | 5 |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 2 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51600180570 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51600298226#1** |  |  | 3 | 0 |  |  |
| 51600298226 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51600298226 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51600298226 | Atomaton Check / signal-validation | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 1 |  |  |  |
| **51597187481#1** |  |  | 140 | 25 | 196 | 107 |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 43 |  |  |  |
| 51597187481 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51597187481 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 4 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/compare/main...6d754f76ed89834881ca68b3eef66b4866007f3e` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51597187481 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/commits/ba59f1e2e4e4024b96521832c2c4979354695f4b/check-runs` | 1 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51597187481 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51600178313#1** |  |  | 0 | 0 |  |  |
| **51600375103#1** |  |  | 2 | 0 |  |  |
| 51600375103 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51600375103 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51600375983#1** |  |  | 58 | 32 |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 41 |  |  |  |
| 51600375983 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51600237840#1** |  |  | 7 | 1 |  |  |
| 51600237840 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 2 |  |  |  |
| 51600237840 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51600237840 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51600237840 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51600237840 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51600237840 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51600936768#1** |  |  | 8 | 1 |  |  |
| 51600936768 | Atomaton Validate PR / validate | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 2 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51600936768 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51600888444#1** |  |  | 35 | 5 |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 3 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51600888444 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51599927104#1** |  |  | 143 | 33 | 56 | 30 |
| 51599927104 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51599927104 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51599927104 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 5 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/compare/main...1dc5f20135d5c1acb02be0a8917ff20f42dc3845` | 3 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51599927104 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51599927104 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51599927104 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51601260145#1** |  |  | 0 | 0 |  |  |
| **51601461146#1** |  |  | 97 | 0 | 96 | 9 |
| 51601461146 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51601461146 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51601461146 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 86 |  |  |  |
| 51601461146 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51601461146 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51601461146 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51601461146 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51601664538#1** |  |  | 24 | 5 |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 2 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51601664538 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51601775585#1** |  |  | 45 | 8 |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 2 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51601775585 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51602892460#1** |  |  | 8 | 1 |  |  |
| 51602892460 | Atomaton Validate PR / validate | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 2 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51602892460 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
