# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,257 | 2.2% | 45 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,848 | 3.3% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,682 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,682 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,448 |
| `failed` | 179 |
| `stopped` | 37 |
| `context_limit` | 18 |

## Last 7 days

837 sessions.

**Ran to an end without a report:** 195 of 825 sessions whose last run the core recorded as `completed` — 23.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**749,257,039 tokens** over 1,248 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,226 of 1,248 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 359,175 | 1,338,740 | 3,600,761 | 9,592,390 | 749,257,039 |
| messages per session | 52 | 146 | 279 | 345 | 58,228 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 284 | 33.9% |
| `reviewer` | 282 | 33.7% |
| `atomaton` | 202 | 24.1% |
| `architect` | 69 | 8.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,712 | 339 | 119 | 4.4% |
| `read` | 4,217 | 103 | 3 | 2.4% |
| `grep` | 2,751 | 222 | 7 | 8.1% |
| `check_merge_readiness` | 890 | 43 | 1 | 4.8% |
| `edit` | 716 | 17 | 0 | 2.4% |
| `get_issue_comments` | 601 | 17 | 1 | 2.8% |
| `commit_and_push` | 583 | 65 | 1 | 11.1% |
| `load_skill` | 553 | 14 | 1 | 2.5% |
| `create_pr` | 472 | 133 | 2 | 28.2% |
| `merge_base_into_branch` | 400 | 68 | 9 | 17% |
| `get_issue` | 391 | 4 | 0 | 1% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `get_pr` | 343 | 8 | 1 | 2.3% |
| `get_pr_diff` | 320 | 2 | 0 | 0.6% |
| `search_issues` | 278 | 0 | 0 | 0% |
| `request_close_issue` | 248 | 4 | 0 | 1.6% |
| `get_workflow_run` | 246 | 9 | 3 | 3.7% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `get_check_runs` | 195 | 12 | 0 | 6.2% |
| `merge_pr` | 193 | 2 | 0 | 1% |
| `fetch` | 174 | 7 | 0 | 4% |
| `get_branch` | 172 | 5 | 1 | 2.9% |
| `write` | 152 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `update_pr` | 147 | 6 | 0 | 4.1% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 81 | 0 | 0 | 0% |
| `delegate_readonly_large` | 76 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 24 | 3 | 0 | 12.5% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,235 | 67.9% |
| `edit` | 1,275 | 16.5% |
| `open` | 604 | 7.8% |
| `search` | 399 | 5.2% |
| `verify` | 199 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 349 | 63.1% |
| `conventions` | 173 | 31.3% |
| `invariant-shape` | 22 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,982 sessions.

**Ran to an end without a report:** 522 of 1,931 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,002,370,633 tokens** over 2,393 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,369 of 2,393 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 2,873,141 | 9,337,047 | 35,882,108 | 3,002,370,633 |
| messages per session | 82 | 222 | 340 | 598 | 203,992 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 701 | 35.4% |
| `engineer` | 669 | 33.8% |
| `atomaton` | 518 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,308 | 986 | 550 | 2.7% |
| `read` | 21,825 | 248 | 20 | 1.1% |
| `grep` | 11,399 | 329 | 26 | 2.9% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,813 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,746 | 53 | 1 | 3% |
| `get_issue_comments` | 1,618 | 18 | 3 | 1.1% |
| `fetch` | 1,487 | 103 | 1 | 6.9% |
| `commit_and_push` | 1,362 | 122 | 2 | 9% |
| `get_pr` | 1,344 | 14 | 4 | 1% |
| `get_issue` | 1,234 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,222 | 51 | 0 | 4.2% |
| `create_pr` | 1,021 | 196 | 3 | 19.2% |
| `get_pr_diff` | 833 | 3 | 0 | 0.4% |
| `write` | 814 | 13 | 0 | 1.6% |
| `get_branch` | 745 | 9 | 1 | 1.2% |
| `request_close_issue` | 633 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 548 | 1 | 0 | 0.2% |
| `merge_pr` | 534 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 493 | 80 | 9 | 16.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 373 | 26 | 0 | 7% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_workflow_run` | 246 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 204 | 17 | 1 | 8.3% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 104 | 0 | 0 | 0% |
| `sync_branch` | 68 | 22 | 0 | 32.4% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,112 | 71.9% |
| `edit` | 4,264 | 11.7% |
| `search` | 2,942 | 8.1% |
| `open` | 1,777 | 4.9% |
| `verify` | 1,213 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 878 | 48.4% |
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

2,305 sessions.

**Ran to an end without a report:** 584 of 2,241 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,136,815,725 tokens** over 2,802 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,776 of 2,802 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,293,566 | 11,486,057 | 73,718,100 | 4,136,815,725 |
| messages per session | 88 | 235 | 398 | 731 | 257,553 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 836 | 36.3% |
| `engineer` | 776 | 33.7% |
| `atomaton` | 598 | 25.9% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,885 | 1,158 | 673 | 2.6% |
| `read` | 28,317 | 282 | 20 | 1% |
| `grep` | 16,380 | 441 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,980 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,968 | 53 | 1 | 2.7% |
| `load_skill` | 1,914 | 24 | 3 | 1.3% |
| `get_pr` | 1,709 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,577 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,570 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,203 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 976 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 958 | 9 | 1 | 0.9% |
| `request_close_issue` | 745 | 9 | 0 | 1.2% |
| `search_issues` | 682 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 498 | 80 | 9 | 16.1% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 373 | 26 | 0 | 7% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 246 | 9 | 3 | 3.7% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 111 | 0 | 3 | 0% |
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
| `get_issue_family` | 4 | 0 | 0 | 0% |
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
| `other` | 32,959 | 73.4% |
| `edit` | 4,937 | 11% |
| `search` | 3,479 | 7.8% |
| `open` | 2,050 | 4.6% |
| `verify` | 1,460 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 878 | 41.3% |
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

2,433 sessions.

**Ran to an end without a report:** 584 of 2,241 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 128 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,136,815,725 tokens** over 2,802 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,776 of 2,802 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,293,566 | 11,486,057 | 73,718,100 | 4,136,815,725 |
| messages per session | 83 | 232 | 397 | 731 | 258,114 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 868 | 35.7% |
| `reviewer` | 847 | 34.8% |
| `atomaton` | 622 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,885 | 1,158 | 673 | 2.6% |
| `read` | 28,317 | 282 | 20 | 1% |
| `grep` | 16,380 | 441 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,980 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,968 | 53 | 1 | 2.7% |
| `load_skill` | 1,914 | 24 | 3 | 1.3% |
| `get_pr` | 1,709 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,577 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,570 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,203 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 976 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 958 | 9 | 1 | 0.9% |
| `request_close_issue` | 745 | 9 | 0 | 1.2% |
| `search_issues` | 682 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 498 | 80 | 9 | 16.1% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 373 | 26 | 0 | 7% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 246 | 9 | 3 | 3.7% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 111 | 0 | 3 | 0% |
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
| `get_issue_family` | 4 | 0 | 0 | 0% |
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
| `other` | 32,959 | 73.4% |
| `edit` | 4,937 | 11% |
| `search` | 3,479 | 7.8% |
| `open` | 2,050 | 4.6% |
| `verify` | 1,460 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 878 | 41.3% |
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
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Check** | (all) | 5398 |
| Atomaton Check | `run list` | 1933 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1341 |
| Atomaton Check | `api graphql` | 524 |
| Atomaton Check | `api repos/:repo/issues/:n` | 330 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 282 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 109 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `workflow run` | 37 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 36 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `pr view` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `issue comment` | 13 |
| Atomaton Check | `api rate_limit` | 12 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 12 |
| Atomaton Check | `release download` | 12 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Check | `api user` | 9 |
| Atomaton Check | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 2152 |
| Atomaton Patrol | `api graphql` | 773 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 711 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 252 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 142 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 112 |
| Atomaton Patrol | `pr view` | 33 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 17 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Patrol | `label create` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...dad64d855920153987c6b76bf4f3e3b1214292b2` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| **Atomaton Runner** | (all) | 2072 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 687 |
| Atomaton Runner | `api graphql` | 261 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 234 |
| Atomaton Runner | `run list` | 193 |
| Atomaton Runner | `pr view` | 139 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 47 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 47 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 45 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 38 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 33 |
| Atomaton Runner | `api rate_limit` | 30 |
| Atomaton Runner | `pr list` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 17 |
| Atomaton Runner | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...84e831da6ca61bc345a0e0bbb52df74d69c3631e` | 7 |
| Atomaton Runner | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 4 |
| Atomaton Runner | `issue view` | 4 |
| Atomaton Runner | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...02998bb81e9e415666fa92cdba2e0b662027ba70` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...f7b166fa5263c0be9ade85e8f1d14284fd9a00d3` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dad64d855920153987c6b76bf4f3e3b1214292b2` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 2 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d260d9fbc2821add3bd940560025ba5dd633f921/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...0038fc72a2bb764f03e797ed5aeb7072b6519f93` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...50d019962b24d018966d909cbbf7eb420781c376` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...ad4c5795017fe88cb2c1ea48accc48dde2edefdd` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 468 |
| Atomaton Validate PR | `pr view` | 69 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 36 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api graphql` | 31 |
| Atomaton Validate PR | `release download` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Validate PR | `workflow run` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 12 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 376 |
| Atomaton Manual Comment | `api graphql` | 107 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 104 |
| Atomaton Manual Comment | `run list` | 50 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 20 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Manual Comment | `issue comment` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 96 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 56 |
| Atomaton Sub-Issue Closed | `api graphql` | 21 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 11 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| **Atomaton PR Closed** | (all) | 83 |
| Atomaton PR Closed | `api graphql` | 26 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 13 |
| Atomaton PR Closed | `pr view` | 9 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 20 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 10 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Deploy | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...bb646254c4356abf4cf24967cdbd1342f90d9b3d` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...75e95516ae5892be371144d39439a2f11c18a4dd` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/75e95516ae5892be371144d39439a2f11c18a4dd...f711218a252f8c98cde970ffdf77da4bc9a23076` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c` | 1 |
| **Atomaton Update** | (all) | 16 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 4 |
| Atomaton Deploy Entry | `workflow run` | 4 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 10688 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 16 | 2052 | 90 | Atomaton Validate PR: 94, Atomaton PR Closed: 30, Atomaton Check: 1252, Atomaton Deploy: 4, Atomaton Runner: 618, Atomaton Deploy Entry: 1, Atomaton Patrol: 53 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51476696944#1** |  |  | 8 | 1 |  |  |
| 51476696944 | Atomaton Validate PR / validate | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 2 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51476696944 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51476876166#1** |  |  | 426 | 0 |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 107 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51476876166 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51476876166 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51476876166 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51476876166 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51476887482#1** |  |  | 23 | 3 |  |  |
| 51476887482 | Atomaton Validate PR / machinery | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 2 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51476887482 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51477072658#1** |  |  | 423 | 0 |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 104 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51477072658 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51477072658 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51477072658 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51477072658 | Atomaton Check / signal-validation | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 1 |  |  |  |
| 51477072658 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51477072658 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51477072658 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51477072658 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51477776663#1** |  |  | 8 | 1 |  |  |
| 51477776663 | Atomaton Validate PR / validate | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 2 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51477776663 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51476634034#1** |  |  | 137 | 27 | 60 | 72 |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51476634034 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51476634034 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 5 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...02998bb81e9e415666fa92cdba2e0b662027ba70` | 3 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51476634034 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51476634034 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51476634034 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51478067451#1** |  |  | 403 | 0 |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51478067451 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| **51470969519#1** |  |  | 240 | 21 | 761 | 421 |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 123 |  |  |  |
| 51470969519 | Atomaton Runner / run | `pr view` | 17 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51470969519 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 6 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/compare/main...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 4 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51470969519 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 2 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51470969519 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/compare/main...ad4c5795017fe88cb2c1ea48accc48dde2edefdd` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51470969519 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| **51478425136#1** |  |  | 41 | 7 |  |  |
| 51478425136 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 2 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51478425136 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51478531439#1** |  |  | 13 | 1 |  |  |
| 51478531439 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51478531439 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51469712187#1** |  |  | 238 | 26 | -470 | -333 |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 128 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51469712187 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51469712187 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1872` | 4 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 3 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51469712187 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51469712187 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/commits/d260d9fbc2821add3bd940560025ba5dd633f921/check-runs` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51469712187 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51478836834#1** |  |  | 30 | 2 |  |  |
| 51478836834 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51478836834 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 13 |  |  |  |
| 51478836834 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51478836834 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51478836834 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51478836834 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| **51478838249#1** |  |  | 1 | 0 |  |  |
| 51478838249 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51478874141#1** |  |  | 4 | 0 |  |  |
| 51478874141 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/75e95516ae5892be371144d39439a2f11c18a4dd...f711218a252f8c98cde970ffdf77da4bc9a23076` | 1 |  |  |  |
| 51478874141 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51478874141 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51478874141 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51478929187#1** |  |  | 0 | 0 |  |  |
| **51478853033#1** |  |  | 27 | 6 |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 2 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51478853033 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51479059386#1** |  |  | 13 | 1 |  |  |
| 51479059386 | Atomaton Validate PR / machinery | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 2 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51479059386 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51477853389#1** |  |  | 140 | 26 | 106 | 61 |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51477853389 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51477853389 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 3 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51477853389 | Atomaton Runner / run | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 1 |  |  |  |
| 51477853389 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51479391523#1** |  |  | 0 | 0 |  |  |
| **51479719252#1** |  |  | 53 | 0 | 67 | 11 |
| 51479719252 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 45 |  |  |  |
| 51479719252 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51479719252 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51479719252 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
