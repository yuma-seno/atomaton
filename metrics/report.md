# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,599 | 0.5% | 36 | 4,391 | 6 | 7.3 |
| Last 30 days | 3,808 | 3.4% | 92 | 5,108 | 9 | 10.0 |
| Last year | 4,599 | 4.1% | 126 | 10,246 | 10 | 11.2 |
| All time | 4,599 | 4.1% | 126 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,410 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

696 sessions.

**Ran to an end without a report:** 148 of 695 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**568,899,699 tokens** over 893 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 872 of 893 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 267,553 | 1,448,792 | 6,215,889 | 11,424,370 | 568,899,699 |
| messages per session | 42 | 134 | 294 | 345 | 41,351 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 238 | 34.2% |
| `engineer` | 230 | 33% |
| `atomaton` | 160 | 23% |
| `architect` | 62 | 8.9% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,516 | 259 | 122 | 4% |
| `read` | 2,972 | 93 | 5 | 3.1% |
| `grep` | 1,800 | 131 | 5 | 7.3% |
| `edit` | 1,003 | 22 | 1 | 2.2% |
| `check_merge_readiness` | 434 | 6 | 1 | 1.4% |
| `create_pr` | 408 | 124 | 3 | 30.4% |
| `commit_and_push` | 392 | 24 | 2 | 6.1% |
| `load_skill` | 252 | 3 | 2 | 1.2% |
| `request_close_issue` | 241 | 3 | 0 | 1.2% |
| `get_pr` | 217 | 6 | 2 | 2.8% |
| `get_issue` | 202 | 2 | 1 | 1% |
| `merge_pr` | 196 | 1 | 0 | 0.5% |
| `get_issue_comments` | 185 | 4 | 2 | 2.2% |
| `fetch` | 183 | 8 | 0 | 4.4% |
| `write` | 179 | 4 | 0 | 2.2% |
| `get_check_runs` | 174 | 6 | 0 | 3.4% |
| `create_sub_issue` | 153 | 5 | 2 | 3.3% |
| `search_code` | 144 | 0 | 0 | 0% |
| `get_pr_diff` | 140 | 0 | 0 | 0% |
| `get_branch` | 130 | 3 | 0 | 2.3% |
| `render` | 112 | 1 | 0 | 0.9% |
| `merge_base_into_branch` | 109 | 29 | 7 | 26.6% |
| `search_issues` | 107 | 1 | 0 | 0.9% |
| `glob` | 103 | 2 | 0 | 1.9% |
| `launch_sub_agent` | 101 | 6 | 1 | 5.9% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `update_pr` | 86 | 7 | 0 | 8.1% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `delegate` | 79 | 1 | 0 | 1.3% |
| `list_workflow_runs` | 78 | 0 | 0 | 0% |
| `list` | 66 | 0 | 0 | 0% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `get_pr_reviews` | 40 | 1 | 0 | 2.5% |
| `delegate_large` | 36 | 1 | 0 | 2.8% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 20 | 10 | 0 | 50% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `publish_draft` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `list_pr_review_comments` | 11 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,610 | 70.7% |
| `edit` | 1,020 | 15.7% |
| `search` | 396 | 6.1% |
| `open` | 329 | 5% |
| `verify` | 161 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 130 | 51.6% |
| `japanese` | 101 | 40.1% |
| `invariant-shape` | 7 | 2.8% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,676 sessions.

**Ran to an end without a report:** 447 of 1,636 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,599,766,108 tokens** over 1,841 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,820 of 1,841 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 590,790 | 3,321,757 | 10,570,996 | 35,882,108 | 2,599,766,108 |
| messages per session | 80 | 227 | 343 | 598 | 173,026 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 601 | 35.9% |
| `engineer` | 563 | 33.6% |
| `atomaton` | 433 | 25.8% |
| `architect` | 71 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,317 | 802 | 492 | 2.5% |
| `read` | 19,474 | 220 | 19 | 1.1% |
| `grep` | 9,978 | 223 | 24 | 2.2% |
| `edit` | 5,736 | 140 | 1 | 2.4% |
| `load_skill` | 1,402 | 3 | 2 | 0.2% |
| `fetch` | 1,359 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,185 | 16 | 1 | 1.4% |
| `get_pr` | 1,123 | 10 | 4 | 0.9% |
| `get_issue_comments` | 1,103 | 5 | 3 | 0.5% |
| `get_check_runs` | 1,100 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,068 | 74 | 2 | 6.9% |
| `get_issue` | 952 | 3 | 3 | 0.3% |
| `create_pr` | 871 | 168 | 3 | 19.3% |
| `write` | 737 | 12 | 0 | 1.6% |
| `get_branch` | 644 | 7 | 0 | 1.1% |
| `list` | 605 | 4 | 0 | 0.7% |
| `get_pr_diff` | 593 | 1 | 0 | 0.2% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `request_close_issue` | 564 | 7 | 0 | 1.2% |
| `merge_pr` | 501 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 389 | 0 | 2 | 0% |
| `search_issues` | 360 | 1 | 0 | 0.3% |
| `create_sub_issue` | 285 | 10 | 2 | 3.5% |
| `update_pr` | 268 | 21 | 0 | 7.8% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 181 | 33 | 7 | 18.2% |
| `launch_sub_agent` | 175 | 7 | 1 | 4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 131 | 0 | 4 | 0% |
| `delegate` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `delegate_readonly` | 93 | 0 | 0 | 0% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `list_workflow_runs` | 78 | 0 | 0 | 0% |
| `delegate_readonly_large` | 73 | 0 | 0 | 0% |
| `delegate_large` | 63 | 3 | 0 | 4.8% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,501 | 72.7% |
| `edit` | 3,605 | 11.2% |
| `search` | 2,734 | 8.5% |
| `open` | 1,358 | 4.2% |
| `verify` | 1,119 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 744 | 53.1% |
| `japanese` | 587 | 41.9% |
| `invariant-shape` | 20 | 1.4% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 14 | 1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,980 sessions.

**Ran to an end without a report:** 502 of 1,927 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,719,259,392 tokens** over 2,236 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,213 of 2,236 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 684,768 | 3,801,367 | 12,578,255 | 73,718,100 | 3,719,259,392 |
| messages per session | 88 | 242 | 403 | 731 | 224,948 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 727 | 36.7% |
| `engineer` | 660 | 33.3% |
| `atomaton` | 513 | 25.9% |
| `architect` | 72 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,593 | 970 | 613 | 2.4% |
| `read` | 25,758 | 253 | 19 | 1% |
| `grep` | 14,834 | 335 | 44 | 2.3% |
| `edit` | 7,896 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,489 | 12 | 2 | 0.8% |
| `get_pr` | 1,474 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,459 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,443 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,394 | 16 | 1 | 1.1% |
| `get_issue` | 1,316 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,264 | 83 | 2 | 6.6% |
| `create_pr` | 1,041 | 223 | 3 | 21.4% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 936 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 852 | 7 | 0 | 0.8% |
| `get_pr_diff` | 733 | 4 | 0 | 0.5% |
| `request_close_issue` | 667 | 8 | 0 | 1.2% |
| `merge_pr` | 566 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 492 | 1 | 3 | 0.2% |
| `search_code` | 441 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 307 | 10 | 2 | 3.3% |
| `update_pr` | 268 | 21 | 0 | 7.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 201 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 185 | 33 | 7 | 17.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `delegate` | 158 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `list_workflow_runs` | 78 | 0 | 0 | 0% |
| `delegate_large` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,114 | 74.2% |
| `edit` | 4,237 | 10.4% |
| `search` | 3,261 | 8% |
| `open` | 1,621 | 4% |
| `verify` | 1,360 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 744 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 20 | 1.2% |
| `web-search` | 16 | 0.9% |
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
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

2,099 sessions.

**Ran to an end without a report:** 502 of 1,927 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,719,259,392 tokens** over 2,236 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,213 of 2,236 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 684,768 | 3,801,367 | 12,578,255 | 73,718,100 | 3,719,259,392 |
| messages per session | 82 | 238 | 402 | 731 | 225,448 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 745 | 35.5% |
| `reviewer` | 736 | 35.1% |
| `atomaton` | 537 | 25.6% |
| `architect` | 72 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,593 | 970 | 613 | 2.4% |
| `read` | 25,758 | 253 | 19 | 1% |
| `grep` | 14,834 | 335 | 44 | 2.3% |
| `edit` | 7,896 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,489 | 12 | 2 | 0.8% |
| `get_pr` | 1,474 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,459 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,443 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,394 | 16 | 1 | 1.1% |
| `get_issue` | 1,316 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,264 | 83 | 2 | 6.6% |
| `create_pr` | 1,041 | 223 | 3 | 21.4% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 936 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 852 | 7 | 0 | 0.8% |
| `get_pr_diff` | 733 | 4 | 0 | 0.5% |
| `request_close_issue` | 667 | 8 | 0 | 1.2% |
| `merge_pr` | 566 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 492 | 1 | 3 | 0.2% |
| `search_code` | 441 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 307 | 10 | 2 | 3.3% |
| `update_pr` | 268 | 21 | 0 | 7.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 201 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 185 | 33 | 7 | 17.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `delegate` | 158 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `list_workflow_runs` | 78 | 0 | 0 | 0% |
| `delegate_large` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,114 | 74.2% |
| `edit` | 4,237 | 10.4% |
| `search` | 3,261 | 8% |
| `open` | 1,621 | 4% |
| `verify` | 1,360 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 744 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 20 | 1.2% |
| `web-search` | 16 | 0.9% |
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
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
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
- `screenshot`
- `secrets-in-a-check`
