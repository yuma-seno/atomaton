# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,784 | 4.8% | 73 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,570 | 4.4% | 99 | 5,108 | 9 | 10.0 |
| Last year | 6,404 | 5% | 117 | 10,246 | 10 | 11.0 |
| All time | 6,404 | 5% | 117 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,085 |
| `failed` | 185 |
| `context_limit` | 93 |
| `stopped` | 41 |

## Last 7 days

885 sessions.

**Ran to an end without a report:** 219 of 868 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**866,097,751 tokens** over 1,302 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,283 of 1,302 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 396,383 | 1,431,704 | 4,218,727 | 9,592,390 | 866,097,751 |
| messages per session | 63 | 147 | 283 | 345 | 67,301 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 321 | 36.3% |
| `engineer` | 308 | 34.8% |
| `atomaton` | 197 | 22.3% |
| `architect` | 59 | 6.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,664 | 375 | 135 | 4.3% |
| `read` | 5,239 | 97 | 3 | 1.9% |
| `grep` | 3,155 | 248 | 7 | 7.9% |
| `check_merge_readiness` | 1,045 | 41 | 2 | 3.9% |
| `get_issue_comments` | 685 | 16 | 2 | 2.3% |
| `edit` | 661 | 16 | 0 | 2.4% |
| `load_skill` | 641 | 13 | 1 | 2% |
| `commit_and_push` | 639 | 64 | 4 | 10% |
| `merge_base_into_branch` | 489 | 62 | 9 | 12.7% |
| `create_pr` | 470 | 121 | 2 | 25.7% |
| `get_issue` | 459 | 5 | 0 | 1.1% |
| `get_pr` | 426 | 9 | 1 | 2.1% |
| `list_workflow_runs` | 424 | 20 | 1 | 4.7% |
| `get_pr_diff` | 382 | 2 | 0 | 0.5% |
| `get_job_log` | 293 | 7 | 1 | 2.4% |
| `get_workflow_run` | 290 | 10 | 3 | 3.4% |
| `search_issues` | 272 | 0 | 0 | 0% |
| `request_close_issue` | 251 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 216 | 13 | 0 | 6% |
| `update_pr` | 194 | 6 | 0 | 3.1% |
| `get_branch` | 192 | 5 | 1 | 2.6% |
| `merge_pr` | 187 | 2 | 0 | 1.1% |
| `fetch` | 179 | 10 | 0 | 5.6% |
| `write` | 143 | 4 | 0 | 2.8% |
| `create_sub_issue` | 141 | 8 | 1 | 5.7% |
| `search_code` | 127 | 0 | 0 | 0% |
| `glob` | 117 | 3 | 0 | 2.6% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 94 | 15 | 1 | 16% |
| `delegate_readonly_large` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 79 | 0 | 1 | 0% |
| `list` | 58 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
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
| `other` | 5,858 | 67.6% |
| `edit` | 1,530 | 17.7% |
| `open` | 654 | 7.5% |
| `search` | 405 | 4.7% |
| `verify` | 217 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 400 | 62.4% |
| `conventions` | 196 | 30.6% |
| `invariant-shape` | 26 | 4.1% |
| `testing` | 6 | 0.9% |
| `object-design` | 4 | 0.6% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,105 sessions.

**Ran to an end without a report:** 551 of 2,049 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,165,787,787 tokens** over 2,568 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,543 of 2,568 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 2,824,648 | 9,217,315 | 35,882,108 | 3,165,787,787 |
| messages per session | 85 | 219 | 337 | 598 | 216,646 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 764 | 36.3% |
| `engineer` | 715 | 34% |
| `atomaton` | 531 | 25.2% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,687 | 1,047 | 570 | 2.8% |
| `read` | 23,131 | 250 | 20 | 1.1% |
| `grep` | 11,992 | 372 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,944 | 51 | 2 | 2.6% |
| `load_skill` | 1,925 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,708 | 17 | 4 | 1% |
| `fetch` | 1,506 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,452 | 122 | 5 | 8.4% |
| `get_pr` | 1,438 | 15 | 4 | 1% |
| `get_issue` | 1,312 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,250 | 52 | 0 | 4.2% |
| `create_pr` | 1,060 | 197 | 3 | 18.6% |
| `get_pr_diff` | 906 | 3 | 0 | 0.3% |
| `write` | 824 | 14 | 0 | 1.7% |
| `get_branch` | 770 | 9 | 1 | 1.2% |
| `request_close_issue` | 660 | 8 | 0 | 1.2% |
| `glob` | 644 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 584 | 74 | 9 | 12.7% |
| `search_issues` | 568 | 1 | 0 | 0.2% |
| `merge_pr` | 550 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 431 | 20 | 1 | 4.6% |
| `search_code` | 421 | 0 | 2 | 0% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 305 | 3 | 0 | 1% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 10 | 3 | 3.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 200 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 112 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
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
| `other` | 26,997 | 71.6% |
| `edit` | 4,590 | 12.2% |
| `search` | 2,990 | 7.9% |
| `open` | 1,865 | 4.9% |
| `verify` | 1,245 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 941 | 48.9% |
| `conventions` | 890 | 46.2% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,428 sessions.

**Ran to an end without a report:** 613 of 2,359 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,300,232,879 tokens** over 2,977 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,950 of 2,977 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,229,462 | 11,424,370 | 73,718,100 | 4,300,232,879 |
| messages per session | 89 | 234 | 397 | 731 | 270,207 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 899 | 37% |
| `engineer` | 822 | 33.9% |
| `atomaton` | 611 | 25.2% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,264 | 1,219 | 693 | 2.6% |
| `read` | 29,623 | 284 | 20 | 1% |
| `grep` | 16,973 | 484 | 46 | 2.9% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,166 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,070 | 17 | 14 | 0.8% |
| `load_skill` | 2,026 | 23 | 3 | 1.1% |
| `get_pr` | 1,803 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,660 | 132 | 5 | 8% |
| `get_check_runs` | 1,605 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,242 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,049 | 6 | 0 | 0.6% |
| `write` | 1,029 | 16 | 0 | 1.6% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 772 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 589 | 74 | 9 | 12.6% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 431 | 20 | 1 | 4.6% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 10 | 3 | 3.3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 141 | 0 | 0 | 0% |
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
| `get_issue_family` | 22 | 0 | 0 | 0% |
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
| `other` | 33,844 | 73.2% |
| `edit` | 5,263 | 11.4% |
| `search` | 3,527 | 7.6% |
| `open` | 2,138 | 4.6% |
| `verify` | 1,492 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 941 | 42.1% |
| `conventions` | 890 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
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

2,561 sessions.

**Ran to an end without a report:** 613 of 2,359 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 133 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,300,232,879 tokens** over 2,977 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,950 of 2,977 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,229,462 | 11,424,370 | 73,718,100 | 4,300,232,879 |
| messages per session | 85 | 230 | 396 | 731 | 270,825 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 917 | 35.8% |
| `reviewer` | 912 | 35.6% |
| `atomaton` | 635 | 24.8% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,264 | 1,219 | 693 | 2.6% |
| `read` | 29,623 | 284 | 20 | 1% |
| `grep` | 16,973 | 484 | 46 | 2.9% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,567 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,166 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,070 | 17 | 14 | 0.8% |
| `load_skill` | 2,026 | 23 | 3 | 1.1% |
| `get_pr` | 1,803 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,660 | 132 | 5 | 8% |
| `get_check_runs` | 1,605 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,242 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,049 | 6 | 0 | 0.6% |
| `write` | 1,029 | 16 | 0 | 1.6% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 772 | 9 | 0 | 1.2% |
| `search_issues` | 702 | 1 | 3 | 0.1% |
| `merge_pr` | 621 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 589 | 74 | 9 | 12.6% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 431 | 20 | 1 | 4.6% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 10 | 3 | 3.3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 141 | 0 | 0 | 0% |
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
| `get_issue_family` | 22 | 0 | 0 | 0% |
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
| `other` | 33,844 | 73.2% |
| `edit` | 5,263 | 11.4% |
| `search` | 3,527 | 7.6% |
| `open` | 2,138 | 4.6% |
| `verify` | 1,492 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 941 | 42.1% |
| `conventions` | 890 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `testing` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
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

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 1698 |
| Atomaton Check | `run list` | 625 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 438 |
| Atomaton Check | `api graphql` | 140 |
| Atomaton Check | `api repos/:repo/issues/:n` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 88 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `pr list` | 24 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `pr view` | 8 |
| Atomaton Check | `api rate_limit` | 4 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `api user` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| Atomaton Check | `release download` | 4 |
| Atomaton Check | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1036 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 319 |
| Atomaton Runner | `api graphql` | 139 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 111 |
| Atomaton Runner | `run list` | 109 |
| Atomaton Runner | `pr view` | 75 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 30 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 18 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 17 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `pr list` | 10 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...4d8a11544bb89366aa065780c85936e968ea80de` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `label create` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...1e1b2f06b9fda2bc16017b5c324d42671707c5fc` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2299` | 1 |
| Atomaton Runner | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2299/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/b63fbe363e0db491a3555885906e24f8ad479532/check-runs` | 1 |
| Atomaton Runner | `issue view` | 1 |
| **Atomaton Patrol** | (all) | 575 |
| Atomaton Patrol | `api graphql` | 190 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 186 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 58 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 35 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 11 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...6d754f76ed89834881ca68b3eef66b4866007f3e` | 1 |
| **Atomaton Validate PR** | (all) | 238 |
| Atomaton Validate PR | `api graphql` | 38 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 19 |
| Atomaton Validate PR | `pr view` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 8 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton PR Closed** | (all) | 54 |
| Atomaton PR Closed | `api graphql` | 37 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/f78bbd6165ae322d7a2508b3094be6bf55b90faa...9521b6295525bdf359777dc50960a7bc266be39c` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 3608 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 62 | 5318 | 708 | Atomaton Validate PR: 400, Atomaton Manual Comment: 351, Atomaton Check: 2177, Atomaton Patrol: 910, Atomaton Runner: 1475, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 48 | 5737 | 693 | Atomaton Validate PR: 363, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 58, Atomaton Check: 2975, Atomaton Runner: 1314, Atomaton Patrol: 1023, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 8 | 429 | 78 | Atomaton Validate PR: 43, Atomaton PR Closed: 54, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Runner: 281, Atomaton New Release: 2, Atomaton Patrol: 44 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51602223533#1** |  |  | 171 | 30 | -610 | -314 |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 56 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 51602223533 | Atomaton Runner / run | `run list` | 19 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51602223533 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 3 |  |  |  |
| 51602223533 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/compare/main...db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/commits/515ca3a38f2f23e2e123f3b608348b08ee4b9bdc/check-runs` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51602223533 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51606171509#1** |  |  | 7 | 1 |  |  |
| 51606171509 | Atomaton Validate PR / validate | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 2 |  |  |  |
| 51606171509 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51606171509 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51606171509 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51606171509 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51606171509 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51606128878#1** |  |  | 7 | 1 |  |  |
| 51606128878 | Atomaton Validate PR / validate | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 2 |  |  |  |
| 51606128878 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51606128878 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51606128878 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51606128878 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51606128878 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51606576102#1** |  |  | 39 | 9 |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 2 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51606576102 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51606535774#1** |  |  | 7 | 1 |  |  |
| 51606535774 | Atomaton Validate PR / validate | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 2 |  |  |  |
| 51606535774 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51606535774 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51606535774 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51606535774 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51606535774 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51605608504#1** |  |  | 84 | 16 | 37 | 48 |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 10 |  |  |  |
| 51605608504 | Atomaton Runner / run | `run list` | 10 |  |  |  |
| 51605608504 | Atomaton Runner / run | `pr view` | 7 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 3 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51605608504 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/compare/main...db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51605608504 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51607632212#1** |  |  | 8 | 1 |  |  |
| 51607632212 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 2 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51607632212 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51601010075#1** |  |  | 195 | 30 | -396 | -204 |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 91 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51601010075 | Atomaton Runner / run | `run list` | 19 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51601010075 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 3 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51601010075 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/compare/main...1e1b2f06b9fda2bc16017b5c324d42671707c5fc` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/commits/1dc5f20135d5c1acb02be0a8917ff20f42dc3845/check-runs` | 1 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51601010075 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51601010075 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51607841363#1** |  |  | 7 | 1 |  |  |
| 51607841363 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 2 |  |  |  |
| 51607841363 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51607841363 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51607841363 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51607841363 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51607841363 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51608034897#1** |  |  | 413 | 0 |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51608034897 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51608034897 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51608034897 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51608034897 | Atomaton Check / signal-validation | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 1 |  |  |  |
| 51608034897 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51608034897 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51608034897 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51608034897 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51608254762#1** |  |  | 43 | 9 |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 2 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51608254762 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51606981070#1** |  |  | 147 | 32 | 58 | 32 |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51606981070 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51606981070 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 6 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/compare/main...4d8a11544bb89366aa065780c85936e968ea80de` | 4 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51606981070 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51606981070 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51606981070 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51609836545#1** |  |  | 43 | 9 |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 2 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51609836545 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51608669487#1** |  |  | 148 | 33 | 42 | 23 |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51608669487 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51608669487 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/commits/db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9/check-runs` | 5 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/compare/main...db8b6780bfdf8b1b55d0696a22c4f5d4f81a35e9` | 3 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2299` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2299/check-runs` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51608669487 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51610479312#1** |  |  | 54 | 2 |  |  |
| 51610479312 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51610479312 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6d754f76ed89834881ca68b3eef66b4866007f3e/check-runs` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 36 |  |  |  |
| 51610479312 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51610479312 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51610479312 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51610479312 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| **51610481543#1** |  |  | 1 | 0 |  |  |
| 51610481543 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51610527047#1** |  |  | 4 | 0 |  |  |
| 51610527047 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/f78bbd6165ae322d7a2508b3094be6bf55b90faa...9521b6295525bdf359777dc50960a7bc266be39c` | 1 |  |  |  |
| 51610527047 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51610527047 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51610527047 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51610225958#1** |  |  | 133 | 34 | 45 | 48 |
| 51610225958 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51610225958 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51610225958 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/commits/1e1b2f06b9fda2bc16017b5c324d42671707c5fc/check-runs` | 5 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/compare/main...1e1b2f06b9fda2bc16017b5c324d42671707c5fc` | 3 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51610225958 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51610225958 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51610225958 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51611603028#1** |  |  | 2 | 0 |  |  |
| 51611603028 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51611603028 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51611607988#1** |  |  | 44 | 0 | 43 | 10 |
| 51611607988 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51611607988 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51611607988 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 34 |  |  |  |
| 51611607988 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51611607988 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51611607988 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51611607988 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
