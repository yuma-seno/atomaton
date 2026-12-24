# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,241 | 2.1% | 45 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,832 | 3.3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,666 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,666 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,434 |
| `failed` | 179 |
| `stopped` | 37 |
| `context_limit` | 16 |

## Last 7 days

834 sessions.

**Ran to an end without a report:** 196 of 823 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**738,892,024 tokens** over 1,239 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,217 of 1,239 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 354,968 | 1,323,135 | 3,600,761 | 9,592,390 | 738,892,024 |
| messages per session | 52 | 146 | 279 | 345 | 57,827 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 283 | 33.9% |
| `reviewer` | 280 | 33.6% |
| `atomaton` | 202 | 24.2% |
| `architect` | 69 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,672 | 336 | 119 | 4.4% |
| `read` | 4,174 | 102 | 3 | 2.4% |
| `grep` | 2,730 | 220 | 7 | 8.1% |
| `check_merge_readiness` | 881 | 43 | 1 | 4.9% |
| `edit` | 716 | 17 | 0 | 2.4% |
| `get_issue_comments` | 604 | 17 | 1 | 2.8% |
| `commit_and_push` | 578 | 65 | 1 | 11.2% |
| `load_skill` | 551 | 14 | 1 | 2.5% |
| `create_pr` | 470 | 133 | 2 | 28.3% |
| `merge_base_into_branch` | 396 | 68 | 9 | 17.2% |
| `get_issue` | 392 | 4 | 0 | 1% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `get_pr` | 341 | 8 | 1 | 2.3% |
| `get_pr_diff` | 318 | 2 | 0 | 0.6% |
| `search_issues` | 277 | 0 | 0 | 0% |
| `request_close_issue` | 246 | 4 | 0 | 1.6% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `merge_pr` | 193 | 2 | 0 | 1% |
| `get_check_runs` | 192 | 12 | 0 | 6.3% |
| `fetch` | 174 | 7 | 0 | 4% |
| `get_branch` | 171 | 5 | 1 | 2.9% |
| `write` | 155 | 3 | 0 | 1.9% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `update_pr` | 143 | 6 | 0 | 4.2% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 81 | 0 | 0 | 0% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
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
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,209 | 67.9% |
| `edit` | 1,269 | 16.5% |
| `open` | 599 | 7.8% |
| `search` | 398 | 5.2% |
| `verify` | 197 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 347 | 63% |
| `conventions` | 173 | 31.4% |
| `invariant-shape` | 22 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,979 sessions.

**Ran to an end without a report:** 523 of 1,929 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,992,005,618 tokens** over 2,384 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,360 of 2,384 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 575,621 | 2,879,093 | 9,337,047 | 35,882,108 | 2,992,005,618 |
| messages per session | 82 | 223 | 340 | 598 | 203,591 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 699 | 35.3% |
| `engineer` | 668 | 33.8% |
| `atomaton` | 518 | 26.2% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,268 | 983 | 550 | 2.7% |
| `read` | 21,782 | 247 | 20 | 1.1% |
| `grep` | 11,378 | 327 | 26 | 2.9% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,811 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,737 | 53 | 1 | 3.1% |
| `get_issue_comments` | 1,621 | 18 | 3 | 1.1% |
| `fetch` | 1,487 | 103 | 1 | 6.9% |
| `commit_and_push` | 1,357 | 122 | 2 | 9% |
| `get_pr` | 1,342 | 14 | 4 | 1% |
| `get_issue` | 1,235 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,219 | 51 | 0 | 4.2% |
| `create_pr` | 1,019 | 196 | 3 | 19.2% |
| `get_pr_diff` | 831 | 3 | 0 | 0.4% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 744 | 9 | 1 | 1.2% |
| `request_close_issue` | 631 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 547 | 1 | 0 | 0.2% |
| `merge_pr` | 534 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 489 | 80 | 9 | 16.4% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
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
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 103 | 0 | 0 | 0% |
| `sync_branch` | 68 | 22 | 0 | 32.4% |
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
| `get_issue_family` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,086 | 71.9% |
| `edit` | 4,258 | 11.7% |
| `search` | 2,941 | 8.1% |
| `open` | 1,772 | 4.9% |
| `verify` | 1,211 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 876 | 48.4% |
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

2,302 sessions.

**Ran to an end without a report:** 585 of 2,239 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,126,450,710 tokens** over 2,793 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,767 of 2,793 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,293,604 | 11,546,188 | 73,718,100 | 4,126,450,710 |
| messages per session | 87 | 235 | 398 | 731 | 257,152 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 834 | 36.2% |
| `engineer` | 775 | 33.7% |
| `atomaton` | 598 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,845 | 1,155 | 673 | 2.6% |
| `read` | 28,274 | 281 | 20 | 1% |
| `grep` | 16,359 | 439 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,983 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,959 | 53 | 1 | 2.7% |
| `load_skill` | 1,912 | 24 | 3 | 1.3% |
| `get_pr` | 1,707 | 23 | 4 | 1.3% |
| `get_issue` | 1,602 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,565 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,201 | 254 | 3 | 21.1% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `get_pr_diff` | 974 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 743 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 494 | 80 | 9 | 16.2% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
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
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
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
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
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
| `other` | 32,933 | 73.4% |
| `edit` | 4,931 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,045 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 876 | 41.3% |
| `conventions` | 856 | 40.3% |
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

2,430 sessions.

**Ran to an end without a report:** 585 of 2,239 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 128 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,126,450,710 tokens** over 2,793 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,767 of 2,793 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,293,604 | 11,546,188 | 73,718,100 | 4,126,450,710 |
| messages per session | 82 | 233 | 397 | 731 | 257,713 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 867 | 35.7% |
| `reviewer` | 845 | 34.8% |
| `atomaton` | 622 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,845 | 1,155 | 673 | 2.6% |
| `read` | 28,274 | 281 | 20 | 1% |
| `grep` | 16,359 | 439 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,983 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,959 | 53 | 1 | 2.7% |
| `load_skill` | 1,912 | 24 | 3 | 1.3% |
| `get_pr` | 1,707 | 23 | 4 | 1.3% |
| `get_issue` | 1,602 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,565 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,201 | 254 | 3 | 21.1% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `get_pr_diff` | 974 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 743 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 494 | 80 | 9 | 16.2% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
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
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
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
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `get_issue_family` | 2 | 0 | 0 | 0% |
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
| `other` | 32,933 | 73.4% |
| `edit` | 4,931 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,045 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 876 | 41.3% |
| `conventions` | 856 | 40.3% |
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
| **Atomaton Check** | (all) | 4645 |
| Atomaton Check | `run list` | 1659 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1153 |
| Atomaton Check | `api graphql` | 462 |
| Atomaton Check | `api repos/:repo/issues/:n` | 286 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 242 |
| Atomaton Check | `issue list` | 231 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 93 |
| Atomaton Check | `pr list` | 88 |
| Atomaton Check | `api repos/:repo/collaborators` | 77 |
| Atomaton Check | `issue create` | 77 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Check | `workflow run` | 31 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 22 |
| Atomaton Check | `pr view` | 22 |
| Atomaton Check | `api rate_limit` | 11 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 11 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 11 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Check | `issue close` | 11 |
| Atomaton Check | `issue comment` | 11 |
| Atomaton Check | `release download` | 11 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Check | `api user` | 6 |
| Atomaton Check | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/47a2d9fa5814b7e32888cc5e808b41dfe9d273de/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9c68730e988a8129aab4e865b316306f757cd653/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 3692 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3435 |
| Atomaton Sub-Issue Closed | `api graphql` | 137 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 64 |
| Atomaton Sub-Issue Closed | `pr list` | 24 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Sub-Issue Closed | `issue comment` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2095` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| **Atomaton Runner** | (all) | 2132 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 525 |
| Atomaton Runner | `api graphql` | 333 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 269 |
| Atomaton Runner | `run list` | 243 |
| Atomaton Runner | `pr view` | 140 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 59 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 45 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api rate_limit` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 34 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 30 |
| Atomaton Runner | `pr list` | 25 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 19 |
| Atomaton Runner | `issue view` | 15 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 14 |
| Atomaton Runner | `label create` | 14 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 8 |
| Atomaton Runner | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...ed13082095ec45f9c3ebec9f9330d592ec1e690f` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f7b166fa5263c0be9ade85e8f1d14284fd9a00d3` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...0038fc72a2bb764f03e797ed5aeb7072b6519f93` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...17a4777385aa48ed141041f67980f2ef87c5bcce` | 4 |
| Atomaton Runner | `api repos/:repo/issues` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...6b8c864bd121d7989fabc646ac7671957509596a` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 3 |
| Atomaton Runner | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2223` | 2 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0c5972c75e77e2cfe98f5513dc508ec2faec02f0/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2223/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...07bbda99d52c1456a92962addc00afd405d5de28` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2247` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 1451 |
| Atomaton Patrol | `api graphql` | 512 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 449 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 145 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 98 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 95 |
| Atomaton Patrol | `pr view` | 31 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 11 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Patrol | `label create` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/08baa155af029d02c8a9ef494de89faf403e373e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3191b49e6616b579407f9a427840dac9d8d9f5d1/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/47a2d9fa5814b7e32888cc5e808b41dfe9d273de/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...08baa155af029d02c8a9ef494de89faf403e373e` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...3a754113edb12da94b489ff60e7bb1493e80456d` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| **Atomaton Validate PR** | (all) | 660 |
| Atomaton Validate PR | `pr view` | 79 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Validate PR | `run list` | 72 |
| Atomaton Validate PR | `api graphql` | 63 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 54 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 34 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 33 |
| Atomaton Validate PR | `workflow run` | 23 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 20 |
| Atomaton Validate PR | `release download` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...07bbda99d52c1456a92962addc00afd405d5de28` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0ae2ab1941c58ce26d1e2651e4c3699015cdc3cd...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9c68730e988a8129aab4e865b316306f757cd653/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...4ffe94462048b8d0a5bdb4e92d703587ad2fbe09` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 338 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 89 |
| Atomaton Manual Comment | `api graphql` | 74 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 37 |
| Atomaton Manual Comment | `run list` | 37 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Manual Comment | `issue view` | 11 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue create` | 1 |
| **Atomaton PR Closed** | (all) | 124 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton PR Closed | `api graphql` | 25 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 23 |
| Atomaton PR Closed | `pr view` | 16 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton PR Closed | `workflow run` | 4 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/17a4777385aa48ed141041f67980f2ef87c5bcce/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Deploy** | (all) | 20 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 9 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Deploy | `api repos/:repo/compare/0c5972c75e77e2cfe98f5513dc508ec2faec02f0...7126dc600897be1d6e8feb9470105cb76f884acc` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/7126dc600897be1d6e8feb9470105cb76f884acc...d87fdb87699e4d990c0693e5e102d3fc43ad0eaa` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d8ae581553ae8d9864ca88ca7adc4869371adcde...0c5972c75e77e2cfe98f5513dc508ec2faec02f0` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...7126dc600897be1d6e8feb9470105cb76f884acc` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 4 |
| Atomaton Deploy Entry | `workflow run` | 4 |

Total: 13071 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 19:00 | 140 | 9958 | 0 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 79 | 7415 | 3309 | Atomaton Manual Comment: 69, Atomaton Sub-Issue Closed: 3692, Atomaton PR Closed: 73, Atomaton Validate PR: 336, Atomaton Check: 2111, Atomaton Runner: 967, Atomaton Deploy: 4, Atomaton PR Entry: 5, Atomaton Deploy Entry: 1, Atomaton Patrol: 157 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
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
| **51472138727#1** |  |  | 0 | 0 |  |  |
| **51472188775#1** |  |  | 9 | 0 |  |  |
| 51472188775 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472188775 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51472145404#1** |  |  | 8 | 1 |  |  |
| 51472145404 | Atomaton Validate PR / validate | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 2 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51472145404 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51472498429#1** |  |  | 2 | 0 |  |  |
| 51472498429 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472498429 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51472205318#1** |  |  | 157 | 0 | 189 | 29 |
| 51472205318 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 145 |  |  |  |
| 51472205318 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 7 |  |  |  |
| 51472205318 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51472205318 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51472205318 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51472500798#1** |  |  | 36 | 12 |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51472500798 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51472531797#1** |  |  | 14 | 1 |  |  |
| 51472531797 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 2 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51472531797 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51472878639#1** |  |  | 24 | 5 |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 2 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51472878639 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51473220849#1** |  |  | 7 | 1 |  |  |
| 51473220849 | Atomaton Validate PR / validate | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |  |  |  |
| 51473220849 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51473220849 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51473220849 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51473220849 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51473220849 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51474209970#1** |  |  | 9 | 1 |  |  |
| 51474209970 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51474209970 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51474209970 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51474209970 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474209970 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51473896813#1** |  |  | 36 | 7 |  |  |
| 51473896813 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51473896813 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51474332610#1** |  |  | 22 | 2 |  |  |
| 51474332610 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51474332610 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51474332610 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51474332610 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51474332610 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51474332610 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51474054970#1** |  |  | 11 | 1 |  |  |
| 51474054970 | Atomaton Validate PR / validate | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51474054970 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51474306635#1** |  |  | 21 | 3 |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 2 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474306635 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51474486934#1** |  |  | 30 | 3 |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 2 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51474565838#1** |  |  | 25 | 4 |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51474872468#1** |  |  | 13 | 1 |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51474948621#1** |  |  | 7 | 0 |  |  |
| 51474948621 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
