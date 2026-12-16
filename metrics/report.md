# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,206 | 1.7% | 116 | 5,108 | 12 | 10.3 |
| Last 30 days | 2,616 | 4.8% | 168 | 5,108 | 13 | 11.7 |
| Last year | 3,396 | 5.4% | 201 | 10,246 | 13 | 13.2 |
| All time | 3,396 | 5.4% | 201 | 10,246 | 13 | 13.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,212 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

516 sessions.

**Ran to an end without a report:** 147 of 510 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**985,400,875 tokens** over 544 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 543 of 544 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 972,650 | 3,898,048 | 11,979,849 | 30,306,423 | 985,400,875 |
| messages per session | 106 | 245 | 331 | 523 | 62,792 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 193 | 37.4% |
| `reviewer` | 177 | 34.3% |
| `atomaton` | 126 | 24.4% |
| `architect` | 13 | 2.5% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,395 | 315 | 176 | 2.4% |
| `read` | 6,663 | 60 | 6 | 0.9% |
| `grep` | 3,315 | 43 | 2 | 1.3% |
| `edit` | 1,937 | 48 | 1 | 2.5% |
| `fetch` | 524 | 54 | 1 | 10.3% |
| `load_skill` | 459 | 1 | 1 | 0.2% |
| `get_pr` | 428 | 5 | 1 | 1.2% |
| `get_check_runs` | 420 | 16 | 0 | 3.8% |
| `get_issue_comments` | 413 | 0 | 1 | 0% |
| `check_merge_readiness` | 381 | 6 | 0 | 1.6% |
| `commit_and_push` | 373 | 35 | 1 | 9.4% |
| `write` | 332 | 4 | 0 | 1.2% |
| `get_issue` | 312 | 0 | 0 | 0% |
| `create_pr` | 251 | 30 | 1 | 12% |
| `get_pr_diff` | 235 | 1 | 0 | 0.4% |
| `get_branch` | 213 | 4 | 0 | 1.9% |
| `request_close_issue` | 172 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 170 | 1 | 0 | 0.6% |
| `glob` | 159 | 0 | 1 | 0% |
| `merge_pr` | 140 | 2 | 0 | 1.4% |
| `update_pr` | 137 | 12 | 0 | 8.8% |
| `list` | 114 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 96 | 0 | 0 | 0% |
| `search_issues` | 91 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 85 | 2 | 1 | 2.4% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `merge_base_into_branch` | 44 | 10 | 0 | 22.7% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,923 | 74.1% |
| `edit` | 1,620 | 12.1% |
| `search` | 957 | 7.1% |
| `open` | 516 | 3.9% |
| `verify` | 379 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 249 | 54.2% |
| `japanese` | 184 | 40.1% |
| `invariant-shape` | 11 | 2.4% |
| `web-search` | 6 | 1.3% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,164 sessions.

**Ran to an end without a report:** 334 of 1,125 sessions whose last run the core recorded as `completed` — 29.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,269,632,609 tokens** over 1,146 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,145 of 1,146 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,132,897 | 4,247,021 | 11,979,849 | 35,882,108 | 2,269,632,609 |
| messages per session | 109 | 245 | 355 | 598 | 147,633 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 428 | 36.8% |
| `engineer` | 395 | 33.9% |
| `atomaton` | 316 | 27.1% |
| `architect` | 17 | 1.5% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,891 | 651 | 431 | 2.3% |
| `read` | 17,945 | 151 | 17 | 0.8% |
| `grep` | 8,850 | 106 | 19 | 1.2% |
| `edit` | 5,193 | 127 | 1 | 2.4% |
| `fetch` | 1,334 | 96 | 1 | 7.2% |
| `load_skill` | 1,281 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,043 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,025 | 1 | 2 | 0.1% |
| `get_pr` | 1,017 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 863 | 10 | 0 | 1.2% |
| `get_issue` | 850 | 1 | 2 | 0.1% |
| `commit_and_push` | 789 | 59 | 1 | 7.5% |
| `write` | 671 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 580 | 4 | 0 | 0.7% |
| `create_pr` | 558 | 65 | 1 | 11.6% |
| `glob` | 527 | 0 | 1 | 0% |
| `get_pr_diff` | 516 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 391 | 4 | 0 | 1% |
| `merge_pr` | 345 | 2 | 0 | 0.6% |
| `search_issues` | 272 | 1 | 0 | 0.4% |
| `search_code` | 267 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `create_sub_issue` | 173 | 5 | 1 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 121 | 0 | 4 | 0% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `launch_sub_agent` | 104 | 2 | 0 | 1.9% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 29 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,087 | 73% |
| `edit` | 3,032 | 10.5% |
| `search` | 2,559 | 8.9% |
| `open` | 1,191 | 4.1% |
| `verify` | 1,022 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 53.3% |
| `japanese` | 530 | 41.4% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 16 | 1.2% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `writing/japanese` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,464 sessions.

**Ran to an end without a report:** 389 of 1,412 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,380,567,626 tokens** over 1,536 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,533 of 1,536 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,188,909 | 4,879,775 | 17,629,142 | 73,718,100 | 3,380,567,626 |
| messages per session | 112 | 266 | 450 | 731 | 199,107 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 552 | 37.7% |
| `engineer` | 492 | 33.6% |
| `atomaton` | 394 | 26.9% |
| `architect` | 18 | 1.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,162 | 819 | 552 | 2.2% |
| `read` | 24,086 | 183 | 17 | 0.8% |
| `grep` | 13,624 | 218 | 39 | 1.6% |
| `edit` | 7,353 | 162 | 1 | 2.2% |
| `fetch` | 2,376 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,382 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,366 | 15 | 3 | 1.1% |
| `load_skill` | 1,362 | 10 | 1 | 0.7% |
| `get_issue` | 1,210 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,070 | 10 | 0 | 0.9% |
| `commit_and_push` | 985 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 785 | 4 | 0 | 0.5% |
| `create_pr` | 728 | 120 | 1 | 16.5% |
| `get_pr_diff` | 655 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 493 | 5 | 0 | 1% |
| `merge_pr` | 410 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 1 | 3 | 0.2% |
| `search_code` | 319 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 195 | 5 | 1 | 2.6% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 130 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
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
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,696 | 74.5% |
| `edit` | 3,664 | 9.9% |
| `search` | 3,086 | 8.3% |
| `open` | 1,454 | 3.9% |
| `verify` | 1,262 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.4% |
| `japanese` | 530 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,579 sessions.

**Ran to an end without a report:** 389 of 1,412 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,380,567,626 tokens** over 1,536 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,533 of 1,536 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,188,909 | 4,879,775 | 17,629,142 | 73,718,100 | 3,380,567,626 |
| messages per session | 105 | 258 | 445 | 731 | 199,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 573 | 36.3% |
| `reviewer` | 561 | 35.5% |
| `atomaton` | 418 | 26.5% |
| `architect` | 18 | 1.1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,162 | 819 | 552 | 2.2% |
| `read` | 24,086 | 183 | 17 | 0.8% |
| `grep` | 13,624 | 218 | 39 | 1.6% |
| `edit` | 7,353 | 162 | 1 | 2.2% |
| `fetch` | 2,376 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,382 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,366 | 15 | 3 | 1.1% |
| `load_skill` | 1,362 | 10 | 1 | 0.7% |
| `get_issue` | 1,210 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,070 | 10 | 0 | 0.9% |
| `commit_and_push` | 985 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 785 | 4 | 0 | 0.5% |
| `create_pr` | 728 | 120 | 1 | 16.5% |
| `get_pr_diff` | 655 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 493 | 5 | 0 | 1% |
| `merge_pr` | 410 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 1 | 3 | 0.2% |
| `search_code` | 319 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 195 | 5 | 1 | 2.6% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 130 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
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
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,696 | 74.5% |
| `edit` | 3,664 | 9.9% |
| `search` | 3,086 | 8.3% |
| `open` | 1,454 | 3.9% |
| `verify` | 1,262 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.4% |
| `japanese` | 530 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-16 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-16 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-16 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
