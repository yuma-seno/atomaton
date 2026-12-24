# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,236 | 2.1% | 45 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,825 | 3.3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,659 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,659 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,427 |
| `failed` | 179 |
| `stopped` | 37 |
| `context_limit` | 16 |

## Last 7 days

834 sessions.

**Ran to an end without a report:** 193 of 823 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**723,908,979 tokens** over 1,224 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,202 of 1,224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 351,848 | 1,304,908 | 3,600,761 | 9,592,390 | 723,908,979 |
| messages per session | 52 | 144 | 279 | 345 | 57,580 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 282 | 33.8% |
| `reviewer` | 280 | 33.6% |
| `atomaton` | 203 | 24.3% |
| `architect` | 69 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,608 | 331 | 118 | 4.4% |
| `read` | 4,159 | 101 | 3 | 2.4% |
| `grep` | 2,716 | 220 | 7 | 8.1% |
| `check_merge_readiness` | 879 | 43 | 1 | 4.9% |
| `edit` | 720 | 17 | 0 | 2.4% |
| `get_issue_comments` | 600 | 17 | 1 | 2.8% |
| `commit_and_push` | 577 | 64 | 1 | 11.1% |
| `load_skill` | 549 | 14 | 1 | 2.6% |
| `create_pr` | 470 | 134 | 2 | 28.5% |
| `merge_base_into_branch` | 394 | 68 | 9 | 17.3% |
| `get_issue` | 391 | 4 | 0 | 1% |
| `list_workflow_runs` | 370 | 18 | 0 | 4.9% |
| `get_pr` | 340 | 8 | 1 | 2.4% |
| `get_pr_diff` | 315 | 2 | 0 | 0.6% |
| `search_issues` | 277 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 4 | 0 | 1.6% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `get_check_runs` | 193 | 12 | 0 | 6.2% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `fetch` | 174 | 7 | 0 | 4% |
| `get_branch` | 171 | 5 | 1 | 2.9% |
| `write` | 152 | 3 | 0 | 2% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `update_pr` | 143 | 6 | 0 | 4.2% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 80 | 0 | 0 | 0% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 23 | 3 | 0 | 13% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `get_issue_family` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,156 | 67.8% |
| `edit` | 1,257 | 16.5% |
| `open` | 600 | 7.9% |
| `search` | 398 | 5.2% |
| `verify` | 197 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 345 | 62.8% |
| `conventions` | 173 | 31.5% |
| `invariant-shape` | 22 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,977 sessions.

**Ran to an end without a report:** 520 of 1,927 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,976,848,885 tokens** over 2,368 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,344 of 2,368 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,915,700 | 9,337,047 | 35,882,108 | 2,976,848,885 |
| messages per session | 82 | 223 | 340 | 598 | 203,282 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 698 | 35.3% |
| `engineer` | 667 | 33.7% |
| `atomaton` | 518 | 26.2% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,204 | 978 | 549 | 2.7% |
| `read` | 21,759 | 246 | 20 | 1.1% |
| `grep` | 11,359 | 326 | 26 | 2.9% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,809 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,734 | 53 | 1 | 3.1% |
| `get_issue_comments` | 1,617 | 18 | 3 | 1.1% |
| `fetch` | 1,487 | 103 | 1 | 6.9% |
| `commit_and_push` | 1,355 | 121 | 2 | 8.9% |
| `get_pr` | 1,341 | 14 | 4 | 1% |
| `get_issue` | 1,234 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,219 | 51 | 0 | 4.2% |
| `create_pr` | 1,017 | 196 | 3 | 19.3% |
| `get_pr_diff` | 828 | 3 | 0 | 0.4% |
| `write` | 814 | 13 | 0 | 1.6% |
| `get_branch` | 744 | 9 | 1 | 1.2% |
| `request_close_issue` | 630 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 547 | 1 | 0 | 0.2% |
| `merge_pr` | 533 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 487 | 80 | 9 | 16.4% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 18 | 0 | 4.9% |
| `update_pr` | 369 | 26 | 0 | 7% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 204 | 17 | 1 | 8.3% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 103 | 0 | 0 | 0% |
| `sync_branch` | 67 | 22 | 0 | 32.8% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `get_issue_family` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,033 | 71.9% |
| `edit` | 4,246 | 11.7% |
| `search` | 2,941 | 8.1% |
| `open` | 1,773 | 4.9% |
| `verify` | 1,211 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 874 | 48.3% |
| `conventions` | 856 | 47.3% |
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

2,300 sessions.

**Ran to an end without a report:** 582 of 2,237 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,111,293,977 tokens** over 2,777 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,751 of 2,777 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,311,047 | 11,546,188 | 73,718,100 | 4,111,293,977 |
| messages per session | 87 | 236 | 400 | 731 | 256,843 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 833 | 36.2% |
| `engineer` | 774 | 33.7% |
| `atomaton` | 598 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,781 | 1,150 | 672 | 2.6% |
| `read` | 28,251 | 280 | 20 | 1% |
| `grep` | 16,340 | 438 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,979 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,956 | 53 | 1 | 2.7% |
| `load_skill` | 1,910 | 24 | 3 | 1.3% |
| `get_pr` | 1,706 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,563 | 131 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,199 | 254 | 3 | 21.2% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 971 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 742 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 604 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 492 | 80 | 9 | 16.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 18 | 0 | 4.9% |
| `update_pr` | 369 | 26 | 0 | 7% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 122 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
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
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `get_issue_family` | 1 | 0 | 0 | 0% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,880 | 73.4% |
| `edit` | 4,919 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,046 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 874 | 41.2% |
| `conventions` | 856 | 40.4% |
| `project/conventions` | 241 | 11.4% |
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

2,428 sessions.

**Ran to an end without a report:** 582 of 2,237 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 128 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,111,293,977 tokens** over 2,777 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,751 of 2,777 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,311,047 | 11,546,188 | 73,718,100 | 4,111,293,977 |
| messages per session | 83 | 233 | 397 | 731 | 257,404 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 866 | 35.7% |
| `reviewer` | 844 | 34.8% |
| `atomaton` | 622 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,781 | 1,150 | 672 | 2.6% |
| `read` | 28,251 | 280 | 20 | 1% |
| `grep` | 16,340 | 438 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,979 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,956 | 53 | 1 | 2.7% |
| `load_skill` | 1,910 | 24 | 3 | 1.3% |
| `get_pr` | 1,706 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,563 | 131 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,199 | 254 | 3 | 21.2% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 971 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 742 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 604 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 492 | 80 | 9 | 16.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 18 | 0 | 4.9% |
| `update_pr` | 369 | 26 | 0 | 7% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 122 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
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
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `get_issue_family` | 1 | 0 | 0 | 0% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,880 | 73.4% |
| `edit` | 4,919 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,046 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 874 | 41.2% |
| `conventions` | 856 | 40.4% |
| `project/conventions` | 241 | 11.4% |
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
| **Atomaton Sub-Issue Closed** | (all) | 3656 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3411 |
| Atomaton Sub-Issue Closed | `api graphql` | 130 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 61 |
| Atomaton Sub-Issue Closed | `pr list` | 23 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Sub-Issue Closed | `issue comment` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2095` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| **Atomaton Check** | (all) | 2537 |
| Atomaton Check | `run list` | 906 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 630 |
| Atomaton Check | `api graphql` | 252 |
| Atomaton Check | `api repos/:repo/issues/:n` | 156 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 132 |
| Atomaton Check | `issue list` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 52 |
| Atomaton Check | `pr list` | 48 |
| Atomaton Check | `api repos/:repo/collaborators` | 42 |
| Atomaton Check | `issue create` | 42 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Check | `workflow run` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 12 |
| Atomaton Check | `pr view` | 12 |
| Atomaton Check | `api rate_limit` | 6 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 6 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 6 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `issue close` | 6 |
| Atomaton Check | `issue comment` | 6 |
| Atomaton Check | `release download` | 6 |
| Atomaton Check | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |
| Atomaton Check | `api user` | 1 |
| **Atomaton Runner** | (all) | 1094 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 319 |
| Atomaton Runner | `api graphql` | 191 |
| Atomaton Runner | `run list` | 103 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 91 |
| Atomaton Runner | `pr view` | 76 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 29 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 16 |
| Atomaton Runner | `issue view` | 15 |
| Atomaton Runner | `pr list` | 13 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `workflow run` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 8 |
| Atomaton Runner | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...168b2e1bc6ae2a1dd764608bfa2730411b60c447` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...05b59edf1e9ef60d060e75557d1514cc99305cc2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...07bbda99d52c1456a92962addc00afd405d5de28` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...a96fe9389dbd048fcfce7f1b01f47de3efc5b475` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...17a4777385aa48ed141041f67980f2ef87c5bcce` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e40dfc733437a35fbda10d47ed2d5df9e73f5c38/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...e40dfc733437a35fbda10d47ed2d5df9e73f5c38` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 762 |
| Atomaton Validate PR | `pr view` | 90 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 85 |
| Atomaton Validate PR | `run list` | 80 |
| Atomaton Validate PR | `api graphql` | 71 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 62 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 42 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 27 |
| Atomaton Validate PR | `workflow run` | 27 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 24 |
| Atomaton Validate PR | `release download` | 22 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 16 |
| Atomaton Validate PR | `workflow view` | 16 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/168b2e1bc6ae2a1dd764608bfa2730411b60c447/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/47a2d9fa5814b7e32888cc5e808b41dfe9d273de/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9c68730e988a8129aab4e865b316306f757cd653/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...17a4777385aa48ed141041f67980f2ef87c5bcce` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/74b6418431b16c92f67b53d23b4dcab520d655e3...51cff499944af257b0044b7feac3df6e94750d53` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35...480583a091c88fded56f68cb724816e72094dfda` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...08baa155af029d02c8a9ef494de89faf403e373e` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...4ffe94462048b8d0a5bdb4e92d703587ad2fbe09` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...480583a091c88fded56f68cb724816e72094dfda` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 204 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 111 |
| Atomaton Patrol | `api graphql` | 80 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `api rate_limit` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Manual Comment** | (all) | 179 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Manual Comment | `api graphql` | 27 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Manual Comment | `run list` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 18 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2048` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 144 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton PR Closed | `api graphql` | 29 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 27 |
| Atomaton PR Closed | `pr view` | 18 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton PR Closed | `workflow run` | 5 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/480583a091c88fded56f68cb724816e72094dfda/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 3 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...f7bd5ae781524ba6d5ca2e975f57609ff42b75d4` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 8585 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 19:00 | 140 | 9958 | 0 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 125 | 10695 | 1101 | Atomaton Validate PR: 937, Atomaton PR Closed: 140, Atomaton Manual Comment: 272, Atomaton Check: 4621, Atomaton Deploy: 24, Atomaton Runner: 3511, Atomaton Deploy Entry: 5, Atomaton Patrol: 1164, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 43 | 3901 | 3103 | Atomaton Manual Comment: 45, Atomaton Sub-Issue Closed: 3656, Atomaton PR Closed: 44, Atomaton Validate PR: 156 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51468960283#1** |  |  | 242 | 202 |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 225 |  |  |  |
| 51468960283 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51468988616#1** |  |  | 141 | 101 |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2095` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 124 |  |  |  |
| 51468988616 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51468973357#1** |  |  | 141 | 101 |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 124 |  |  |  |
| 51468973357 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51468995271#1** |  |  | 5 | 0 |  |  |
| 51468995271 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51468995271 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |  |  |
| 51468995271 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |  |  |  |
| 51468995271 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |  |  |
| **51469007494#1** |  |  | 143 | 101 |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 124 |  |  |  |
| 51469007494 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51469309175#1** |  |  | 11 | 1 |  |  |
| 51469309175 | Atomaton Validate PR / validate | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 2 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51469309175 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51469513224#1** |  |  | 9 | 1 |  |  |
| 51469513224 | Atomaton Validate PR / validate | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 2 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51469513224 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51469568687#1** |  |  | 37 | 7 |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 2 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51469568687 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51469920441#1** |  |  | 36 | 7 |  |  |
| 51469920441 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 2 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51469920441 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51470425804#1** |  |  | 24 | 2 |  |  |
| 51470425804 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51470425804 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51470425804 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51470425804 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51470425804 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51470425804 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51470527500#1** |  |  | 2 | 0 |  |  |
| 51470527500 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51470527500 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51470527021#1** |  |  | 32 | 7 |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51470527021 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51470723837#1** |  |  | 11 | 1 |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51470723837 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51470435259#1** |  |  | 8 | 1 |  |  |
| 51470435259 | Atomaton Validate PR / validate | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 2 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51470435259 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51470821129#1** |  |  | 4 | 0 |  |  |
| 51470821129 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51470821129 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51470821129 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51470821129 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51470779071#1** |  |  | 11 | 1 |  |  |
| 51470779071 | Atomaton Validate PR / validate | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51470779071 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51471296091#1** |  |  | 18 | 3 |  |  |
| 51471296091 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 2 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51471296091 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51471785778#1** |  |  | 18 | 3 |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 3 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51471785778 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51471824605#1** |  |  | 8 | 1 |  |  |
| 51471824605 | Atomaton Validate PR / validate | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51471824605 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51472188775#1** |  |  | 9 | 0 |  |  |
| 51472188775 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
