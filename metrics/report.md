# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,278 | 2.3% | 45 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,871 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,705 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,705 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,469 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 18 |

## Last 7 days

840 sessions.

**Ran to an end without a report:** 195 of 827 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**753,641,389 tokens** over 1,253 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,231 of 1,253 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 360,009 | 1,338,740 | 3,600,761 | 9,592,390 | 753,641,389 |
| messages per session | 52 | 147 | 279 | 345 | 58,592 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 284 | 33.8% |
| `reviewer` | 284 | 33.8% |
| `atomaton` | 203 | 24.2% |
| `architect` | 69 | 8.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,733 | 339 | 119 | 4.4% |
| `read` | 4,252 | 103 | 3 | 2.4% |
| `grep` | 2,766 | 223 | 7 | 8.1% |
| `check_merge_readiness` | 905 | 43 | 1 | 4.8% |
| `edit` | 717 | 17 | 0 | 2.4% |
| `get_issue_comments` | 603 | 17 | 1 | 2.8% |
| `commit_and_push` | 586 | 65 | 1 | 11.1% |
| `load_skill` | 555 | 14 | 1 | 2.5% |
| `create_pr` | 474 | 133 | 2 | 28.1% |
| `merge_base_into_branch` | 405 | 68 | 9 | 16.8% |
| `get_issue` | 392 | 4 | 0 | 1% |
| `list_workflow_runs` | 374 | 19 | 0 | 5.1% |
| `get_pr` | 345 | 8 | 1 | 2.3% |
| `get_pr_diff` | 324 | 2 | 0 | 0.6% |
| `search_issues` | 278 | 0 | 0 | 0% |
| `get_workflow_run` | 249 | 9 | 3 | 3.6% |
| `request_close_issue` | 248 | 4 | 0 | 1.6% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `get_check_runs` | 198 | 12 | 0 | 6.1% |
| `merge_pr` | 194 | 2 | 0 | 1% |
| `fetch` | 174 | 7 | 0 | 4% |
| `get_branch` | 172 | 5 | 1 | 2.9% |
| `write` | 152 | 3 | 0 | 2% |
| `update_pr` | 150 | 6 | 0 | 4% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 81 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 24 | 3 | 0 | 12.5% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 5 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,251 | 67.9% |
| `edit` | 1,280 | 16.6% |
| `open` | 604 | 7.8% |
| `search` | 399 | 5.2% |
| `verify` | 199 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 351 | 63.2% |
| `conventions` | 173 | 31.2% |
| `invariant-shape` | 22 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,985 sessions.

**Ran to an end without a report:** 522 of 1,933 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,008,200,758 tokens** over 2,399 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,375 of 2,399 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 577,447 | 2,873,141 | 9,337,047 | 35,882,108 | 3,008,200,758 |
| messages per session | 82 | 222 | 340 | 598 | 204,356 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 703 | 35.4% |
| `engineer` | 669 | 33.7% |
| `atomaton` | 519 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,329 | 986 | 550 | 2.7% |
| `read` | 21,860 | 248 | 20 | 1.1% |
| `grep` | 11,414 | 330 | 26 | 2.9% |
| `edit` | 5,837 | 141 | 1 | 2.4% |
| `load_skill` | 1,815 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,761 | 53 | 1 | 3% |
| `get_issue_comments` | 1,620 | 18 | 3 | 1.1% |
| `fetch` | 1,487 | 103 | 1 | 6.9% |
| `commit_and_push` | 1,365 | 122 | 2 | 8.9% |
| `get_pr` | 1,346 | 14 | 4 | 1% |
| `get_issue` | 1,235 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,225 | 51 | 0 | 4.2% |
| `create_pr` | 1,023 | 196 | 3 | 19.2% |
| `get_pr_diff` | 837 | 3 | 0 | 0.4% |
| `write` | 814 | 13 | 0 | 1.6% |
| `get_branch` | 745 | 9 | 1 | 1.2% |
| `request_close_issue` | 633 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 548 | 1 | 0 | 0.2% |
| `merge_pr` | 535 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 498 | 80 | 9 | 16.1% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 376 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 374 | 19 | 0 | 5.1% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 249 | 9 | 3 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 105 | 0 | 0 | 0% |
| `sync_branch` | 68 | 22 | 0 | 32.4% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,128 | 71.9% |
| `edit` | 4,269 | 11.8% |
| `search` | 2,942 | 8.1% |
| `open` | 1,777 | 4.9% |
| `verify` | 1,213 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 880 | 48.5% |
| `conventions` | 856 | 47.2% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,308 sessions.

**Ran to an end without a report:** 584 of 2,243 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,142,645,850 tokens** over 2,808 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,782 of 2,808 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,293,566 | 11,486,057 | 73,718,100 | 4,142,645,850 |
| messages per session | 88 | 235 | 398 | 731 | 257,917 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 838 | 36.3% |
| `engineer` | 776 | 33.6% |
| `atomaton` | 599 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,906 | 1,158 | 673 | 2.6% |
| `read` | 28,352 | 282 | 20 | 1% |
| `grep` | 16,395 | 442 | 46 | 2.7% |
| `edit` | 8,070 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `check_merge_readiness` | 1,983 | 53 | 1 | 2.7% |
| `get_issue_comments` | 1,982 | 18 | 13 | 0.9% |
| `load_skill` | 1,916 | 24 | 3 | 1.3% |
| `get_pr` | 1,711 | 23 | 4 | 1.3% |
| `get_issue` | 1,602 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,580 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,573 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,205 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 980 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 958 | 9 | 1 | 0.9% |
| `request_close_issue` | 745 | 9 | 0 | 1.2% |
| `search_issues` | 682 | 1 | 3 | 0.1% |
| `merge_pr` | 606 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 503 | 80 | 9 | 15.9% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 376 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 374 | 19 | 0 | 5.1% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 249 | 9 | 3 | 3.6% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `get_issue_family` | 5 | 0 | 0 | 0% |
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
| `other` | 32,975 | 73.4% |
| `edit` | 4,942 | 11% |
| `search` | 3,479 | 7.7% |
| `open` | 2,050 | 4.6% |
| `verify` | 1,460 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 880 | 41.4% |
| `conventions` | 856 | 40.3% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,436 sessions.

**Ran to an end without a report:** 584 of 2,243 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 128 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,142,645,850 tokens** over 2,808 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,782 of 2,808 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,293,566 | 11,486,057 | 73,718,100 | 4,142,645,850 |
| messages per session | 83 | 232 | 397 | 731 | 258,478 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 868 | 35.6% |
| `reviewer` | 849 | 34.9% |
| `atomaton` | 623 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,906 | 1,158 | 673 | 2.6% |
| `read` | 28,352 | 282 | 20 | 1% |
| `grep` | 16,395 | 442 | 46 | 2.7% |
| `edit` | 8,070 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `check_merge_readiness` | 1,983 | 53 | 1 | 2.7% |
| `get_issue_comments` | 1,982 | 18 | 13 | 0.9% |
| `load_skill` | 1,916 | 24 | 3 | 1.3% |
| `get_pr` | 1,711 | 23 | 4 | 1.3% |
| `get_issue` | 1,602 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,580 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,573 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,205 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 980 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 958 | 9 | 1 | 0.9% |
| `request_close_issue` | 745 | 9 | 0 | 1.2% |
| `search_issues` | 682 | 1 | 3 | 0.1% |
| `merge_pr` | 606 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 503 | 80 | 9 | 15.9% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 376 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 374 | 19 | 0 | 5.1% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 249 | 9 | 3 | 3.6% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `get_issue_family` | 5 | 0 | 0 | 0% |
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
| `other` | 32,975 | 73.4% |
| `edit` | 4,942 | 11% |
| `search` | 3,479 | 7.7% |
| `open` | 2,050 | 4.6% |
| `verify` | 1,460 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 880 | 41.4% |
| `conventions` | 856 | 40.3% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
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
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 4131 |
| Atomaton Check | `run list` | 1482 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1025 |
| Atomaton Check | `api graphql` | 391 |
| Atomaton Check | `api repos/:repo/issues/:n` | 252 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 216 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 86 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `workflow run` | 30 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `pr view` | 19 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `api rate_limit` | 9 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Check | `release download` | 9 |
| Atomaton Check | `api user` | 6 |
| Atomaton Check | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2204 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 680 |
| Atomaton Runner | `api graphql` | 296 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 242 |
| Atomaton Runner | `run list` | 193 |
| Atomaton Runner | `pr view` | 163 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 56 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 50 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 44 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 43 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 42 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 37 |
| Atomaton Runner | `api rate_limit` | 30 |
| Atomaton Runner | `pr list` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 20 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 11 |
| Atomaton Runner | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 8 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 7 |
| Atomaton Runner | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3527dd84b7139d531f83ada113b3db9249b51db5` | 4 |
| Atomaton Runner | `pr edit` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...02998bb81e9e415666fa92cdba2e0b662027ba70` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...f33464268e16a5671f73fc927b1c4b85a8704abb` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eba3dd183a5a740ec36d62d02724dd31616a5590` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d260d9fbc2821add3bd940560025ba5dd633f921/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...ad4c5795017fe88cb2c1ea48accc48dde2edefdd` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...d139f334d21497dec72760171760ca9676f4e76a` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| **Atomaton Patrol** | (all) | 2007 |
| Atomaton Patrol | `api graphql` | 770 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 701 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 155 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 137 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 103 |
| Atomaton Patrol | `pr view` | 30 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 15 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| **Atomaton Validate PR** | (all) | 496 |
| Atomaton Validate PR | `pr view` | 68 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 65 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 39 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 39 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Validate PR | `release download` | 16 |
| Atomaton Validate PR | `workflow run` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 370 |
| Atomaton Manual Comment | `api graphql` | 104 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 101 |
| Atomaton Manual Comment | `run list` | 55 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton PR Closed** | (all) | 97 |
| Atomaton PR Closed | `api graphql` | 46 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `run list` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 28 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...75e95516ae5892be371144d39439a2f11c18a4dd` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/75e95516ae5892be371144d39439a2f11c18a4dd...f711218a252f8c98cde970ffdf77da4bc9a23076` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/f711218a252f8c98cde970ffdf77da4bc9a23076...aaf476e394188926816f5b58ae77dd021d7828a6` | 1 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 9349 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 47 | 6455 | 635 | Atomaton Validate PR: 322, Atomaton PR Closed: 90, Atomaton Check: 3284, Atomaton Deploy: 7, Atomaton Runner: 1755, Atomaton Deploy Entry: 2, Atomaton Patrol: 971, Atomaton Manual Comment: 22, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51481258374#1** |  |  | 426 | 0 |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 107 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51481258374 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51481258374 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51481258374 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51481258374 | Atomaton Check / signal-validation | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 1 |  |  |  |
| 51481258374 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51481258374 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51481258374 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51481258374 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51481210087#1** |  |  | 8 | 1 |  |  |
| 51481210087 | Atomaton Validate PR / validate | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 2 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51481210087 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51481461909#1** |  |  | 411 | 0 |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51481461909 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51481461909 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51481461909 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51481461909 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51481549648#1** |  |  | 424 | 0 |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 104 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51481549648 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51481549648 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51481549648 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51481549648 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51481679442#1** |  |  | 17 | 2 |  |  |
| 51481679442 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51481679442 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51481304360#1** |  |  | 119 | 26 | 38 | 15 |
| 51481304360 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51481304360 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51481304360 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 4 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51481304360 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51479909444#1** |  |  | 123 | 25 | -906 | -486 |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 51479909444 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51479909444 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 3 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51479909444 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/compare/main...eba3dd183a5a740ec36d62d02724dd31616a5590` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51479909444 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51482329115#1** |  |  | 0 | 0 |  |  |
| **51482378456#1** |  |  | 7 | 1 |  |  |
| 51482378456 | Atomaton Validate PR / validate | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 2 |  |  |  |
| 51482378456 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51482378456 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51482378456 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51482378456 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51482378456 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51482994222#1** |  |  | 13 | 1 |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51482994222 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51482928159#1** |  |  | 18 | 3 |  |  |
| 51482928159 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 2 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51482928159 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51483002406#1** |  |  | 19 | 3 |  |  |
| 51483002406 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 2 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51483002406 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51483024155#1** |  |  | 36 | 7 |  |  |
| 51483024155 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 2 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51483024155 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51483057359#1** |  |  | 23 | 6 |  |  |
| 51483057359 | Atomaton Validate PR / machinery | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51483057359 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51475246345#1** |  |  | 262 | 25 | -383 | -156 |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 125 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51475246345 | Atomaton Runner / run | `pr view` | 18 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51475246345 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 7 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 5 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/compare/main...3527dd84b7139d531f83ada113b3db9249b51db5` | 4 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 3 |  |  |  |
| 51475246345 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51475246345 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 1 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/compare/main...d139f334d21497dec72760171760ca9676f4e76a` | 1 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51475246345 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51475246345 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51475246345 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51483958182#1** |  |  | 60 | 6 |  |  |
| 51483958182 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51483958182 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 31 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `run list` | 4 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51483958182 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| **51483959688#1** |  |  | 1 | 0 |  |  |
| 51483959688 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51483990351#1** |  |  | 3 | 0 |  |  |
| 51483990351 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/f711218a252f8c98cde970ffdf77da4bc9a23076...aaf476e394188926816f5b58ae77dd021d7828a6` | 1 |  |  |  |
| 51483990351 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51483990351 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51484028118#1** |  |  | 9 | 1 |  |  |
| 51484028118 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51484028118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51484028118 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51484028118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51484028118 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51484037400#1** |  |  | 56 | 0 | 63 | 20 |
| 51484037400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 48 |  |  |  |
| 51484037400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51484037400 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51484037400 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
