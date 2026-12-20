# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,368 | 1.5% | 40 | 4,391 | 8 | 7.2 |
| Last 30 days | 3,371 | 3.9% | 108 | 5,108 | 10 | 10.1 |
| Last year | 4,154 | 4.5% | 149 | 10,246 | 11 | 11.5 |
| All time | 4,154 | 4.5% | 149 | 10,246 | 11 | 11.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,965 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

622 sessions.

**Ran to an end without a report:** 122 of 616 sessions whose last run the core recorded as `completed` — 19.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**647,282,165 tokens** over 706 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 689 of 706 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 302,751 | 2,488,491 | 8,203,790 | 30,306,423 | 647,282,165 |
| messages per session | 47 | 191 | 324 | 523 | 46,951 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 214 | 34.4% |
| `reviewer` | 209 | 33.6% |
| `atomaton` | 135 | 21.7% |
| `architect` | 58 | 9.3% |
| `designer` | 6 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,209 | 297 | 145 | 3.2% |
| `read` | 3,767 | 83 | 6 | 2.2% |
| `grep` | 2,092 | 107 | 4 | 5.1% |
| `edit` | 1,120 | 33 | 1 | 2.9% |
| `commit_and_push` | 363 | 28 | 2 | 7.7% |
| `check_merge_readiness` | 352 | 1 | 0 | 0.3% |
| `create_pr` | 352 | 90 | 2 | 25.6% |
| `fetch` | 352 | 30 | 1 | 8.5% |
| `load_skill` | 309 | 1 | 2 | 0.3% |
| `write` | 280 | 2 | 0 | 0.7% |
| `get_pr` | 259 | 5 | 2 | 1.9% |
| `get_issue_comments` | 242 | 2 | 1 | 0.8% |
| `get_issue` | 228 | 0 | 0 | 0% |
| `get_check_runs` | 217 | 6 | 0 | 2.8% |
| `request_close_issue` | 210 | 0 | 0 | 0% |
| `merge_pr` | 172 | 1 | 0 | 0.6% |
| `get_pr_diff` | 158 | 1 | 0 | 0.6% |
| `search_code` | 138 | 0 | 0 | 0% |
| `get_branch` | 135 | 1 | 0 | 0.7% |
| `glob` | 130 | 1 | 0 | 0.8% |
| `create_sub_issue` | 120 | 3 | 2 | 2.5% |
| `search_issues` | 113 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `update_pr` | 83 | 8 | 0 | 9.6% |
| `launch_sub_agent` | 81 | 6 | 0 | 7.4% |
| `list` | 77 | 1 | 0 | 1.3% |
| `get_pr_reviews` | 74 | 1 | 0 | 1.4% |
| `delegate` | 67 | 2 | 0 | 3% |
| `get_job_log` | 58 | 4 | 1 | 6.9% |
| `list_workflow_runs` | 53 | 0 | 0 | 0% |
| `get_workflow_run` | 50 | 0 | 2 | 0% |
| `delegate_readonly_large` | 48 | 0 | 0 | 0% |
| `merge_base_into_branch` | 44 | 9 | 3 | 20.5% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `list_pr_review_comments` | 33 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,517 | 70.8% |
| `edit` | 1,294 | 14.1% |
| `search` | 681 | 7.4% |
| `open` | 485 | 5.3% |
| `verify` | 232 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 162 | 52.4% |
| `japanese` | 124 | 40.1% |
| `invariant-shape` | 8 | 2.6% |
| `reference-repos` | 4 | 1.3% |
| `web-search` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

1,507 sessions.

**Ran to an end without a report:** 388 of 1,467 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,436,410,518 tokens** over 1,561 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,544 of 1,561 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 697,907 | 3,615,800 | 11,424,370 | 35,882,108 | 2,436,410,518 |
| messages per session | 87 | 232 | 343 | 598 | 164,185 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 543 | 36% |
| `engineer` | 502 | 33.3% |
| `atomaton` | 389 | 25.8% |
| `architect` | 65 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,161 | 754 | 469 | 2.4% |
| `read` | 19,008 | 195 | 17 | 1% |
| `grep` | 9,684 | 188 | 22 | 1.9% |
| `edit` | 5,461 | 137 | 1 | 2.5% |
| `load_skill` | 1,377 | 1 | 2 | 0.1% |
| `fetch` | 1,364 | 97 | 1 | 7.1% |
| `get_check_runs` | 1,080 | 39 | 0 | 3.6% |
| `get_pr` | 1,077 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,076 | 3 | 2 | 0.3% |
| `check_merge_readiness` | 1,045 | 10 | 0 | 1% |
| `commit_and_push` | 953 | 63 | 2 | 6.6% |
| `get_issue` | 914 | 1 | 2 | 0.1% |
| `create_pr` | 769 | 134 | 2 | 17.4% |
| `write` | 714 | 10 | 0 | 1.4% |
| `get_branch` | 619 | 5 | 0 | 0.8% |
| `list` | 608 | 4 | 0 | 0.7% |
| `glob` | 574 | 1 | 1 | 0.2% |
| `get_pr_diff` | 561 | 1 | 0 | 0.2% |
| `request_close_issue` | 505 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 453 | 3 | 0 | 0.7% |
| `search_code` | 362 | 0 | 2 | 0% |
| `search_issues` | 352 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 240 | 20 | 0 | 8.3% |
| `create_sub_issue` | 236 | 8 | 2 | 3.4% |
| `launch_sub_agent` | 145 | 6 | 0 | 4.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 127 | 0 | 4 | 0% |
| `merge_base_into_branch` | 114 | 13 | 3 | 11.4% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 110 | 3 | 0 | 2.7% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `delegate_readonly_large` | 65 | 0 | 0 | 0% |
| `get_job_log` | 58 | 4 | 1 | 6.9% |
| `delegate_large` | 57 | 3 | 0 | 5.3% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `list_workflow_runs` | 53 | 0 | 0 | 0% |
| `get_workflow_run` | 50 | 0 | 2 | 0% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,648 | 72.7% |
| `edit` | 3,423 | 11% |
| `search` | 2,684 | 8.6% |
| `open` | 1,317 | 4.2% |
| `verify` | 1,089 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 727 | 52.8% |
| `japanese` | 579 | 42% |
| `invariant-shape` | 18 | 1.3% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,809 sessions.

**Ran to an end without a report:** 443 of 1,756 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,548,032,615 tokens** over 1,953 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,934 of 1,953 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 805,996 | 4,146,235 | 13,863,651 | 73,718,100 | 3,548,032,615 |
| messages per session | 96 | 250 | 408 | 731 | 215,744 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 667 | 36.9% |
| `engineer` | 599 | 33.1% |
| `atomaton` | 469 | 25.9% |
| `architect` | 66 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,437 | 922 | 590 | 2.3% |
| `read` | 25,170 | 227 | 17 | 0.9% |
| `grep` | 14,469 | 300 | 42 | 2.1% |
| `edit` | 7,621 | 172 | 1 | 2.3% |
| `fetch` | 2,406 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,461 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,431 | 3 | 12 | 0.2% |
| `get_pr` | 1,427 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,419 | 52 | 0 | 3.7% |
| `get_issue` | 1,278 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,252 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,149 | 72 | 2 | 6.3% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 939 | 189 | 2 | 20.1% |
| `write` | 913 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 824 | 5 | 0 | 0.6% |
| `get_pr_diff` | 700 | 4 | 0 | 0.6% |
| `request_close_issue` | 608 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 518 | 3 | 0 | 0.6% |
| `search_issues` | 484 | 1 | 3 | 0.2% |
| `search_code` | 414 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 258 | 8 | 2 | 3.1% |
| `update_pr` | 240 | 20 | 0 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 194 | 0 | 4 | 0% |
| `launch_sub_agent` | 171 | 8 | 0 | 4.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 139 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 118 | 0 | 0 | 0% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `create_root_issue` | 88 | 2 | 0 | 2.3% |
| `delegate_readonly_large` | 72 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `get_job_log` | 58 | 4 | 1 | 6.9% |
| `list_workflow_runs` | 53 | 0 | 0 | 0% |
| `get_workflow_run` | 50 | 0 | 2 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,261 | 74.2% |
| `edit` | 4,055 | 10.3% |
| `search` | 3,211 | 8.1% |
| `open` | 1,580 | 4% |
| `verify` | 1,330 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 727 | 43.5% |
| `japanese` | 579 | 34.6% |
| `project/conventions` | 241 | 14.4% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,926 sessions.

**Ran to an end without a report:** 443 of 1,756 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,548,032,615 tokens** over 1,953 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,934 of 1,953 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 805,996 | 4,146,235 | 13,863,651 | 73,718,100 | 3,548,032,615 |
| messages per session | 88 | 244 | 403 | 731 | 216,232 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 682 | 35.4% |
| `reviewer` | 676 | 35.1% |
| `atomaton` | 493 | 25.6% |
| `architect` | 66 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,437 | 922 | 590 | 2.3% |
| `read` | 25,170 | 227 | 17 | 0.9% |
| `grep` | 14,469 | 300 | 42 | 2.1% |
| `edit` | 7,621 | 172 | 1 | 2.3% |
| `fetch` | 2,406 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,461 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,431 | 3 | 12 | 0.2% |
| `get_pr` | 1,427 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,419 | 52 | 0 | 3.7% |
| `get_issue` | 1,278 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,252 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,149 | 72 | 2 | 6.3% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 939 | 189 | 2 | 20.1% |
| `write` | 913 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 824 | 5 | 0 | 0.6% |
| `get_pr_diff` | 700 | 4 | 0 | 0.6% |
| `request_close_issue` | 608 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 518 | 3 | 0 | 0.6% |
| `search_issues` | 484 | 1 | 3 | 0.2% |
| `search_code` | 414 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 258 | 8 | 2 | 3.1% |
| `update_pr` | 240 | 20 | 0 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 194 | 0 | 4 | 0% |
| `launch_sub_agent` | 171 | 8 | 0 | 4.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 139 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 118 | 0 | 0 | 0% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `create_root_issue` | 88 | 2 | 0 | 2.3% |
| `delegate_readonly_large` | 72 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `get_job_log` | 58 | 4 | 1 | 6.9% |
| `list_workflow_runs` | 53 | 0 | 0 | 0% |
| `get_workflow_run` | 50 | 0 | 2 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,261 | 74.2% |
| `edit` | 4,055 | 10.3% |
| `search` | 3,211 | 8.1% |
| `open` | 1,580 | 4% |
| `verify` | 1,330 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 727 | 43.5% |
| `japanese` | 579 | 34.6% |
| `project/conventions` | 241 | 14.4% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-20 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-20 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-20 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
