# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,905 | 1.1% | 42 | 4,724 | 6 | 7.9 |
| Last 30 days | 4,480 | 3% | 94 | 5,108 | 9 | 10.1 |
| Last year | 5,310 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,310 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,105 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

782 sessions.

**Ran to an end without a report:** 174 of 778 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**617,039,446 tokens** over 1,074 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,051 of 1,074 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 328,207 | 1,292,449 | 3,600,761 | 9,592,390 | 617,039,446 |
| messages per session | 48 | 131 | 258 | 345 | 49,365 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 259 | 33.1% |
| `reviewer` | 255 | 32.6% |
| `atomaton` | 198 | 25.3% |
| `architect` | 70 | 9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,595 | 294 | 104 | 4.5% |
| `read` | 3,492 | 99 | 2 | 2.8% |
| `grep` | 2,368 | 201 | 7 | 8.5% |
| `edit` | 704 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 681 | 33 | 1 | 4.8% |
| `commit_and_push` | 509 | 62 | 1 | 12.2% |
| `create_pr` | 445 | 135 | 2 | 30.3% |
| `load_skill` | 438 | 14 | 2 | 3.2% |
| `get_issue_comments` | 418 | 14 | 2 | 3.3% |
| `get_issue` | 305 | 3 | 0 | 1% |
| `merge_base_into_branch` | 293 | 75 | 9 | 25.6% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `get_pr` | 257 | 8 | 2 | 3.1% |
| `search_issues` | 244 | 0 | 0 | 0% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `delegate` | 224 | 1 | 0 | 0.4% |
| `get_pr_diff` | 224 | 2 | 0 | 0.9% |
| `get_workflow_run` | 219 | 6 | 3 | 2.7% |
| `request_close_issue` | 219 | 4 | 0 | 1.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 151 | 8 | 0 | 5.3% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `get_check_runs` | 145 | 11 | 0 | 7.6% |
| `get_branch` | 136 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `glob` | 113 | 3 | 0 | 2.7% |
| `update_pr` | 112 | 6 | 0 | 5.4% |
| `launch_sub_agent` | 100 | 16 | 1 | 16% |
| `create_root_issue` | 73 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 71 | 0 | 0 | 0% |
| `list` | 64 | 3 | 0 | 4.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,563 | 69.2% |
| `edit` | 1,021 | 15.5% |
| `open` | 500 | 7.6% |
| `search` | 356 | 5.4% |
| `verify` | 155 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 265 | 60.5% |
| `conventions` | 149 | 34% |
| `invariant-shape` | 18 | 4.1% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,920 sessions.

**Ran to an end without a report:** 500 of 1,877 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,864,516,534 tokens** over 2,209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,185 of 2,209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,048,366 | 9,427,728 | 35,882,108 | 2,864,516,534 |
| messages per session | 79 | 222 | 340 | 598 | 194,953 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 672 | 35% |
| `engineer` | 644 | 33.5% |
| `atomaton` | 510 | 26.6% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,188 | 941 | 532 | 2.7% |
| `read` | 21,092 | 244 | 19 | 1.2% |
| `grep` | 11,018 | 307 | 26 | 2.8% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,697 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,534 | 43 | 1 | 2.8% |
| `fetch` | 1,469 | 104 | 1 | 7.1% |
| `get_issue_comments` | 1,435 | 15 | 4 | 1% |
| `commit_and_push` | 1,285 | 119 | 2 | 9.3% |
| `get_pr` | 1,258 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,172 | 50 | 0 | 4.3% |
| `get_issue` | 1,150 | 4 | 2 | 0.3% |
| `create_pr` | 990 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 737 | 3 | 0 | 0.4% |
| `get_branch` | 707 | 11 | 0 | 1.6% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 602 | 8 | 0 | 1.3% |
| `merge_pr` | 525 | 4 | 0 | 0.8% |
| `search_issues` | 512 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `merge_base_into_branch` | 386 | 87 | 9 | 22.5% |
| `update_pr` | 337 | 26 | 0 | 7.7% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `delegate` | 287 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `get_workflow_run` | 219 | 6 | 3 | 2.7% |
| `launch_sub_agent` | 201 | 18 | 1 | 9% |
| `list_prs` | 158 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly_large` | 99 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 45 | 2 | 0 | 4.4% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,450 | 72.3% |
| `edit` | 4,001 | 11.4% |
| `search` | 2,899 | 8.2% |
| `open` | 1,671 | 4.7% |
| `verify` | 1,167 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 831 | 49% |
| `japanese` | 793 | 46.7% |
| `invariant-shape` | 34 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `project/conventions` | 1 | 0.1% |

## Last year

2,241 sessions.

**Ran to an end without a report:** 561 of 2,185 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,998,758,999 tokens** over 2,617 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,591 of 2,617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,445,983 | 11,772,980 | 73,718,100 | 3,998,758,999 |
| messages per session | 85 | 236 | 400 | 731 | 248,328 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 806 | 36% |
| `engineer` | 750 | 33.5% |
| `atomaton` | 590 | 26.3% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,718 | 1,113 | 655 | 2.5% |
| `read` | 27,563 | 278 | 19 | 1% |
| `grep` | 15,988 | 419 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,525 | 202 | 1 | 8% |
| `load_skill` | 1,797 | 24 | 3 | 1.3% |
| `get_issue_comments` | 1,796 | 15 | 14 | 0.8% |
| `check_merge_readiness` | 1,755 | 43 | 1 | 2.5% |
| `get_pr` | 1,622 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,515 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,492 | 129 | 2 | 8.6% |
| `create_pr` | 1,171 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 880 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 9 | 0 | 1.3% |
| `search_issues` | 646 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 391 | 87 | 9 | 22.3% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 337 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 316 | 3 | 0 | 0.9% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 219 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 106 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `other` | 32,252 | 73.8% |
| `edit` | 4,672 | 10.7% |
| `search` | 3,436 | 7.9% |
| `open` | 1,944 | 4.4% |
| `verify` | 1,414 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 831 | 41.4% |
| `japanese` | 793 | 39.5% |
| `project/conventions` | 241 | 12% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,364 sessions.

**Ran to an end without a report:** 561 of 2,185 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,998,758,999 tokens** over 2,617 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,591 of 2,617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,445,983 | 11,772,980 | 73,718,100 | 3,998,758,999 |
| messages per session | 80 | 233 | 398 | 731 | 248,840 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 839 | 35.5% |
| `reviewer` | 815 | 34.5% |
| `atomaton` | 614 | 26% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,718 | 1,113 | 655 | 2.5% |
| `read` | 27,563 | 278 | 19 | 1% |
| `grep` | 15,988 | 419 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,525 | 202 | 1 | 8% |
| `load_skill` | 1,797 | 24 | 3 | 1.3% |
| `get_issue_comments` | 1,796 | 15 | 14 | 0.8% |
| `check_merge_readiness` | 1,755 | 43 | 1 | 2.5% |
| `get_pr` | 1,622 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,515 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,492 | 129 | 2 | 8.6% |
| `create_pr` | 1,171 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 958 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 880 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 9 | 0 | 1.3% |
| `search_issues` | 646 | 1 | 3 | 0.2% |
| `merge_pr` | 596 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 391 | 87 | 9 | 22.3% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 337 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 316 | 3 | 0 | 0.9% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `get_job_log` | 230 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 226 | 0 | 4 | 0% |
| `get_workflow_run` | 219 | 6 | 3 | 2.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 154 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 106 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `other` | 32,252 | 73.8% |
| `edit` | 4,672 | 10.7% |
| `search` | 3,436 | 7.9% |
| `open` | 1,944 | 4.4% |
| `verify` | 1,414 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 831 | 41.4% |
| `japanese` | 793 | 39.5% |
| `project/conventions` | 241 | 12% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 2 | 2 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |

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
| **Atomaton Check** | (all) | 2543 |
| Atomaton Check | `run list` | 974 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 638 |
| Atomaton Check | `api graphql` | 213 |
| Atomaton Check | `issue list` | 147 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 144 |
| Atomaton Check | `api repos/:repo/issues/:n` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 56 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 49 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `workflow run` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
| **Atomaton Runner** | (all) | 1131 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 207 |
| Atomaton Runner | `api graphql` | 205 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 180 |
| Atomaton Runner | `run list` | 138 |
| Atomaton Runner | `pr view` | 77 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 36 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 30 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 22 |
| Atomaton Runner | `label create` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators` | 11 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 10 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3fd469b00b07e876800e0ed2342c74c699079500` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...b8d003922471da315319900b09cb5de5d1ad50df` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2a640fc12e3ab8fc5f28a6e2948518e07ad63c41` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2b60833f3dbf00c51df68b4570c6e41745ca131a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...65d2f59630efcf5a297f137a8febdee1ef8e3568` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dec652f471f0bc29e0f15f7dc44194202e9a16f2` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/dd49aca3748d3e596b2110c90d92cbba087163b4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| **Atomaton Validate PR** | (all) | 1048 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 775 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 70 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 50 |
| Atomaton Validate PR | `pr view` | 34 |
| Atomaton Validate PR | `api graphql` | 22 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b05a360bcc7ccc39e15b41ea0b087bf0171fdb26/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cced66f278f6370fcdc38d798d13347c050e000d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Run Watch** | (all) | 317 |
| Atomaton Run Watch | `run list` | 93 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 58 |
| Atomaton Run Watch | `api graphql` | 44 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Run Watch | `label create` | 10 |
| Atomaton Run Watch | `pr view` | 5 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 289 |
| Atomaton Manual Comment | `run list` | 68 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 51 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Manual Comment | `api graphql` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 29 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `workflow run` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Manual Comment | `pr view` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Entry** | (all) | 257 |
| Atomaton Entry | `api graphql` | 70 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 56 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 53 |
| Atomaton Entry | `run list` | 32 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Entry | `api rate_limit` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Entry | `label create` | 6 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| **Atomaton Patrol** | (all) | 147 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 66 |
| Atomaton Patrol | `api rate_limit` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 121 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 86 |
| Atomaton Sub-Issue Closed | `api graphql` | 13 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 18 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/15adcf8bc250c4b3019cec2a0e814bc65f821fee/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b05a360bcc7ccc39e15b41ea0b087bf0171fdb26/check-runs` | 1 |
| **Atomaton PR Entry** | (all) | 8 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/6e3c47c0d436fcc9e7bdd001cb5d6a6a2990c3f8...c71b025efb278d5c6aad6893ebe00e3df580ee7c` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 5884 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 100 | 7287 | Atomaton Validate PR: 1965, Atomaton Runner: 1653, Atomaton Manual Comment: 252, Atomaton Patrol: 186, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 257, Atomaton Sub-Issue Closed: 97, Atomaton Check: 2543, Atomaton Deploy Entry: 1, Atomaton PR Entry: 8, Atomaton Deploy: 4, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 12 | 568 | Atomaton Validate PR: 448, Atomaton Manual Comment: 55, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 41 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51373850500#1** |  |  | 2 |  |
| 51373850500 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51373850500 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51373940570#1** |  |  | 2 |  |
| 51373940570 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51373940570 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51374849408#1** |  |  | 5 |  |
| 51374849408 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51374849408 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51374849408 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51374930985#1** |  |  | 8 | 2 |
| 51374930985 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51374930985 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51374930985 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 2 |  |
| 51374930985 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51374854405#1** |  |  | 5 |  |
| 51374854405 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51374854405 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51374854405 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 1 |  |
| 51374854405 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51374370276#1** |  |  | 2 |  |
| 51374370276 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |  |
| 51374370276 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51375091764#1** |  |  | 5 |  |
| 51375091764 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51375091764 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51375091764 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51375168700#1** |  |  | 4 | 0 |
| 51375168700 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51375168700 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51375168700 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51372636528#1** |  |  | 101 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 79 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51372636528 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51372636528 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51372636528 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/commits/0a05e683763d4c1b84f26496b59732287fa89043/check-runs` | 1 |  |
| 51372636528 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |  |
| 51372636528 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51372456201#1** |  |  | 109 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 87 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51372456201 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51372456201 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51372456201 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/commits/b7afc21b1e08afb0ccf56122b284d72bdec0e752/check-runs` | 1 |  |
| 51372456201 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |  |
| 51372456201 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51371271726#1** |  |  | 127 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 109 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51371271726 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51371271726 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51371271726 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51371271726 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51372397568#1** |  |  | 111 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 87 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51372397568 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51372397568 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51372397568 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/commits/b3d3fcf6c3805b6a60ece6bb2a2ae14ed260c111/check-runs` | 1 |  |
| 51372397568 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51372397568 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51377070643#1** |  |  | 24 |  |
| 51377070643 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51377070643 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51377070643 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51377070643 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51377070643 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51377070643 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51377070643 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51377069773#1** |  |  | 5 |  |
| 51377069773 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377069773 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377069773 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51377051506#1** |  |  | 16 |  |
| 51377051506 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51377051506 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51377172338#1** |  |  | 16 | 5 |
| 51377172338 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51377172338 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377172338 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51377199349#1** |  |  | 25 | 3 |
| 51377199349 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51377199349 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51377199349 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51377199349 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51376880352#1** |  |  | 0 |  |
| **51377611808#1** |  |  | 16 |  |
| 51377611808 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51377611808 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51377712396#1** |  |  | 18 |  |
| 51377712396 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51377712396 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
