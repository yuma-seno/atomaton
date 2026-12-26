# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,247 | 4.5% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,390 | 4% | 105 | 7,497 | 10 | 9.8 |
| Last year | 7,260 | 4.6% | 119 | 10,246 | 10 | 10.7 |
| All time | 7,260 | 4.6% | 119 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,925 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

951 sessions.

**Ran to an end without a report:** 257 of 933 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,081,450,266 tokens** over 1,329 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 1,320 of 1,329 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 483,642 | 1,639,544 | 5,663,406 | 14,418,214 | 1,081,450,266 |
| messages per session | 83 | 143 | 283 | 592 | 81,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 389 | 40.9% |
| `engineer` | 327 | 34.4% |
| `atomaton` | 192 | 20.2% |
| `architect` | 43 | 4.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,612 | 381 | 139 | 4% |
| `read` | 7,842 | 112 | 3 | 1.4% |
| `grep` | 3,661 | 247 | 4 | 6.7% |
| `check_merge_readiness` | 1,178 | 42 | 2 | 3.6% |
| `load_skill` | 1,040 | 14 | 2 | 1.3% |
| `get_issue_comments` | 932 | 17 | 2 | 1.8% |
| `get_job_log` | 876 | 7 | 0 | 0.8% |
| `edit` | 765 | 8 | 0 | 1% |
| `commit_and_push` | 681 | 60 | 3 | 8.8% |
| `get_pr` | 561 | 9 | 0 | 1.6% |
| `get_issue` | 548 | 5 | 0 | 0.9% |
| `merge_base_into_branch` | 510 | 63 | 6 | 12.4% |
| `get_pr_diff` | 466 | 2 | 0 | 0.4% |
| `list_workflow_runs` | 461 | 21 | 1 | 4.6% |
| `create_pr` | 423 | 88 | 1 | 20.8% |
| `get_workflow_run` | 369 | 9 | 1 | 2.4% |
| `search_issues` | 292 | 0 | 0 | 0% |
| `get_check_runs` | 268 | 13 | 0 | 4.9% |
| `update_pr` | 250 | 6 | 0 | 2.4% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `delegate` | 215 | 0 | 0 | 0% |
| `fetch` | 214 | 12 | 0 | 5.6% |
| `get_branch` | 190 | 4 | 1 | 2.1% |
| `merge_pr` | 156 | 2 | 0 | 1.3% |
| `write` | 148 | 3 | 0 | 2% |
| `create_sub_issue` | 142 | 6 | 1 | 4.2% |
| `glob` | 130 | 2 | 0 | 1.5% |
| `search_code` | 124 | 0 | 0 | 0% |
| `get_pr_reviews` | 112 | 0 | 0 | 0% |
| `delegate_large` | 109 | 0 | 0 | 0% |
| `read_public_thread` | 95 | 0 | 0 | 0% |
| `list_prs` | 94 | 0 | 1 | 0% |
| `delegate_readonly_large` | 92 | 0 | 0 | 0% |
| `launch_sub_agent` | 91 | 13 | 1 | 14.3% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `get_issue_family` | 55 | 0 | 0 | 0% |
| `list` | 53 | 2 | 0 | 3.8% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `list_issues` | 32 | 0 | 0 | 0% |
| `search_public_issues` | 32 | 0 | 0 | 0% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `publish_draft` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,515 | 67.8% |
| `edit` | 1,753 | 18.2% |
| `open` | 700 | 7.3% |
| `search` | 393 | 4.1% |
| `verify` | 251 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 541 | 52% |
| `conventions` | 269 | 25.9% |
| `testing` | 96 | 9.2% |
| `object-design` | 69 | 6.6% |
| `invariant-shape` | 56 | 5.4% |
| `reference-repos` | 4 | 0.4% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |

## Last 30 days

2,347 sessions.

**Ran to an end without a report:** 604 of 2,289 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,436,630,307 tokens** over 2,779 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 2,754 of 2,779 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 587,974 | 2,766,710 | 9,765,436 | 35,882,108 | 3,436,630,307 |
| messages per session | 87 | 213 | 337 | 598 | 238,245 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 891 | 38% |
| `engineer` | 789 | 33.6% |
| `atomaton` | 562 | 23.9% |
| `architect` | 97 | 4.1% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,542 | 1,097 | 597 | 2.8% |
| `read` | 26,086 | 290 | 20 | 1.1% |
| `grep` | 12,874 | 415 | 26 | 3.2% |
| `edit` | 6,005 | 134 | 1 | 2.2% |
| `load_skill` | 2,370 | 15 | 4 | 0.6% |
| `check_merge_readiness` | 2,169 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,978 | 19 | 4 | 1% |
| `get_pr` | 1,606 | 15 | 4 | 0.9% |
| `commit_and_push` | 1,577 | 122 | 5 | 7.7% |
| `fetch` | 1,537 | 108 | 1 | 7% |
| `get_issue` | 1,438 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,316 | 52 | 0 | 4% |
| `create_pr` | 1,120 | 197 | 3 | 17.6% |
| `get_pr_diff` | 1,007 | 3 | 0 | 0.3% |
| `get_job_log` | 928 | 11 | 1 | 1.2% |
| `write` | 839 | 13 | 0 | 1.5% |
| `get_branch` | 795 | 9 | 1 | 1.1% |
| `request_close_issue` | 687 | 8 | 0 | 1.2% |
| `glob` | 679 | 3 | 1 | 0.4% |
| `list` | 635 | 6 | 0 | 0.9% |
| `search_issues` | 628 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 623 | 76 | 9 | 12.2% |
| `merge_pr` | 576 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 561 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 507 | 21 | 1 | 4.1% |
| `update_pr` | 487 | 26 | 0 | 5.3% |
| `search_code` | 463 | 0 | 2 | 0% |
| `get_workflow_run` | 412 | 9 | 3 | 2.2% |
| `create_sub_issue` | 358 | 14 | 2 | 3.9% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_pr_review_comments` | 284 | 0 | 1 | 0% |
| `launch_sub_agent` | 223 | 17 | 1 | 7.6% |
| `list_prs` | 218 | 0 | 5 | 0% |
| `delegate_large` | 165 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 142 | 0 | 0 | 0% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `read_public_thread` | 101 | 0 | 0 | 0% |
| `sync_branch` | 74 | 23 | 0 | 31.1% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
| `get_issue_family` | 55 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `publish_draft` | 30 | 6 | 0 | 20% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,215 | 71.4% |
| `edit` | 4,976 | 12.6% |
| `search` | 3,043 | 7.7% |
| `open` | 1,988 | 5% |
| `verify` | 1,320 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,108 | 46.8% |
| `conventions` | 978 | 41.3% |
| `testing` | 96 | 4.1% |
| `invariant-shape` | 74 | 3.1% |
| `object-design` | 69 | 2.9% |
| `web-search` | 16 | 0.7% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,679 sessions.

**Ran to an end without a report:** 670 of 2,608 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,599,303,294 tokens** over 3,203 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,176 of 3,203 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,168,414 | 11,546,188 | 73,718,100 | 4,599,303,294 |
| messages per session | 90 | 228 | 397 | 731 | 293,269 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,029 | 38.4% |
| `engineer` | 902 | 33.7% |
| `atomaton` | 642 | 24% |
| `architect` | 98 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,459 | 1,279 | 720 | 2.6% |
| `read` | 32,713 | 324 | 20 | 1% |
| `grep` | 17,937 | 527 | 46 | 2.9% |
| `edit` | 8,318 | 179 | 1 | 2.2% |
| `fetch` | 2,616 | 207 | 1 | 7.9% |
| `load_skill` | 2,475 | 24 | 4 | 1% |
| `check_merge_readiness` | 2,397 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,342 | 19 | 14 | 0.8% |
| `get_pr` | 1,977 | 24 | 4 | 1.2% |
| `get_issue` | 1,805 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,795 | 132 | 5 | 7.4% |
| `get_check_runs` | 1,679 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,312 | 258 | 3 | 19.7% |
| `get_pr_diff` | 1,153 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,014 | 4 | 2 | 0.4% |
| `get_branch` | 1,008 | 9 | 1 | 0.9% |
| `get_job_log` | 928 | 11 | 1 | 1.2% |
| `request_close_issue` | 804 | 9 | 0 | 1.1% |
| `search_issues` | 762 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 656 | 1 | 0 | 0.2% |
| `merge_pr` | 651 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 628 | 76 | 9 | 12.1% |
| `search_code` | 515 | 0 | 2 | 0% |
| `list_workflow_runs` | 507 | 21 | 1 | 4.1% |
| `update_pr` | 487 | 26 | 0 | 5.3% |
| `get_workflow_run` | 412 | 9 | 3 | 2.2% |
| `create_sub_issue` | 380 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 344 | 3 | 0 | 0.9% |
| `list_prs` | 286 | 0 | 5 | 0% |
| `launch_sub_agent` | 249 | 19 | 1 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 173 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 152 | 0 | 0 | 0% |
| `delegate_readonly_large` | 150 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 101 | 0 | 0 | 0% |
| `sync_branch` | 90 | 30 | 0 | 33.3% |
| `list_issues` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 55 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,346 | 72.9% |
| `edit` | 5,705 | 11.8% |
| `search` | 3,580 | 7.4% |
| `open` | 2,261 | 4.7% |
| `verify` | 1,567 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,108 | 41.3% |
| `conventions` | 982 | 36.6% |
| `project/conventions` | 241 | 9% |
| `testing` | 96 | 3.6% |
| `invariant-shape` | 74 | 2.8% |
| `object-design` | 69 | 2.6% |
| `writing/japanese` | 33 | 1.2% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,856 sessions.

**Ran to an end without a report:** 670 of 2,608 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 177 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,599,303,294 tokens** over 3,203 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,176 of 3,203 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,168,414 | 11,546,188 | 73,718,100 | 4,599,303,294 |
| messages per session | 85 | 223 | 394 | 731 | 294,085 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,056 | 37% |
| `engineer` | 1,022 | 35.8% |
| `atomaton` | 667 | 23.4% |
| `architect` | 102 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,459 | 1,279 | 720 | 2.6% |
| `read` | 32,713 | 324 | 20 | 1% |
| `grep` | 17,937 | 527 | 46 | 2.9% |
| `edit` | 8,318 | 179 | 1 | 2.2% |
| `fetch` | 2,616 | 207 | 1 | 7.9% |
| `load_skill` | 2,475 | 24 | 4 | 1% |
| `check_merge_readiness` | 2,397 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,342 | 19 | 14 | 0.8% |
| `get_pr` | 1,977 | 24 | 4 | 1.2% |
| `get_issue` | 1,805 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,795 | 132 | 5 | 7.4% |
| `get_check_runs` | 1,679 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,312 | 258 | 3 | 19.7% |
| `get_pr_diff` | 1,153 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,014 | 4 | 2 | 0.4% |
| `get_branch` | 1,008 | 9 | 1 | 0.9% |
| `get_job_log` | 928 | 11 | 1 | 1.2% |
| `request_close_issue` | 804 | 9 | 0 | 1.1% |
| `search_issues` | 762 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 656 | 1 | 0 | 0.2% |
| `merge_pr` | 651 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 628 | 76 | 9 | 12.1% |
| `search_code` | 515 | 0 | 2 | 0% |
| `list_workflow_runs` | 507 | 21 | 1 | 4.1% |
| `update_pr` | 487 | 26 | 0 | 5.3% |
| `get_workflow_run` | 412 | 9 | 3 | 2.2% |
| `create_sub_issue` | 380 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 344 | 3 | 0 | 0.9% |
| `list_prs` | 286 | 0 | 5 | 0% |
| `launch_sub_agent` | 249 | 19 | 1 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 173 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 152 | 0 | 0 | 0% |
| `delegate_readonly_large` | 150 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 101 | 0 | 0 | 0% |
| `sync_branch` | 90 | 30 | 0 | 33.3% |
| `list_issues` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 55 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `search_public_issues` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,346 | 72.9% |
| `edit` | 5,705 | 11.8% |
| `search` | 3,580 | 7.4% |
| `open` | 2,261 | 4.7% |
| `verify` | 1,567 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,108 | 41.3% |
| `conventions` | 982 | 36.6% |
| `project/conventions` | 241 | 9% |
| `testing` | 96 | 3.6% |
| `invariant-shape` | 74 | 2.8% |
| `object-design` | 69 | 2.6% |
| `writing/japanese` | 33 | 1.2% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-26 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-26 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-26 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-26 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-26 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-26 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-26 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 139 | 1406 | 10.1 | `api graphql` 241, `pr view` 173, `api repos/:repo/issues/:n/comments` 140, `api repos/:repo/actions/runs` 139, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 139, `api repos/:repo/pulls/:n/files` 139, `api repos/:repo/rules/branches/main` 53, `api repos/:repo/rules/branches/atomaton/issue-2350` 45, `api repos/:repo/collaborators/yuma-seno/permission` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/rules/branches/atomaton/issue-1915` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 276 | 1205 | 4.4 | `api graphql` 929, `issue view` 276 |
| `atomaton-github-mcp/get_issue` | 144 | 731 | 5.1 | `api graphql` 587, `issue view` 144 |
| `atomaton-github-mcp/request_close_issue` | 24 | 572 | 23.8 | `api graphql` 296, `api repos/:repo/issues/:n/comments` 104, `api repos/:repo/issues/:n` 49, `issue comment` 38, `issue view` 24, `issue close` 15, `api repos/:repo/collaborators/yuma-seno/permission` 10, `workflow run` 8, `run list` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1 |
| `atomaton-github-mcp/merge_pr` | 23 | 527 | 22.9 | `api graphql` 126, `api repos/:repo/issues/:n/comments` 112, `api repos/:repo/issues/:n` 42, `pr view` 30, `workflow run` 24, `api repos/:repo/actions/runs` 22, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 22, `api repos/:repo/pulls/:n/files` 22, `api repos/:repo/pulls` 13, `pr merge` 13, `api repos/:repo/collaborators/yuma-seno/permission` 11, `api repos/:repo/rules/branches/main` 9, `issue comment` 9, `api repos/:repo/rules/branches/atomaton/issue-2350` 4, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `workflow view` 2, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/rules/branches/atomaton/issue-1915` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 35 | 474 | 13.5 | `api repos/:repo/issues/:n/comments` 102, `api graphql` 53, `api repos/:repo/collaborators` 34, `api repos/:repo/issues/:n` 34, `api repos/:repo/issues/comments/:n` 34, `api repos/:repo/pulls/:n/files` 34, `issue comment` 34, `pr create` 34, `run list` 34, `workflow run` 34, `api repos/:repo/pulls` 19, `api repos/:repo/actions/runs/:n/jobs` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_job_log` | 451 | 451 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 451 |
| `atomaton-mcp-server/launch_sub_agent` | 13 | 385 | 29.6 | `api graphql` 144, `api repos/:repo/issues/:n/comments` 94, `api repos/:repo/issues/:n` 45, `workflow run` 19, `issue comment` 16, `issue edit` 15, `label create` 15, `api repos/:repo/collaborators/yuma-seno/permission` 13, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `workflow view` 4, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-github-mcp/commit_and_push` | 71 | 364 | 5.1 | `pr list` 71, `api graphql` 55, `api repos/:repo/issues/:n/comments` 38, `api repos/:repo/pulls/:n/files` 38, `run list` 38, `workflow run` 38, `api repos/:repo/pulls` 19, `api repos/:repo/actions/runs/:n/jobs` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/refs` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1 |
| `atomaton-search-mcp/search_issues` | 59 | 323 | 5.5 | `api repos/:repo/issues/:n/comments` 214, `api repos/:repo/issues` 107, `api rate_limit` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 112 | 272 | 2.4 | `api repos/:repo/issues/:n` 112, `api repos/:repo/issues/:n/comments` 112, `api repos/:repo/pulls/:n/reviews` 48 |
| `atomaton-github-mcp/create_sub_issue` | 28 | 252 | 9.0 | `api graphql` 84, `api repos/:repo/collaborators` 28, `api repos/:repo/issues/:n` 28, `api repos/:repo/issues/:n/comments` 28, `issue create` 28, `issue list` 28, `label create` 28 |
| `atomaton-github-mcp/update_pr` | 35 | 175 | 5.0 | `api repos/:repo/collaborators` 35, `api repos/:repo/issues/:n` 35, `api repos/:repo/issues/:n/comments` 35, `pr edit` 35, `pr view` 35 |
| `atomaton-github-mcp/get_pr` | 118 | 118 | 1.0 | `pr view` 118 |
| `atomaton-github-mcp/merge_base_into_branch` | 18 | 105 | 5.8 | `api graphql` 22, `pr list` 14, `pr view` 11, `api repos/:repo/issues/:n/comments` 9, `api repos/:repo/pulls/:n/files` 9, `run list` 9, `workflow run` 9, `api repos/:repo/pulls` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/actions/runs/:n/jobs` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 2 |
| `atomaton-github-mcp/get_workflow_run` | 52 | 104 | 2.0 | `api repos/:repo/actions/runs/:n` 52, `api repos/:repo/actions/runs/:n/jobs` 52 |
| `atomaton-github-public-mcp/search_public_issues` | 39 | 78 | 2.0 | `api rate_limit` 39, `api search/issues` 39 |
| `atomaton-github-mcp/get_pr_diff` | 75 | 75 | 1.0 | `api repos/:repo/pulls/:n` 75 |
| `atomaton-github-mcp/get_pr_reviews` | 54 | 54 | 1.0 | `pr view` 54 |
| `atomaton-github-mcp/list_workflow_runs` | 38 | 38 | 1.0 | `api repos/:repo/actions/runs` 20, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 12, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 3 |
| `atomaton-github-mcp/get_check_runs` | 32 | 32 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_branch` | 18 | 18 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2350` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2397` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/list_prs` | 9 | 12 | 1.3 | `pr list` 9, `api graphql` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 2 | 3 | 1.5 | `issue list` 2, `api graphql` 1 |
| `atomaton-files-mcp/read` | 2728 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 1901 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 874 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 669 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 656 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 123 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 46 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 31 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 25 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 22 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 21 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 18 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 14 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 14 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 8 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2796 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 902 |
| Atomaton Runner | `api graphql` | 531 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 315 |
| Atomaton Runner | `run list` | 231 |
| Atomaton Runner | `pr view` | 106 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 60 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 60 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 41 |
| Atomaton Runner | `api rate_limit` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 33 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 30 |
| Atomaton Runner | `pr list` | 30 |
| Atomaton Runner | `api repos/:repo/collaborators` | 28 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 26 |
| Atomaton Runner | `workflow run` | 24 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 16 |
| Atomaton Runner | `issue view` | 16 |
| Atomaton Runner | `api repos/:repo/pulls` | 13 |
| Atomaton Runner | `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 9 |
| Atomaton Runner | `label create` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1915` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` | 4 |
| Atomaton Runner | `pr edit` | 4 |
| Atomaton Runner | `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 3 |
| Atomaton Runner | `api repos/:repo/issues` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `issue create` | 3 |
| Atomaton Runner | `issue list` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `issue edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2286` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2397` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 850 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 301 |
| Atomaton Patrol | `api graphql` | 287 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 120 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 43 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 32 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/04deada61cc89f028a125f02f238c0fbcb440007/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/424fe278bf4a804ec3d9cb18e3030da897d64cc1/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1915` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 515 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 80 |
| Atomaton Validate PR | `pr view` | 66 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api graphql` | 46 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 34 |
| Atomaton Validate PR | `workflow run` | 19 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 6 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/424fe278bf4a804ec3d9cb18e3030da897d64cc1/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/57509440e39d95ae302d8b34b62a3c35fbd4f515/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0839082c4232ea848f61d2cea60cc12d8d81420c...0560b2e9aa7f63a6806a5325e360ec828c2f453a` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/6d7ae975a52377d199b9dca65ef6b05be0c41721...99334aa4ad9284f9d8f6a546e31df5264060d946` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...4addeb3f321277b9e91a604c869df4b6406f071b` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...0d62e4d136de2b5ec122567f27a058a85c62d449` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/04deada61cc89f028a125f02f238c0fbcb440007/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/424fe278bf4a804ec3d9cb18e3030da897d64cc1/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6f5652672a4a800add9fbec65c2f74d6b8bdaf86/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7e379ed041b3f0d17cebfc48ee84e0225e77c6e4/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0839082c4232ea848f61d2cea60cc12d8d81420c...04deada61cc89f028a125f02f238c0fbcb440007` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0839082c4232ea848f61d2cea60cc12d8d81420c...82280c0f063841e9c98929bc13deda2bfbf7e2a3` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...0f69b4ff76f26985b17169402cb58441d8b92931` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...6f5652672a4a800add9fbec65c2f74d6b8bdaf86` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...c1229a5ec6dd0622cd4437ce514447d200ca9fad` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1915` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...aea7bc57bfacafc9f126ea3bc6492b8628cf08a4` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...cda18413c94bdbbef4952103787c84ab0c3b782f` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/dee53d85db6b4953b6989688ee3d56859c863ef6...aea7bc57bfacafc9f126ea3bc6492b8628cf08a4` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...424fe278bf4a804ec3d9cb18e3030da897d64cc1` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 220 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 54 |
| Atomaton Manual Comment | `api graphql` | 47 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `run list` | 29 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue list` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton Entry** | (all) | 100 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Entry | `api graphql` | 19 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 18 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api rate_limit` | 3 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` | 1 |
| Atomaton Entry | `api repos/:repo/issues` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Entry | `api search/issues` | 1 |
| Atomaton Entry | `pr list` | 1 |
| **Atomaton Check** | (all) | 70 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Check | `pr view` | 10 |
| Atomaton Check | `run list` | 10 |
| Atomaton Check | `workflow run` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Check | `api repos/:repo/commits/04deada61cc89f028a125f02f238c0fbcb440007/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/424fe278bf4a804ec3d9cb18e3030da897d64cc1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/57509440e39d95ae302d8b34b62a3c35fbd4f515/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6f5652672a4a800add9fbec65c2f74d6b8bdaf86/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 1 |
| **Atomaton Merge Queue** | (all) | 41 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Merge Queue | `pr view` | 5 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Merge Queue | `api graphql` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `run list` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/7e379ed041b3f0d17cebfc48ee84e0225e77c6e4/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...7e379ed041b3f0d17cebfc48ee84e0225e77c6e4` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 29 |
| Atomaton PR Closed | `api graphql` | 11 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/57509440e39d95ae302d8b34b62a3c35fbd4f515/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/436594ece9cbb3950e206adedd33c6d2225c0438...dee53d85db6b4953b6989688ee3d56859c863ef6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...ec73a5e20e6c64bd7c05fddf8230fe4e48da6a15` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 4639 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 13:00 | 31 | 2887 | 737 | Atomaton Validate PR: 184, Atomaton Runner: 1429, Atomaton Manual Comment: 355, Atomaton Check: 19, Atomaton Patrol: 875, Atomaton New Release: 2, Atomaton Merge Queue: 20, Atomaton Entry: 3 |
| 2026-12-26 14:00 | 58 | 4125 | 937 | Atomaton Run Watch: 13, Atomaton Manual Comment: 132, Atomaton Check: 76, Atomaton Entry: 123, Atomaton Runner: 2381, Atomaton Patrol: 1068, Atomaton Validate PR: 279, Atomaton Merge Queue: 35, Atomaton PR Entry: 9, Atomaton Deploy Entry: 0, Atomaton New Release: 2, Atomaton Deploy: 7 |
| 2026-12-26 15:00 | 105 | 6862 | 1544 | Atomaton Validate PR: 596, Atomaton Check: 194, Atomaton Runner: 3822, Atomaton Patrol: 1418, Atomaton Entry: 1, Atomaton Manual Comment: 669, Atomaton Sub-Issue Closed: 25, Atomaton PR Closed: 19, Atomaton Merge Queue: 82, Atomaton Deploy: 8, Atomaton PR Entry: 5, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 85 | 5844 | 1397 | Atomaton Validate PR: 679, Atomaton Entry: 1, Atomaton Merge Queue: 128, Atomaton Patrol: 1591, Atomaton New Release: 2, Atomaton Check: 92, Atomaton Runner: 3190, Atomaton Deploy: 10, Atomaton Manual Comment: 103, Atomaton Sub-Issue Closed: 43, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5 |
| 2026-12-26 17:00 | 67 | 4773 | 1164 | Atomaton Validate PR: 379, Atomaton Run Watch: 18, Atomaton Entry: 202, Atomaton Manual Comment: 495, Atomaton Check: 98, Atomaton Runner: 2270, Atomaton Patrol: 1267, Atomaton PR Closed: 7, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton PR Entry: 9, Atomaton Update: 19, Atomaton New Release: 4 |
| 2026-12-26 18:00 | 58 | 3995 | 873 | Atomaton Validate PR: 405, Atomaton PR Closed: 29, Atomaton Patrol: 850, Atomaton Check: 58, Atomaton Deploy: 11, Atomaton Runner: 2388, Atomaton Manual Comment: 210, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton Merge Queue: 41 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 13:00 | 4604 / 5000 | 4746 / 5000 | 25 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4426 / 5000 | 4586 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 3988 / 5000 | 4421 / 5000 | 24 / 30 | 10 / 10 | 4739 / 5000 | 4903 / 5000 |
| 2026-12-26 16:00 | 4008 / 5000 | 4308 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 17:00 | 4088 / 5000 | 4445 / 5000 | 27 / 30 | 10 / 10 | 4755 / 5000 | 4870 / 5000 |
| 2026-12-26 18:00 | 4029 / 5000 | 4410 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51989597436#1** |  |  | 40 | 8 |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` | 2 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51989597436 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51982759468#1** |  |  | 247 | 35 | -147 | -132 |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 132 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51982759468 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51982759468 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` | 3 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51982759468 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51982759468 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 1 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51982759468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51982759468 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51989817114#1** |  |  | 0 | 0 |  |  |
| **51989717382#1** |  |  | 8 | 1 |  |  |
| 51989717382 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` | 2 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51989717382 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51988914765#1** |  |  | 150 | 31 | 164 | 101 |
| 51988914765 | Atomaton Runner / run | `api graphql` | 56 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51988914765 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 4 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/pulls` | 4 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51988914765 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51988914765 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51988914765 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51989962690#1** |  |  | 0 | 0 |  |  |
| **51989069797#1** |  |  | 178 | 35 | 149 | 88 |
| 51989069797 | Atomaton Runner / run | `api graphql` | 38 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 19 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51989069797 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51989069797 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` | 6 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1915` | 6 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` | 4 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51989069797 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51989069797 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51989069797 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51989069797 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51985940059#1** |  |  | 177 | 30 | 563 | 345 |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 82 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51985940059 | Atomaton Runner / run | `run list` | 14 |  |  |  |
| 51985940059 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 3 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51985940059 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51985940059 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` | 1 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51985940059 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51985940059 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51990203579#1** |  |  | 13 | 1 |  |  |
| 51990203579 | Atomaton Validate PR / machinery | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...0d62e4d136de2b5ec122567f27a058a85c62d449` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` | 2 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...0d62e4d136de2b5ec122567f27a058a85c62d449` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51990203579 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51988282264#1** |  |  | 137 | 32 | 321 | 201 |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 46 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51988282264 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51988282264 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` | 3 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` | 1 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51988282264 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51988282264 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51989415656#1** |  |  | 176 | 24 | 183 | 132 |
| 51989415656 | Atomaton Runner / run | `api graphql` | 55 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 38 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51989415656 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51989415656 | Atomaton Runner / run | `label create` | 5 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/collaborators` | 4 |  |  |  |
| 51989415656 | Atomaton Runner / run | `issue view` | 4 |  |  |  |
| 51989415656 | Atomaton Runner / run | `issue create` | 3 |  |  |  |
| 51989415656 | Atomaton Runner / run | `issue list` | 3 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51989415656 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51989415656 | Atomaton Runner / run | `issue edit` | 2 |  |  |  |
| 51989415656 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-2286` | 1 |  |  |  |
| 51989415656 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51989415656 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51990565694#1** |  |  | 0 | 0 |  |  |
| **51989919845#1** |  |  | 125 | 32 | 136 | 93 |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51989919845 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51989919845 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 5 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` | 5 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` | 3 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51989919845 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51990552183#1** |  |  | 21 | 4 |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 2 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990552183 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51990621291#1** |  |  | 13 | 1 |  |  |
| 51990621291 | Atomaton Validate PR / machinery | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...c1229a5ec6dd0622cd4437ce514447d200ca9fad` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` | 2 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...c1229a5ec6dd0622cd4437ce514447d200ca9fad` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51990621291 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51990725988#1** |  |  | 72 | 0 | -892 | 16 |
| 51990725988 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51990725988 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 62 |  |  |  |
| 51990725988 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51990725988 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51990725988 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51990725988 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51990851719#1** |  |  | 23 | 1 |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51990851719 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51990896900#1** |  |  | 18 | 1 |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/commits/7e379ed041b3f0d17cebfc48ee84e0225e77c6e4/check-runs` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...7e379ed041b3f0d17cebfc48ee84e0225e77c6e4` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990896900 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| **51990933024#1** |  |  | 8 | 1 |  |  |
| 51990933024 | Atomaton Validate PR / validate | `api repos/:repo/commits/7e379ed041b3f0d17cebfc48ee84e0225e77c6e4/check-runs` | 2 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51990933024 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51991080969#1** |  |  | 10 | 1 |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` | 2 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...0d62e4d136de2b5ec122567f27a058a85c62d449` | 1 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51991080969 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
