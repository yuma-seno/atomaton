# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,550 | 0.7% | 34 | 4,323 | 6 | 7.0 |
| Last 30 days | 3,976 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,776 | 4.1% | 119 | 10,246 | 10 | 11.1 |
| All time | 4,776 | 4.1% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,581 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 12 |

## Last 7 days

666 sessions.

**Ran to an end without a report:** 149 of 664 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**447,625,405 tokens** over 885 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the 865 of 885 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 265,341 | 1,076,888 | 4,006,545 | 9,592,390 | 447,625,405 |
| messages per session | 40 | 114 | 242 | 345 | 35,361 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 34.5% |
| `engineer` | 218 | 32.7% |
| `atomaton` | 155 | 23.3% |
| `architect` | 62 | 9.3% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,044 | 217 | 98 | 4.3% |
| `read` | 2,194 | 91 | 5 | 4.1% |
| `grep` | 1,514 | 142 | 6 | 9.4% |
| `edit` | 712 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 425 | 6 | 1 | 1.4% |
| `create_pr` | 406 | 127 | 3 | 31.3% |
| `commit_and_push` | 372 | 23 | 2 | 6.2% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `load_skill` | 181 | 5 | 3 | 2.8% |
| `get_pr` | 175 | 7 | 2 | 4% |
| `create_sub_issue` | 150 | 7 | 2 | 4.7% |
| `get_issue` | 150 | 2 | 0 | 1.3% |
| `get_issue_comments` | 144 | 6 | 2 | 4.2% |
| `write` | 143 | 3 | 0 | 2.1% |
| `merge_base_into_branch` | 140 | 39 | 9 | 27.9% |
| `search_code` | 139 | 0 | 0 | 0% |
| `get_pr_diff` | 123 | 0 | 0 | 0% |
| `get_branch` | 114 | 3 | 0 | 2.6% |
| `get_job_log` | 112 | 7 | 1 | 6.3% |
| `search_issues` | 109 | 1 | 0 | 0.9% |
| `get_check_runs` | 100 | 3 | 0 | 3% |
| `fetch` | 99 | 3 | 0 | 3% |
| `get_workflow_run` | 99 | 1 | 3 | 1% |
| `launch_sub_agent` | 98 | 9 | 1 | 9.2% |
| `list_workflow_runs` | 97 | 1 | 0 | 1% |
| `delegate` | 84 | 1 | 0 | 1.2% |
| `glob` | 74 | 2 | 0 | 2.7% |
| `update_pr` | 67 | 3 | 0 | 4.5% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 48 | 0 | 0 | 0% |
| `list` | 45 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `sync_branch` | 20 | 7 | 0 | 35% |
| `reload_environment` | 18 | 0 | 0 | 0% |
| `create_root_issue` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 10 | 1 | 0 | 10% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,499 | 69.4% |
| `edit` | 822 | 16.3% |
| `open` | 307 | 6.1% |
| `search` | 285 | 5.7% |
| `verify` | 131 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 90 | 49.7% |
| `japanese` | 77 | 42.5% |
| `invariant-shape` | 6 | 3.3% |
| `reference-repos` | 3 | 1.7% |
| `web-search` | 2 | 1.1% |
| `agent-prompt-surface` | 1 | 0.6% |
| `environment` | 1 | 0.6% |
| `vector-design` | 1 | 0.6% |

## Last 30 days

1,739 sessions.

**Ran to an end without a report:** 471 of 1,698 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,657,805,068 tokens** over 1,936 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,915 of 1,936 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,920 | 3,239,698 | 10,378,153 | 35,882,108 | 2,657,805,068 |
| messages per session | 79 | 224 | 340 | 598 | 177,279 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 623 | 35.8% |
| `engineer` | 582 | 33.5% |
| `atomaton` | 453 | 26% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,969 | 824 | 505 | 2.5% |
| `read` | 19,691 | 227 | 19 | 1.2% |
| `grep` | 10,149 | 240 | 25 | 2.4% |
| `edit` | 5,773 | 141 | 1 | 2.4% |
| `load_skill` | 1,423 | 5 | 3 | 0.4% |
| `fetch` | 1,378 | 99 | 1 | 7.2% |
| `check_merge_readiness` | 1,241 | 16 | 1 | 1.3% |
| `get_pr` | 1,156 | 12 | 4 | 1% |
| `get_issue_comments` | 1,132 | 7 | 3 | 0.6% |
| `commit_and_push` | 1,110 | 76 | 2 | 6.8% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `get_issue` | 979 | 3 | 2 | 0.3% |
| `create_pr` | 914 | 180 | 3 | 19.7% |
| `write` | 748 | 13 | 0 | 1.7% |
| `get_branch` | 661 | 7 | 0 | 1.1% |
| `get_pr_diff` | 618 | 1 | 0 | 0.2% |
| `list` | 606 | 4 | 0 | 0.7% |
| `request_close_issue` | 587 | 6 | 0 | 1% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `merge_pr` | 512 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 373 | 1 | 0 | 0.3% |
| `create_sub_issue` | 300 | 12 | 2 | 4% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 222 | 44 | 9 | 19.8% |
| `launch_sub_agent` | 184 | 11 | 1 | 6% |
| `delegate` | 138 | 3 | 0 | 2.2% |
| `list_prs` | 135 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `get_job_log` | 112 | 7 | 1 | 6.3% |
| `get_workflow_run` | 99 | 1 | 3 | 1% |
| `list_workflow_runs` | 97 | 1 | 0 | 1% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 77 | 3 | 0 | 3.9% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 61 | 1 | 0 | 1.6% |
| `sync_branch` | 55 | 21 | 0 | 38.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 18 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,972 | 72.7% |
| `edit` | 3,706 | 11.2% |
| `search` | 2,753 | 8.4% |
| `open` | 1,405 | 4.3% |
| `verify` | 1,133 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 755 | 53.1% |
| `japanese` | 599 | 42.1% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 11 | 0.8% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,048 sessions.

**Ran to an end without a report:** 527 of 1,994 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,786,413,281 tokens** over 2,334 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,311 of 2,334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 669,516 | 3,705,207 | 12,553,063 | 73,718,100 | 3,786,413,281 |
| messages per session | 86 | 240 | 402 | 731 | 229,684 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 751 | 36.7% |
| `engineer` | 682 | 33.3% |
| `atomaton` | 533 | 26% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,364 | 994 | 627 | 2.4% |
| `read` | 26,025 | 260 | 19 | 1% |
| `grep` | 15,024 | 352 | 45 | 2.3% |
| `edit` | 7,958 | 176 | 1 | 2.2% |
| `fetch` | 2,432 | 197 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,513 | 14 | 3 | 0.9% |
| `get_pr` | 1,511 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,490 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,453 | 16 | 1 | 1.1% |
| `get_issue` | 1,344 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,309 | 86 | 2 | 6.6% |
| `create_pr` | 1,087 | 236 | 3 | 21.7% |
| `list` | 993 | 9 | 0 | 0.9% |
| `write` | 948 | 15 | 0 | 1.6% |
| `glob` | 903 | 3 | 2 | 0.3% |
| `get_branch` | 870 | 7 | 0 | 0.8% |
| `get_pr_diff` | 758 | 4 | 0 | 0.5% |
| `request_close_issue` | 692 | 7 | 0 | 1% |
| `merge_pr` | 579 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 505 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 322 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 226 | 44 | 9 | 19.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 210 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 167 | 3 | 0 | 1.8% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 112 | 7 | 1 | 6.3% |
| `get_workflow_run` | 99 | 1 | 3 | 1% |
| `list_workflow_runs` | 97 | 1 | 0 | 1% |
| `create_root_issue` | 95 | 2 | 0 | 2.1% |
| `delegate_large` | 85 | 3 | 0 | 3.5% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `reload_environment` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,676 | 74.2% |
| `edit` | 4,362 | 10.5% |
| `search` | 3,280 | 7.9% |
| `open` | 1,671 | 4% |
| `verify` | 1,375 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 755 | 43.8% |
| `japanese` | 599 | 34.8% |
| `project/conventions` | 241 | 14% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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

2,168 sessions.

**Ran to an end without a report:** 527 of 1,994 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 120 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,786,413,281 tokens** over 2,334 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,311 of 2,334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 669,516 | 3,705,207 | 12,553,063 | 73,718,100 | 3,786,413,281 |
| messages per session | 80 | 236 | 401 | 731 | 230,187 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 768 | 35.4% |
| `reviewer` | 760 | 35.1% |
| `atomaton` | 557 | 25.7% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,364 | 994 | 627 | 2.4% |
| `read` | 26,025 | 260 | 19 | 1% |
| `grep` | 15,024 | 352 | 45 | 2.3% |
| `edit` | 7,958 | 176 | 1 | 2.2% |
| `fetch` | 2,432 | 197 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,513 | 14 | 3 | 0.9% |
| `get_pr` | 1,511 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,490 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,453 | 16 | 1 | 1.1% |
| `get_issue` | 1,344 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,309 | 86 | 2 | 6.6% |
| `create_pr` | 1,087 | 236 | 3 | 21.7% |
| `list` | 993 | 9 | 0 | 0.9% |
| `write` | 948 | 15 | 0 | 1.6% |
| `glob` | 903 | 3 | 2 | 0.3% |
| `get_branch` | 870 | 7 | 0 | 0.8% |
| `get_pr_diff` | 758 | 4 | 0 | 0.5% |
| `request_close_issue` | 692 | 7 | 0 | 1% |
| `merge_pr` | 579 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 505 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 322 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 226 | 44 | 9 | 19.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 210 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 167 | 3 | 0 | 1.8% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 112 | 7 | 1 | 6.3% |
| `get_workflow_run` | 99 | 1 | 3 | 1% |
| `list_workflow_runs` | 97 | 1 | 0 | 1% |
| `create_root_issue` | 95 | 2 | 0 | 2.1% |
| `delegate_large` | 85 | 3 | 0 | 3.5% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `reload_environment` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,676 | 74.2% |
| `edit` | 4,362 | 10.5% |
| `search` | 3,280 | 7.9% |
| `open` | 1,671 | 4% |
| `verify` | 1,375 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 755 | 43.8% |
| `japanese` | 599 | 34.8% |
| `project/conventions` | 241 | 14% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
| **Atomaton Runner** | (all) | 6082 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 2657 |
| Atomaton Runner | `api graphql` | 1949 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 339 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 298 |
| Atomaton Runner | `run list` | 197 |
| Atomaton Runner | `pr view` | 89 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 65 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 39 |
| Atomaton Runner | `api rate_limit` | 36 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 36 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 34 |
| Atomaton Runner | `label create` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 22 |
| Atomaton Runner | `api repos/:repo/pulls` | 21 |
| Atomaton Runner | `pr list` | 19 |
| Atomaton Runner | `api repos/:repo/collaborators` | 18 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 16 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 11 |
| Atomaton Runner | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 10 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7c01b1e00c423953345badd065a75287421449d7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8e5e42faf590a8b872777e17cb02f39fcf081416/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 5 |
| Atomaton Runner | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...cb95d442d6ea5828af4cb8181ad421147a72bb0a` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...8e5e42faf590a8b872777e17cb02f39fcf081416` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7c01b1e00c423953345badd065a75287421449d7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...8b2b7c439eb82ac2468540924612b64bbd3277fc` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a906e1a47df25250f2b5c5c01233def802852567` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b61229151e585e6a5db96c91602bb011ed24f0d5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2046` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2043` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2047` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2048` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Check** | (all) | 2368 |
| Atomaton Check | `run list` | 854 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 625 |
| Atomaton Check | `api graphql` | 189 |
| Atomaton Check | `issue list` | 142 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 126 |
| Atomaton Check | `api repos/:repo/issues/:n` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 56 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 44 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `workflow run` | 14 |
| Atomaton Check | `api repos/:repo/releases/latest` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
| **Atomaton Validate PR** | (all) | 664 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 432 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 57 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 49 |
| Atomaton Validate PR | `api graphql` | 33 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `workflow run` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 3 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7c01b1e00c423953345badd065a75287421449d7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8e5e42faf590a8b872777e17cb02f39fcf081416/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| **Atomaton Patrol** | (all) | 557 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 249 |
| Atomaton Patrol | `api graphql` | 205 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 37 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...3cd75a6f5631359c9c320dbc708ff5eefc5d2467` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 445 |
| Atomaton Manual Comment | `api graphql` | 158 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 131 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 67 |
| Atomaton Manual Comment | `run list` | 28 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 108 |
| Atomaton Run Watch | `api graphql` | 46 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| **Atomaton Entry** | (all) | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 10235 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 09:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 10:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 11:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 12:00 | 31 | 4410 | Atomaton Check: 673, Atomaton Run Watch: 179, Atomaton Validate PR: 400, Atomaton Patrol: 929, Atomaton Manual Comment: 986, Atomaton Runner: 897, Atomaton Deploy: 22, Atomaton PR Closed: 16, Atomaton Update: 298, Atomaton Deploy Entry: 2, Atomaton PR Entry: 6, Atomaton New Release: 2 |
| 2026-12-22 13:00 | 45 | 8418 | Atomaton Validate PR: 316, Atomaton Runner: 4870, Atomaton Check: 1349, Atomaton Deploy: 3, Atomaton Patrol: 1060, Atomaton Run Watch: 290, Atomaton Manual Comment: 528, Atomaton New Release: 2 |
| 2026-12-22 14:00 | 36 | 4278 | Atomaton Runner: 2812, Atomaton Check: 1019, Atomaton Manual Comment: 40, Atomaton Run Watch: 23, Atomaton Validate PR: 374, Atomaton Entry: 6, Atomaton New Release: 2, Atomaton Patrol: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51057753443#1** |  |  | 25 | 46 |
| 51057753443 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51057753443 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51057753443 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51053210245#1** |  |  | 1 |  |
| 51053210245 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51057686748#1** |  |  | 24 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51057686748 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51057686748 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/compare/bc42d7f43563aca436356b383559d0a09801d90a...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51054340774#1** |  |  | 6 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `issue comment` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51053202191#1** |  |  | 5 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51054359347#1** |  |  | 2 |  |
| 51054359347 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51054359347 | Atomaton New Release / notify | `pr list` | 1 |  |
| **51053508500#1** |  |  | 3 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...dbd366931ef252d0efc83a32df469359ffe7e98e` | 1 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51054328741#1** |  |  | 0 |  |
| **51046593239#1** |  |  | 459 | -4 |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51046593239 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51053264889#1** |  |  | 17 | 1 |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51053264889 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51053264889 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053264889 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51042060357#1** |  |  | 2 |  |
| 51042060357 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51042060357 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51040763588#1** |  |  | 459 | 2 |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51040763588 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51034898378#1** |  |  | 459 | -4 |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51034898378 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51030407057#1** |  |  | 2 |  |
| 51030407057 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51030407057 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51029135724#1** |  |  | 459 | 2 |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51029135724 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51023084659#1** |  |  | 459 | 2 |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51023084659 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51018912817#1** |  |  | 2 |  |
| 51018912817 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51018912817 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51017415420#1** |  |  | 459 | 2 |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51017415420 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51011489477#1** |  |  | 459 | 2 |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51011489477 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51006755587#1** |  |  | 312 | 138 |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 109 |  |
| 51006755587 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51006755587 | Atomaton Runner / run | `run list` | 12 |  |
| 51006755587 | Atomaton Runner / run | `pr view` | 11 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51006755587 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51006755587 | Atomaton Runner / run | `label create` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51006755587 | Atomaton Runner / run | `pr list` | 1 |  |
