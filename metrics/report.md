# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,822 | 5.2% | 85 | 4,724 | 8 | 9.2 |
| Last 30 days | 5,809 | 4.5% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,643 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,643 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,312 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

833 sessions.

**Ran to an end without a report:** 232 of 816 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**902,164,557 tokens** over 1,274 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,259 of 1,274 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 430,295 | 1,561,926 | 4,279,520 | 9,592,390 | 902,164,557 |
| messages per session | 73 | 150 | 283 | 345 | 67,599 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 307 | 36.9% |
| `engineer` | 294 | 35.3% |
| `atomaton` | 186 | 22.3% |
| `architect` | 46 | 5.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,709 | 371 | 131 | 4.3% |
| `read` | 5,390 | 89 | 3 | 1.7% |
| `grep` | 3,160 | 251 | 6 | 7.9% |
| `check_merge_readiness` | 1,048 | 41 | 2 | 3.9% |
| `load_skill` | 699 | 13 | 2 | 1.9% |
| `get_issue_comments` | 698 | 16 | 2 | 2.3% |
| `commit_and_push` | 627 | 61 | 4 | 9.7% |
| `edit` | 603 | 9 | 0 | 1.5% |
| `merge_base_into_branch` | 509 | 63 | 9 | 12.4% |
| `get_issue` | 451 | 5 | 0 | 1.1% |
| `get_pr` | 446 | 9 | 1 | 2% |
| `list_workflow_runs` | 428 | 21 | 1 | 4.9% |
| `create_pr` | 420 | 98 | 2 | 23.3% |
| `get_pr_diff` | 396 | 2 | 0 | 0.5% |
| `get_job_log` | 342 | 6 | 1 | 1.8% |
| `get_workflow_run` | 312 | 9 | 3 | 2.9% |
| `search_issues` | 271 | 0 | 0 | 0% |
| `delegate` | 233 | 1 | 0 | 0.4% |
| `request_close_issue` | 228 | 4 | 0 | 1.8% |
| `get_check_runs` | 221 | 13 | 0 | 5.9% |
| `update_pr` | 205 | 6 | 0 | 2.9% |
| `fetch` | 199 | 13 | 0 | 6.5% |
| `get_branch` | 184 | 4 | 1 | 2.2% |
| `merge_pr` | 159 | 1 | 0 | 0.6% |
| `write` | 138 | 3 | 0 | 2.2% |
| `create_sub_issue` | 121 | 5 | 1 | 4.1% |
| `search_code` | 107 | 0 | 0 | 0% |
| `glob` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 85 | 12 | 1 | 14.1% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `get_issue_family` | 27 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,917 | 67.9% |
| `edit` | 1,542 | 17.7% |
| `open` | 654 | 7.5% |
| `search` | 389 | 4.5% |
| `verify` | 207 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 428 | 61.2% |
| `conventions` | 201 | 28.8% |
| `invariant-shape` | 26 | 3.7% |
| `testing` | 23 | 3.3% |
| `object-design` | 14 | 2% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,156 sessions.

**Ran to an end without a report:** 572 of 2,100 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,238,378,499 tokens** over 2,650 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,625 of 2,650 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 2,801,899 | 9,186,465 | 35,882,108 | 3,238,378,499 |
| messages per session | 85 | 218 | 337 | 598 | 221,262 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 787 | 36.5% |
| `engineer` | 734 | 34% |
| `atomaton` | 540 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,232 | 1,058 | 578 | 2.8% |
| `read` | 23,500 | 252 | 20 | 1.1% |
| `grep` | 12,212 | 390 | 26 | 3.2% |
| `edit` | 5,874 | 141 | 1 | 2.4% |
| `load_skill` | 2,008 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,003 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,730 | 17 | 4 | 1% |
| `fetch` | 1,535 | 110 | 1 | 7.2% |
| `commit_and_push` | 1,488 | 122 | 5 | 8.2% |
| `get_pr` | 1,476 | 15 | 4 | 1% |
| `get_issue` | 1,323 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,263 | 52 | 0 | 4.1% |
| `create_pr` | 1,081 | 200 | 3 | 18.5% |
| `get_pr_diff` | 933 | 3 | 0 | 0.3% |
| `write` | 826 | 13 | 0 | 1.6% |
| `get_branch` | 774 | 9 | 1 | 1.2% |
| `request_close_issue` | 674 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 610 | 75 | 9 | 12.3% |
| `search_issues` | 587 | 1 | 0 | 0.2% |
| `merge_pr` | 559 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 439 | 26 | 0 | 5.9% |
| `search_code` | 424 | 0 | 2 | 0% |
| `get_job_log` | 370 | 9 | 1 | 2.4% |
| `get_workflow_run` | 338 | 9 | 3 | 2.7% |
| `create_sub_issue` | 327 | 13 | 2 | 4% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `list_prs` | 210 | 0 | 5 | 0% |
| `launch_sub_agent` | 209 | 15 | 1 | 7.2% |
| `delegate_large` | 142 | 3 | 0 | 2.1% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 27 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,390 | 71.6% |
| `edit` | 4,693 | 12.3% |
| `search` | 3,000 | 7.8% |
| `open` | 1,895 | 5% |
| `verify` | 1,254 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 984 | 49% |
| `conventions` | 903 | 45% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 23 | 1.1% |
| `web-search` | 16 | 0.8% |
| `object-design` | 14 | 0.7% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,479 sessions.

**Ran to an end without a report:** 634 of 2,410 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,372,823,591 tokens** over 3,059 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,032 of 3,059 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,185,897 | 11,220,302 | 73,718,100 | 4,372,823,591 |
| messages per session | 89 | 232 | 397 | 731 | 274,823 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 922 | 37.2% |
| `engineer` | 841 | 33.9% |
| `atomaton` | 620 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,809 | 1,230 | 701 | 2.6% |
| `read` | 29,992 | 286 | 20 | 1% |
| `grep` | 17,193 | 502 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,596 | 208 | 1 | 8% |
| `check_merge_readiness` | 2,225 | 51 | 2 | 2.3% |
| `load_skill` | 2,109 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,092 | 17 | 14 | 0.8% |
| `get_pr` | 1,841 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,696 | 132 | 5 | 7.8% |
| `get_issue` | 1,690 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,618 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,263 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,076 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 987 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 786 | 9 | 0 | 1.1% |
| `search_issues` | 721 | 1 | 3 | 0.1% |
| `merge_pr` | 630 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 476 | 0 | 2 | 0% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 439 | 26 | 0 | 5.9% |
| `get_job_log` | 370 | 9 | 1 | 2.4% |
| `create_sub_issue` | 349 | 13 | 2 | 3.7% |
| `get_workflow_run` | 338 | 9 | 3 | 2.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 235 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_issue_family` | 27 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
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
| `other` | 34,237 | 73.1% |
| `edit` | 5,366 | 11.5% |
| `search` | 3,537 | 7.6% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,501 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 984 | 42.4% |
| `conventions` | 903 | 38.9% |
| `project/conventions` | 241 | 10.4% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 23 | 1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 14 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,617 sessions.

**Ran to an end without a report:** 634 of 2,410 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 138 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,372,823,591 tokens** over 3,059 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,032 of 3,059 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,185,897 | 11,220,302 | 73,718,100 | 4,372,823,591 |
| messages per session | 85 | 229 | 394 | 731 | 275,457 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 941 | 36% |
| `reviewer` | 935 | 35.7% |
| `atomaton` | 644 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,809 | 1,230 | 701 | 2.6% |
| `read` | 29,992 | 286 | 20 | 1% |
| `grep` | 17,193 | 502 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,596 | 208 | 1 | 8% |
| `check_merge_readiness` | 2,225 | 51 | 2 | 2.3% |
| `load_skill` | 2,109 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,092 | 17 | 14 | 0.8% |
| `get_pr` | 1,841 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,696 | 132 | 5 | 7.8% |
| `get_issue` | 1,690 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,618 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,263 | 258 | 3 | 20.4% |
| `get_pr_diff` | 1,076 | 6 | 0 | 0.6% |
| `write` | 1,031 | 15 | 0 | 1.5% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 987 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 786 | 9 | 0 | 1.1% |
| `search_issues` | 721 | 1 | 3 | 0.1% |
| `merge_pr` | 630 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 476 | 0 | 2 | 0% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 439 | 26 | 0 | 5.9% |
| `get_job_log` | 370 | 9 | 1 | 2.4% |
| `create_sub_issue` | 349 | 13 | 2 | 3.7% |
| `get_workflow_run` | 338 | 9 | 3 | 2.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 235 | 17 | 1 | 7.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_issue_family` | 27 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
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
| `other` | 34,237 | 73.1% |
| `edit` | 5,366 | 11.5% |
| `search` | 3,537 | 7.6% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,501 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 984 | 42.4% |
| `conventions` | 903 | 38.9% |
| `project/conventions` | 241 | 10.4% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 23 | 1% |
| `web-search` | 16 | 0.7% |
| `object-design` | 14 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-25 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-25 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-25 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-25 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-25 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-25 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-25 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| `atomaton-github-mcp/check_merge_readiness` | 25 | 264 | 10.6 | `pr view` 51, `api graphql` 29, `api repos/:repo/actions/runs` 25, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 25, `api repos/:repo/issues/:n/comments` 25, `api repos/:repo/pulls/:n/files` 25, `api repos/:repo/rules/branches/main` 25, `api repos/:repo/collaborators/yuma-seno/permission` 9, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/request_close_issue` | 6 | 127 | 21.2 | `api graphql` 81, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/:n/comments` 11, `issue comment` 7, `issue view` 6, `issue close` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `workflow run` 1 |
| `atomaton-search-mcp/search_issues` | 9 | 75 | 8.3 | `api repos/:repo/issues/:n/comments` 41, `api repos/:repo/issues` 33, `api rate_limit` 1 |
| `atomaton-github-mcp/create_pr` | 7 | 73 | 10.4 | `api repos/:repo/issues/:n/comments` 18, `api graphql` 6, `api repos/:repo/collaborators` 6, `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/comments/:n` 6, `api repos/:repo/pulls/:n/files` 6, `issue comment` 6, `pr create` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/merge_pr` | 3 | 63 | 21.0 | `api graphql` 14, `api repos/:repo/issues/:n/comments` 11, `pr view` 7, `workflow run` 4, `api repos/:repo/actions/runs` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/pulls/:n/files` 3, `api repos/:repo/rules/branches/main` 3, `issue comment` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 1 | 49 | 49.0 | `api graphql` 24, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/issues/:n` 5, `issue edit` 2, `label create` 2, `workflow run` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `issue comment` 1 |
| `atomaton-github-mcp/get_job_log` | 34 | 34 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 34 |
| `atomaton-github-mcp/commit_and_push` | 9 | 33 | 3.7 | `pr list` 9, `api graphql` 6, `api repos/:repo/issues/:n/comments` 3, `api repos/:repo/pulls/:n/files` 3, `run list` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1 |
| `atomaton-github-mcp/get_issue_comments` | 8 | 31 | 3.9 | `api graphql` 23, `issue view` 8 |
| `atomaton-github-mcp/get_workflow_run` | 14 | 28 | 2.0 | `api repos/:repo/actions/runs/:n` 14, `api repos/:repo/actions/runs/:n/jobs` 14 |
| `atomaton-github-mcp/create_sub_issue` | 2 | 18 | 9.0 | `api graphql` 6, `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `issue create` 2, `issue list` 2, `label create` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_issue` | 4 | 16 | 4.0 | `api graphql` 12, `issue view` 4 |
| `atomaton-github-mcp/update_pr` | 3 | 15 | 5.0 | `api repos/:repo/collaborators` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/issues/:n/comments` 3, `pr edit` 3, `pr view` 3 |
| `atomaton-github-mcp/get_pr` | 14 | 14 | 1.0 | `pr view` 14 |
| `atomaton-github-mcp/merge_base_into_branch` | 2 | 13 | 6.5 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_pr_diff` | 10 | 10 | 1.0 | `api repos/:repo/pulls/:n` 10 |
| `atomaton-github-mcp/list_workflow_runs` | 9 | 9 | 1.0 | `api repos/:repo/actions/runs` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 2 | 6 | 3.0 | `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/get_branch` | 3 | 3 | 1.0 | `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2055` 1 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 184 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 124 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 73 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 20 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 1 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Sub-Issue Closed** | (all) | 1472 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 1128 |
| Atomaton Sub-Issue Closed | `api graphql` | 231 |
| Atomaton Sub-Issue Closed | `pr list` | 65 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 27 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Sub-Issue Closed | `issue comment` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| **Atomaton Runner** | (all) | 691 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 151 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 90 |
| Atomaton Runner | `api graphql` | 89 |
| Atomaton Runner | `run list` | 88 |
| Atomaton Runner | `pr view` | 47 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 25 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 19 |
| Atomaton Runner | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 14 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 11 |
| Atomaton Runner | `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 406 |
| Atomaton Patrol | `api graphql` | 155 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 138 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 47 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 18 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Entry** | (all) | 263 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 94 |
| Atomaton Entry | `api graphql` | 49 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 33 |
| Atomaton Entry | `api repos/:repo/issues` | 25 |
| Atomaton Entry | `run list` | 21 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Entry | `api rate_limit` | 6 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `issue view` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Entry | `api search/issues` | 1 |
| Atomaton Entry | `issue comment` | 1 |
| Atomaton Entry | `pr create` | 1 |
| **Atomaton Manual Comment** | (all) | 190 |
| Atomaton Manual Comment | `api graphql` | 62 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 20 |
| Atomaton Manual Comment | `run list` | 16 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 13 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `issue create` | 2 |
| Atomaton Manual Comment | `issue edit` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/branches/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Validate PR** | (all) | 179 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 28 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api graphql` | 21 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/29cbdb7b5a5b04da66dd3874474ffcf517dfb2fc/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 24 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Merge Queue** | (all) | 21 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Merge Queue | `pr view` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `api graphql` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton Check** | (all) | 18 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/f30697d0351bead6bf84c92e070d713256371215...0b76cb3a743ad752b9b825c8542c810c0a03e46b` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 3269 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 06:00 | 37 | 1862 | 470 | Atomaton Validate PR: 150, Atomaton Manual Comment: 30, Atomaton PR Closed: 48, Atomaton Deploy Entry: 2, Atomaton Deploy: 8, Atomaton Check: 21, Atomaton Runner: 920, Atomaton Patrol: 561, Atomaton Entry: 115, Atomaton New Release: 2, Atomaton PR Entry: 5 |
| 2026-12-25 07:00 | 30 | 1166 | 284 | Atomaton Validate PR: 158, Atomaton Check: 29, Atomaton Deploy: 14, Atomaton Patrol: 580, Atomaton Merge Queue: 71, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Runner: 186, Atomaton Manual Comment: 98 |
| 2026-12-25 08:00 | 18 | 876 | 216 | Atomaton Validate PR: 92, Atomaton Patrol: 495, Atomaton Deploy: 11, Atomaton Check: 14, Atomaton PR Closed: 9, Atomaton Manual Comment: 103, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Sub-Issue Closed: 40, Atomaton Entry: 89 |
| 2026-12-25 09:00 | 13 | 916 | 252 | Atomaton Patrol: 499, Atomaton Validate PR: 79, Atomaton Check: 14, Atomaton Runner: 322, Atomaton New Release: 2 |
| 2026-12-25 10:00 | 33 | 3062 | 1436 | Atomaton Manual Comment: 204, Atomaton Validate PR: 120, Atomaton Check: 25, Atomaton Patrol: 594, Atomaton Sub-Issue Closed: 1472, Atomaton Entry: 155, Atomaton Runner: 490, Atomaton New Release: 2 |
| 2026-12-25 11:00 | 14 | 595 | 90 | Atomaton Validate PR: 100, Atomaton PR Closed: 24, Atomaton Runner: 201, Atomaton Deploy: 4, Atomaton Check: 0, Atomaton Deploy Entry: 1, Atomaton Entry: 108, Atomaton Patrol: 136, Atomaton Merge Queue: 21 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 06:00 | 4663 / 5000 | 4873 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 07:00 | 4758 / 5000 | 4810 / 5000 | 30 / 30 | 10 / 10 | 4912 / 5000 | 4953 / 5000 |
| 2026-12-25 08:00 | 4824 / 5000 | 4913 / 5000 | 30 / 30 | 10 / 10 | 4945 / 5000 | 4955 / 5000 |
| 2026-12-25 09:00 | 4896 / 5000 | 4922 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 10:00 | 4722 / 5000 | 4788 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 11:00 | 4605 / 5000 | 4704 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51772029898#1** |  |  | 7 | 1 |  |  |
| 51772029898 | Atomaton Validate PR / validate | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 2 |  |  |  |
| 51772029898 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51772029898 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51772029898 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51772029898 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51772029898 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51772627213#1** |  |  | 111 | 15 | 77 | 37 |
| 51772627213 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51772627213 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 41 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api graphql` | 21 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51772627213 | Atomaton Entry / run | `run list` | 9 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api rate_limit` | 3 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` | 2 |  |  |  |
| 51772627213 | Atomaton Entry / run | `pr list` | 2 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `api search/issues` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `issue comment` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `issue view` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `pr create` | 1 |  |  |  |
| 51772627213 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **51772618589#1** |  |  | 8 | 1 |  |  |
| 51772618589 | Atomaton Validate PR / validate | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 2 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51772618589 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51771398200#1** |  |  | 78 | 16 | 68 | 32 |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51771398200 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` | 2 |  |  |  |
| 51771398200 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51771398200 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51771398200 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51771398200 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51771398200 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51772935305#1** |  |  | 7 | 0 |  |  |
| 51772935305 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51772935305 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51772935305 | Atomaton Check / signal-validation | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 1 |  |  |  |
| 51772935305 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51772935305 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51772935305 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51772935305 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51773009364#1** |  |  | 41 | 11 |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 2 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51773009364 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51773318775#1** |  |  | 121 | 36 | 20 | 10 |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51773318775 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51773318775 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 5 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` | 3 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51773318775 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51774388400#1** |  |  | 24 | 2 |  |  |
| 51774388400 | Atomaton PR Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51774388400 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51774388400 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51774388400 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51774388400 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51774388400 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51774388360#1** |  |  | 1 | 0 |  |  |
| 51774388360 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51774305156#1** |  |  | 39 | 8 |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 2 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51774305156 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51774417983#1** |  |  | 4 | 0 |  |  |
| 51774417983 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/f30697d0351bead6bf84c92e070d713256371215...0b76cb3a743ad752b9b825c8542c810c0a03e46b` | 1 |  |  |  |
| 51774417983 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51774417983 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51774417983 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51774416365#1** |  |  | 8 | 1 |  |  |
| 51774416365 | Atomaton Validate PR / validate | `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` | 2 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51774416365 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51774699273#1** |  |  | 0 | 0 |  |  |
| **51774430968#1** |  |  | 81 | 21 | 49 | 22 |
| 51774430968 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51774430968 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51774430968 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51774638157#1** |  |  | 120 | 31 | 45 | 18 |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51774638157 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51774638157 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` | 5 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 3 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` | 3 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51774638157 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51775354846#1** |  |  | 136 | 0 | 52 | 34 |
| 51775354846 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51775354846 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51775354846 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 28 |  |  |  |
| 51775354846 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51775354846 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51775354846 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51775354846 | Atomaton Patrol / dashboard | `api graphql` | 98 |  |  |  |
| 51775354846 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51776067074#1** |  |  | 8 | 1 |  |  |
| 51776067074 | Atomaton Validate PR / validate | `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` | 2 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51776067074 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51776070605#1** |  |  | 8 | 1 |  |  |
| 51776070605 | Atomaton Validate PR / validate | `api repos/:repo/commits/29cbdb7b5a5b04da66dd3874474ffcf517dfb2fc/check-runs` | 2 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51776070605 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51776147393#1** |  |  | 37 | 9 |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` | 2 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51776147393 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51777046618#1** |  |  | 21 | 1 |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51777046618 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
