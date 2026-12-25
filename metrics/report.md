# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,816 | 5.2% | 85 | 4,724 | 8 | 9.3 |
| Last 30 days | 5,835 | 4.4% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,669 | 5% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,669 | 5% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,338 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

831 sessions.

**Ran to an end without a report:** 236 of 814 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**894,696,215 tokens** over 1,263 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 1,249 of 1,263 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 432,517 | 1,565,982 | 4,218,727 | 9,592,390 | 894,696,215 |
| messages per session | 75 | 150 | 283 | 345 | 67,851 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 307 | 36.9% |
| `engineer` | 296 | 35.6% |
| `atomaton` | 185 | 22.3% |
| `architect` | 43 | 5.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,740 | 369 | 129 | 4.2% |
| `read` | 5,406 | 90 | 3 | 1.7% |
| `grep` | 3,153 | 253 | 6 | 8% |
| `check_merge_readiness` | 1,049 | 41 | 2 | 3.9% |
| `load_skill` | 710 | 13 | 2 | 1.8% |
| `get_issue_comments` | 708 | 16 | 2 | 2.3% |
| `commit_and_push` | 630 | 61 | 4 | 9.7% |
| `edit` | 603 | 9 | 0 | 1.5% |
| `merge_base_into_branch` | 512 | 63 | 9 | 12.3% |
| `get_issue` | 455 | 5 | 0 | 1.1% |
| `get_pr` | 455 | 9 | 1 | 2% |
| `list_workflow_runs` | 431 | 21 | 1 | 4.9% |
| `create_pr` | 420 | 98 | 2 | 23.3% |
| `get_pr_diff` | 398 | 2 | 0 | 0.5% |
| `get_job_log` | 359 | 6 | 0 | 1.7% |
| `get_workflow_run` | 315 | 9 | 2 | 2.9% |
| `search_issues` | 266 | 0 | 0 | 0% |
| `delegate` | 235 | 1 | 0 | 0.4% |
| `request_close_issue` | 229 | 4 | 0 | 1.7% |
| `get_check_runs` | 223 | 13 | 0 | 5.8% |
| `update_pr` | 205 | 6 | 0 | 2.9% |
| `fetch` | 200 | 12 | 0 | 6% |
| `get_branch` | 189 | 4 | 1 | 2.1% |
| `merge_pr` | 158 | 1 | 0 | 0.6% |
| `write` | 138 | 3 | 0 | 2.2% |
| `create_sub_issue` | 123 | 5 | 1 | 4.1% |
| `search_code` | 105 | 0 | 0 | 0% |
| `delegate_large` | 101 | 0 | 0 | 0% |
| `glob` | 100 | 2 | 0 | 2% |
| `list_prs` | 89 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 86 | 12 | 1 | 14% |
| `delegate_readonly_large` | 80 | 0 | 0 | 0% |
| `list` | 54 | 2 | 0 | 3.7% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `get_issue_family` | 30 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,913 | 67.7% |
| `edit` | 1,572 | 18% |
| `open` | 657 | 7.5% |
| `search` | 388 | 4.4% |
| `verify` | 210 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 433 | 61% |
| `conventions` | 203 | 28.6% |
| `invariant-shape` | 27 | 3.8% |
| `testing` | 25 | 3.5% |
| `object-design` | 15 | 2.1% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,165 sessions.

**Ran to an end without a report:** 577 of 2,109 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,246,083,736 tokens** over 2,658 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,633 of 2,658 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 2,790,441 | 9,186,465 | 35,882,108 | 3,246,083,736 |
| messages per session | 85 | 217 | 337 | 598 | 222,066 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 790 | 36.5% |
| `engineer` | 738 | 34.1% |
| `atomaton` | 542 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,378 | 1,060 | 578 | 2.8% |
| `read` | 23,546 | 253 | 20 | 1.1% |
| `grep` | 12,228 | 392 | 26 | 3.2% |
| `edit` | 5,874 | 141 | 1 | 2.4% |
| `load_skill` | 2,022 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,008 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,740 | 17 | 4 | 1% |
| `fetch` | 1,536 | 109 | 1 | 7.1% |
| `commit_and_push` | 1,495 | 122 | 5 | 8.2% |
| `get_pr` | 1,487 | 15 | 4 | 1% |
| `get_issue` | 1,329 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,267 | 52 | 0 | 4.1% |
| `create_pr` | 1,085 | 200 | 3 | 18.4% |
| `get_pr_diff` | 937 | 3 | 0 | 0.3% |
| `write` | 826 | 13 | 0 | 1.6% |
| `get_branch` | 780 | 9 | 1 | 1.2% |
| `request_close_issue` | 678 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 613 | 75 | 9 | 12.2% |
| `search_issues` | 589 | 1 | 0 | 0.2% |
| `merge_pr` | 561 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 461 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `search_code` | 425 | 0 | 2 | 0% |
| `get_job_log` | 390 | 9 | 1 | 2.3% |
| `get_workflow_run` | 344 | 9 | 3 | 2.6% |
| `create_sub_issue` | 330 | 13 | 2 | 3.9% |
| `delegate` | 310 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 211 | 15 | 1 | 7.1% |
| `list_prs` | 211 | 0 | 5 | 0% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `get_issue_family` | 30 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,471 | 71.6% |
| `edit` | 4,742 | 12.4% |
| `search` | 3,004 | 7.8% |
| `open` | 1,902 | 5% |
| `verify` | 1,259 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 992 | 49.1% |
| `conventions` | 905 | 44.8% |
| `invariant-shape` | 43 | 2.1% |
| `testing` | 25 | 1.2% |
| `web-search` | 16 | 0.8% |
| `object-design` | 15 | 0.7% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,488 sessions.

**Ran to an end without a report:** 639 of 2,419 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,380,528,828 tokens** over 3,067 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,040 of 3,067 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,181,471 | 11,220,302 | 73,718,100 | 4,380,528,828 |
| messages per session | 89 | 232 | 397 | 731 | 275,627 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 925 | 37.2% |
| `engineer` | 845 | 34% |
| `atomaton` | 622 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,955 | 1,232 | 701 | 2.6% |
| `read` | 30,038 | 287 | 20 | 1% |
| `grep` | 17,209 | 504 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,597 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,230 | 51 | 2 | 2.3% |
| `load_skill` | 2,123 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,102 | 17 | 14 | 0.8% |
| `get_pr` | 1,852 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,703 | 132 | 5 | 7.8% |
| `get_issue` | 1,696 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,622 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,267 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,080 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 993 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 790 | 9 | 0 | 1.1% |
| `search_issues` | 723 | 1 | 3 | 0.1% |
| `merge_pr` | 632 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 461 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `get_job_log` | 390 | 9 | 1 | 2.3% |
| `create_sub_issue` | 352 | 13 | 2 | 3.7% |
| `get_workflow_run` | 344 | 9 | 3 | 2.6% |
| `delegate` | 339 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 237 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_issue_family` | 30 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,318 | 73.1% |
| `edit` | 5,415 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,175 | 4.6% |
| `verify` | 1,506 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 992 | 42.5% |
| `conventions` | 905 | 38.8% |
| `project/conventions` | 241 | 10.3% |
| `invariant-shape` | 43 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 25 | 1.1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 15 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,628 sessions.

**Ran to an end without a report:** 639 of 2,419 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 140 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,380,528,828 tokens** over 3,067 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,040 of 3,067 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,181,471 | 11,220,302 | 73,718,100 | 4,380,528,828 |
| messages per session | 85 | 229 | 394 | 731 | 276,270 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 946 | 36% |
| `reviewer` | 939 | 35.7% |
| `atomaton` | 646 | 24.6% |
| `architect` | 88 | 3.3% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,955 | 1,232 | 701 | 2.6% |
| `read` | 30,038 | 287 | 20 | 1% |
| `grep` | 17,209 | 504 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,597 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,230 | 51 | 2 | 2.3% |
| `load_skill` | 2,123 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,102 | 17 | 14 | 0.8% |
| `get_pr` | 1,852 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,703 | 132 | 5 | 7.8% |
| `get_issue` | 1,696 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,622 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,267 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,080 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 993 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 790 | 9 | 0 | 1.1% |
| `search_issues` | 723 | 1 | 3 | 0.1% |
| `merge_pr` | 632 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 461 | 21 | 1 | 4.6% |
| `update_pr` | 440 | 26 | 0 | 5.9% |
| `get_job_log` | 390 | 9 | 1 | 2.3% |
| `create_sub_issue` | 352 | 13 | 2 | 3.7% |
| `get_workflow_run` | 344 | 9 | 3 | 2.6% |
| `delegate` | 339 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 237 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_issue_family` | 30 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,318 | 73.1% |
| `edit` | 5,415 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,175 | 4.6% |
| `verify` | 1,506 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 992 | 42.5% |
| `conventions` | 905 | 38.8% |
| `project/conventions` | 241 | 10.3% |
| `invariant-shape` | 43 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 25 | 1.1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 15 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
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

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 34 | 371 | 10.9 | `pr view` 68, `api graphql` 53, `api repos/:repo/issues/:n/comments` 35, `api repos/:repo/actions/runs` 34, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 34, `api repos/:repo/pulls/:n/files` 34, `api repos/:repo/rules/branches/main` 34, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/request_close_issue` | 10 | 235 | 23.5 | `api graphql` 143, `api repos/:repo/issues/:n/comments` 31, `api repos/:repo/issues/:n` 20, `issue comment` 13, `issue view` 10, `issue close` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1 |
| `atomaton-github-mcp/create_pr` | 10 | 115 | 11.5 | `api repos/:repo/issues/:n/comments` 27, `api graphql` 11, `api repos/:repo/collaborators` 9, `api repos/:repo/issues/:n` 9, `api repos/:repo/issues/comments/:n` 9, `api repos/:repo/pulls/:n/files` 9, `issue comment` 9, `pr create` 9, `run list` 9, `workflow run` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/pulls` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/merge_pr` | 6 | 103 | 17.2 | `api graphql` 20, `api repos/:repo/issues/:n/comments` 14, `pr view` 14, `workflow run` 7, `api repos/:repo/actions/runs` 6, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 6, `api repos/:repo/pulls/:n/files` 6, `api repos/:repo/rules/branches/main` 6, `issue comment` 5, `api repos/:repo/issues/:n` 3, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 10 | 90 | 9.0 | `api repos/:repo/issues/:n/comments` 55, `api repos/:repo/issues` 34, `api rate_limit` 1 |
| `atomaton-github-mcp/get_issue_comments` | 20 | 82 | 4.1 | `api graphql` 62, `issue view` 20 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 72 | 36.0 | `api graphql` 32, `api repos/:repo/issues/:n/comments` 17, `api repos/:repo/issues/:n` 8, `issue edit` 3, `label create` 3, `workflow run` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue comment` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1 |
| `atomaton-github-mcp/commit_and_push` | 14 | 58 | 4.1 | `pr list` 14, `api graphql` 11, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/files` 5, `run list` 5, `workflow run` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/pulls` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1 |
| `atomaton-github-mcp/get_job_log` | 55 | 55 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 55 |
| `atomaton-github-mcp/get_issue` | 10 | 43 | 4.3 | `api graphql` 33, `issue view` 10 |
| `atomaton-github-mcp/get_workflow_run` | 20 | 40 | 2.0 | `api repos/:repo/actions/runs/:n` 20, `api repos/:repo/actions/runs/:n/jobs` 20 |
| `atomaton-github-mcp/create_sub_issue` | 3 | 27 | 9.0 | `api graphql` 9, `api repos/:repo/collaborators` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/issues/:n/comments` 3, `issue create` 3, `issue list` 3, `label create` 3 |
| `atomaton-github-mcp/merge_base_into_branch` | 5 | 26 | 5.2 | `pr view` 5, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/pulls/:n/files` 4, `pr list` 4, `run list` 4, `workflow run` 4, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_pr` | 25 | 25 | 1.0 | `pr view` 25 |
| `atomaton-github-mcp/update_pr` | 5 | 25 | 5.0 | `api repos/:repo/collaborators` 5, `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `pr edit` 5, `pr view` 5 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 16 | 16 | 1.0 | `api repos/:repo/actions/runs` 7, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_pr_diff` | 14 | 14 | 1.0 | `api repos/:repo/pulls/:n` 14 |
| `atomaton-github-mcp/get_branch` | 8 | 8 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-1974` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_check_runs` | 6 | 6 | 1.0 | `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 384 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 198 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 95 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 51 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 31 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 22 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 2 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Sub-Issue Closed** | (all) | 441 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 231 |
| Atomaton Sub-Issue Closed | `api graphql` | 107 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 45 |
| Atomaton Sub-Issue Closed | `pr list` | 20 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Sub-Issue Closed | `issue comment` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 1 |
| **Atomaton Patrol** | (all) | 387 |
| Atomaton Patrol | `api graphql` | 226 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 84 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 23 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 15 |
| Atomaton Patrol | `api rate_limit` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Manual Comment** | (all) | 353 |
| Atomaton Manual Comment | `api graphql` | 117 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `run list` | 32 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Manual Comment | `issue view` | 12 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/branches/atomaton/issue-1974` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-1974` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue create` | 1 |
| Atomaton Manual Comment | `issue edit` | 1 |
| Atomaton Manual Comment | `issue list` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Runner** | (all) | 240 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Runner | `api graphql` | 32 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 30 |
| Atomaton Runner | `run list` | 21 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 18 |
| Atomaton Runner | `pr view` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Runner | `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 3 |
| Atomaton Runner | `pr list` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 97 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/56d4852ae2f0974da5b7a9b853dad03fae8cf515...4fb13ddf38a74e77a9ed05b435411f432779301c` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3058e0947bdbff52795e07d36acdcdd6e84b9c01/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3058e0947bdbff52795e07d36acdcdd6e84b9c01/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/8c7f44f40877183ff52de150eeee83a4ecb239c5...3058e0947bdbff52795e07d36acdcdd6e84b9c01` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...3058e0947bdbff52795e07d36acdcdd6e84b9c01` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Entry** | (all) | 87 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 16 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Check** | (all) | 13 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/commits/3058e0947bdbff52795e07d36acdcdd6e84b9c01/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/3058e0947bdbff52795e07d36acdcdd6e84b9c01/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/8c7f44f40877183ff52de150eeee83a4ecb239c5...56d4852ae2f0974da5b7a9b853dad03fae8cf515` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1630 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 10:00 | 33 | 3062 | 1436 | Atomaton Manual Comment: 204, Atomaton Validate PR: 120, Atomaton Check: 25, Atomaton Patrol: 594, Atomaton Sub-Issue Closed: 1472, Atomaton Entry: 155, Atomaton Runner: 490, Atomaton New Release: 2 |
| 2026-12-25 11:00 | 49 | 2764 | 633 | Atomaton Validate PR: 344, Atomaton PR Closed: 24, Atomaton Runner: 1222, Atomaton Deploy: 10, Atomaton Check: 49, Atomaton Deploy Entry: 1, Atomaton Entry: 108, Atomaton Patrol: 820, Atomaton Merge Queue: 170, Atomaton New Release: 2, Atomaton Manual Comment: 14 |
| 2026-12-25 12:00 | 44 | 1656 | 385 | Atomaton Merge Queue: 168, Atomaton Validate PR: 234, Atomaton Patrol: 797, Atomaton Check: 49, Atomaton Runner: 337, Atomaton Update: 18, Atomaton Deploy: 14, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton PR Closed: 36 |
| 2026-12-25 13:00 | 29 | 1537 | 294 | Atomaton Validate PR: 116, Atomaton Merge Queue: 88, Atomaton Patrol: 542, Atomaton Check: 19, Atomaton Runner: 562, Atomaton PR Closed: 9, Atomaton Manual Comment: 141, Atomaton Deploy Entry: 1, Atomaton Deploy: 11, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 45 |
| 2026-12-25 14:00 | 37 | 1405 | 288 | Atomaton Validate PR: 144, Atomaton Patrol: 451, Atomaton Update: 16, Atomaton Deploy: 11, Atomaton Check: 13, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Entry: 90, Atomaton Manual Comment: 223, Atomaton Sub-Issue Closed: 343, Atomaton PR Closed: 7, Atomaton Runner: 103 |
| 2026-12-25 15:00 | 5 | 485 | 85 | Atomaton Sub-Issue Closed: 98, Atomaton Manual Comment: 130, Atomaton Runner: 137, Atomaton Patrol: 120 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 10:00 | 4722 / 5000 | 4788 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 11:00 | 4605 / 5000 | 4703 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 12:00 | 4659 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | 5000 / 5000 | 4969 / 5000 |
| 2026-12-25 13:00 | 4559 / 5000 | 4756 / 5000 | 30 / 30 | 10 / 10 | 4933 / 5000 | 4923 / 5000 |
| 2026-12-25 14:00 | 4791 / 5000 | 4897 / 5000 | 30 / 30 | 10 / 10 | 4872 / 5000 | 4919 / 5000 |
| 2026-12-25 15:00 | 4690 / 5000 | 4824 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51802014844#1** |  |  | 3 | 0 |  |  |
| 51802014844 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802014844 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802014844 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802020155#1** |  |  | 194 | 23 | 94 | 70 |
| 51802020155 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51802020155 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51802020155 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51802020155 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api graphql` | 73 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 43 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `issue view` | 12 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `label create` | 3 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/branches/atomaton/issue-1974` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/git/ref/heads/atomaton/issue-1974` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `issue create` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `issue edit` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `issue list` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `pr view` | 1 |  |  |  |
| 51802020155 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51802564714#1** |  |  | 50 | 18 |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802564714 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51802563475#1** |  |  | 3 | 0 |  |  |
| 51802563475 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802563475 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802563475 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802569478#1** |  |  | 2 | 0 |  |  |
| 51802569478 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802569478 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802574200#1** |  |  | 2 | 0 |  |  |
| 51802574200 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802574200 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802574985#1** |  |  | 50 | 18 |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802574985 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51802580605#1** |  |  | 63 | 18 |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 3 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802580605 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51802579205#1** |  |  | 2 | 0 |  |  |
| 51802579205 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802579205 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802569821#1** |  |  | 44 | 4 |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802569821 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| **51802585734#1** |  |  | 32 | 0 |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802585734 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51802585802#1** |  |  | 3 | 0 |  |  |
| 51802585802 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51802585802 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802585802 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802686003#1** |  |  | 2 | 0 |  |  |
| 51802686003 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802686003 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51802690078#1** |  |  | 137 | 30 | 85 | 56 |
| 51802690078 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51802690078 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api graphql` | 44 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `run list` | 16 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` | 3 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51802690078 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51802686526#1** |  |  | 37 | 3 |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51802686526 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51802774502#1** |  |  | 44 | 8 |  |  |
| 51802774502 | Atomaton Validate PR / machinery | `api repos/:repo/compare/56d4852ae2f0974da5b7a9b853dad03fae8cf515...4fb13ddf38a74e77a9ed05b435411f432779301c` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` | 2 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/compare/56d4852ae2f0974da5b7a9b853dad03fae8cf515...4fb13ddf38a74e77a9ed05b435411f432779301c` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51802774502 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51803632099#1** |  |  | 98 | 26 |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 30 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 8 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 3 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51803632099 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51803632290#1** |  |  | 3 | 0 |  |  |
| 51803632290 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51803632290 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51803632290 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51803044658#1** |  |  | 137 | 31 | 70 | 43 |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 18 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51803044658 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51803044658 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` | 5 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` | 3 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51803044658 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51804648126#1** |  |  | 120 | 0 | 29 | 29 |
| 51804648126 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51804648126 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51804648126 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |  |  |
| 51804648126 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51804648126 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51804648126 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51804648126 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51804648126 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
