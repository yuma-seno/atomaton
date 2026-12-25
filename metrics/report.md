# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,808 | 5.1% | 88 | 4,724 | 8 | 9.3 |
| Last 30 days | 5,869 | 4.4% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,711 | 4.9% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,711 | 4.9% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,380 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

825 sessions.

**Ran to an end without a report:** 239 of 809 sessions whose last run the core recorded as `completed` — 29.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**900,835,375 tokens** over 1,266 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 1,253 of 1,266 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 447,820 | 1,573,084 | 4,147,162 | 7,006,830 | 900,835,375 |
| messages per session | 76 | 150 | 283 | 342 | 67,838 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 308 | 37.3% |
| `engineer` | 291 | 35.3% |
| `atomaton` | 184 | 22.3% |
| `architect` | 42 | 5.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,575 | 365 | 126 | 4.3% |
| `read` | 5,515 | 83 | 3 | 1.5% |
| `grep` | 3,172 | 243 | 5 | 7.7% |
| `check_merge_readiness` | 1,056 | 42 | 2 | 4% |
| `load_skill` | 733 | 13 | 2 | 1.8% |
| `get_issue_comments` | 717 | 15 | 2 | 2.1% |
| `commit_and_push` | 624 | 60 | 3 | 9.6% |
| `edit` | 620 | 9 | 0 | 1.5% |
| `merge_base_into_branch` | 507 | 62 | 6 | 12.2% |
| `get_pr` | 461 | 9 | 0 | 2% |
| `get_issue` | 459 | 5 | 0 | 1.1% |
| `list_workflow_runs` | 435 | 21 | 1 | 4.8% |
| `create_pr` | 410 | 95 | 1 | 23.2% |
| `get_pr_diff` | 407 | 2 | 0 | 0.5% |
| `get_job_log` | 386 | 6 | 0 | 1.6% |
| `get_workflow_run` | 326 | 9 | 1 | 2.8% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `get_check_runs` | 224 | 13 | 0 | 5.8% |
| `request_close_issue` | 224 | 4 | 0 | 1.8% |
| `delegate` | 219 | 0 | 0 | 0% |
| `update_pr` | 210 | 6 | 0 | 2.9% |
| `fetch` | 198 | 12 | 0 | 6.1% |
| `get_branch` | 185 | 4 | 1 | 2.2% |
| `merge_pr` | 153 | 1 | 0 | 0.7% |
| `write` | 140 | 3 | 0 | 2.1% |
| `create_sub_issue` | 127 | 5 | 1 | 3.9% |
| `glob` | 105 | 2 | 0 | 1.9% |
| `search_code` | 103 | 0 | 0 | 0% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 87 | 11 | 1 | 12.6% |
| `list_prs` | 87 | 0 | 1 | 0% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,776 | 67.4% |
| `edit` | 1,539 | 17.9% |
| `open` | 665 | 7.8% |
| `search` | 386 | 4.5% |
| `verify` | 209 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 445 | 60.7% |
| `conventions` | 206 | 28.1% |
| `testing` | 30 | 4.1% |
| `invariant-shape` | 27 | 3.7% |
| `object-design` | 18 | 2.5% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,182 sessions.

**Ran to an end without a report:** 583 of 2,126 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,266,140,230 tokens** over 2,679 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,654 of 2,679 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 2,767,422 | 9,186,465 | 35,882,108 | 3,266,140,230 |
| messages per session | 85 | 217 | 337 | 598 | 223,668 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 798 | 36.6% |
| `engineer` | 744 | 34.1% |
| `atomaton` | 545 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,534 | 1,062 | 579 | 2.8% |
| `read` | 23,742 | 253 | 20 | 1.1% |
| `grep` | 12,328 | 398 | 26 | 3.2% |
| `edit` | 5,897 | 141 | 1 | 2.4% |
| `load_skill` | 2,050 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,028 | 52 | 2 | 2.6% |
| `get_issue_comments` | 1,759 | 17 | 4 | 1% |
| `fetch` | 1,539 | 109 | 1 | 7.1% |
| `commit_and_push` | 1,506 | 122 | 5 | 8.1% |
| `get_pr` | 1,499 | 15 | 4 | 1% |
| `get_issue` | 1,343 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,275 | 52 | 0 | 4.1% |
| `create_pr` | 1,090 | 200 | 3 | 18.3% |
| `get_pr_diff` | 946 | 3 | 0 | 0.3% |
| `write` | 834 | 13 | 0 | 1.6% |
| `get_branch` | 781 | 9 | 1 | 1.2% |
| `request_close_issue` | 681 | 8 | 0 | 1.2% |
| `glob` | 651 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 613 | 75 | 9 | 12.2% |
| `search_issues` | 593 | 1 | 0 | 0.2% |
| `merge_pr` | 564 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 471 | 21 | 1 | 4.5% |
| `update_pr` | 445 | 26 | 0 | 5.8% |
| `search_code` | 425 | 0 | 2 | 0% |
| `get_job_log` | 420 | 9 | 1 | 2.1% |
| `get_workflow_run` | 357 | 9 | 3 | 2.5% |
| `create_sub_issue` | 336 | 13 | 2 | 3.9% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 213 | 15 | 1 | 7% |
| `list_prs` | 211 | 0 | 5 | 0% |
| `delegate_large` | 147 | 3 | 0 | 2% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,566 | 71.5% |
| `edit` | 4,764 | 12.4% |
| `search` | 3,018 | 7.8% |
| `open` | 1,921 | 5% |
| `verify` | 1,265 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,005 | 49% |
| `conventions` | 911 | 44.4% |
| `invariant-shape` | 44 | 2.1% |
| `testing` | 30 | 1.5% |
| `object-design` | 18 | 0.9% |
| `web-search` | 16 | 0.8% |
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

2,505 sessions.

**Ran to an end without a report:** 645 of 2,436 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,401,989,239 tokens** over 3,089 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,062 of 3,089 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,171,499 | 11,220,302 | 73,718,100 | 4,401,989,239 |
| messages per session | 89 | 232 | 396 | 731 | 277,229 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 933 | 37.2% |
| `engineer` | 851 | 34% |
| `atomaton` | 625 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,111 | 1,234 | 702 | 2.6% |
| `read` | 30,234 | 287 | 20 | 0.9% |
| `grep` | 17,309 | 510 | 46 | 2.9% |
| `edit` | 8,130 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,250 | 52 | 2 | 2.3% |
| `load_skill` | 2,151 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,121 | 17 | 14 | 0.8% |
| `get_pr` | 1,864 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,714 | 132 | 5 | 7.7% |
| `get_issue` | 1,710 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,630 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,089 | 6 | 0 | 0.6% |
| `write` | 1,039 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 994 | 9 | 1 | 0.9% |
| `glob` | 983 | 4 | 2 | 0.4% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 727 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 471 | 21 | 1 | 4.5% |
| `update_pr` | 445 | 26 | 0 | 5.8% |
| `get_job_log` | 420 | 9 | 1 | 2.1% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `get_workflow_run` | 357 | 9 | 3 | 2.5% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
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
| `other` | 34,413 | 73% |
| `edit` | 5,437 | 11.5% |
| `search` | 3,555 | 7.5% |
| `open` | 2,194 | 4.7% |
| `verify` | 1,512 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,005 | 42.6% |
| `conventions` | 911 | 38.6% |
| `project/conventions` | 241 | 10.2% |
| `invariant-shape` | 44 | 1.9% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 30 | 1.3% |
| `object-design` | 18 | 0.8% |
| `web-search` | 16 | 0.7% |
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

2,647 sessions.

**Ran to an end without a report:** 645 of 2,436 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 142 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,401,989,239 tokens** over 3,089 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,062 of 3,089 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,171,499 | 11,220,302 | 73,718,100 | 4,401,989,239 |
| messages per session | 85 | 229 | 394 | 731 | 277,878 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 954 | 36% |
| `reviewer` | 947 | 35.8% |
| `atomaton` | 649 | 24.5% |
| `architect` | 88 | 3.3% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,111 | 1,234 | 702 | 2.6% |
| `read` | 30,234 | 287 | 20 | 0.9% |
| `grep` | 17,309 | 510 | 46 | 2.9% |
| `edit` | 8,130 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,250 | 52 | 2 | 2.3% |
| `load_skill` | 2,151 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,121 | 17 | 14 | 0.8% |
| `get_pr` | 1,864 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,714 | 132 | 5 | 7.7% |
| `get_issue` | 1,710 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,630 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,089 | 6 | 0 | 0.6% |
| `write` | 1,039 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 994 | 9 | 1 | 0.9% |
| `glob` | 983 | 4 | 2 | 0.4% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 727 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 471 | 21 | 1 | 4.5% |
| `update_pr` | 445 | 26 | 0 | 5.8% |
| `get_job_log` | 420 | 9 | 1 | 2.1% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `get_workflow_run` | 357 | 9 | 3 | 2.5% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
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
| `other` | 34,413 | 73% |
| `edit` | 5,437 | 11.5% |
| `search` | 3,555 | 7.5% |
| `open` | 2,194 | 4.7% |
| `verify` | 1,512 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,005 | 42.6% |
| `conventions` | 911 | 38.6% |
| `project/conventions` | 241 | 10.2% |
| `invariant-shape` | 44 | 1.9% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 30 | 1.3% |
| `object-design` | 18 | 0.8% |
| `web-search` | 16 | 0.7% |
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
| `atomaton-github-mcp/check_merge_readiness` | 51 | 533 | 10.5 | `pr view` 85, `api graphql` 78, `api repos/:repo/issues/:n/comments` 52, `api repos/:repo/actions/runs` 51, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 51, `api repos/:repo/pulls/:n/files` 51, `api repos/:repo/rules/branches/main` 42, `api repos/:repo/collaborators/yuma-seno/permission` 11, `api repos/:repo/rules/branches/atomaton/issue-2350` 5, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/request_close_issue` | 13 | 284 | 21.8 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 27, `issue comment` 17, `issue view` 13, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1 |
| `atomaton-github-mcp/get_issue_comments` | 40 | 176 | 4.4 | `api graphql` 136, `issue view` 40 |
| `atomaton-github-mcp/merge_pr` | 9 | 169 | 18.8 | `api graphql` 33, `api repos/:repo/issues/:n/comments` 28, `pr view` 17, `workflow run` 11, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/rules/branches/main` 8, `issue comment` 6, `api repos/:repo/pulls` 3, `pr merge` 3, `workflow view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 13 | 158 | 12.2 | `api repos/:repo/issues/:n/comments` 36, `api graphql` 16, `api repos/:repo/collaborators` 12, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/comments/:n` 12, `api repos/:repo/pulls/:n/files` 12, `issue comment` 12, `pr create` 12, `run list` 12, `workflow run` 12, `api repos/:repo/pulls` 4, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 4 | 134 | 33.5 | `api graphql` 54, `api repos/:repo/issues/:n/comments` 32, `api repos/:repo/issues/:n` 16, `workflow run` 6, `issue comment` 5, `issue edit` 5, `label create` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `workflow view` 1 |
| `atomaton-search-mcp/search_issues` | 14 | 114 | 8.1 | `api repos/:repo/issues/:n/comments` 75, `api repos/:repo/issues` 38, `api rate_limit` 1 |
| `atomaton-github-mcp/commit_and_push` | 24 | 112 | 4.7 | `pr list` 24, `api graphql` 19, `api repos/:repo/issues/:n/comments` 11, `api repos/:repo/pulls/:n/files` 11, `run list` 11, `workflow run` 11, `api repos/:repo/pulls` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/refs` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1 |
| `atomaton-github-mcp/get_issue` | 24 | 110 | 4.6 | `api graphql` 86, `issue view` 24 |
| `atomaton-github-mcp/create_sub_issue` | 9 | 81 | 9.0 | `api graphql` 27, `api repos/:repo/collaborators` 9, `api repos/:repo/issues/:n` 9, `api repos/:repo/issues/:n/comments` 9, `issue create` 9, `issue list` 9, `label create` 9 |
| `atomaton-github-mcp/get_job_log` | 76 | 76 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 76 |
| `atomaton-github-mcp/get_workflow_run` | 30 | 60 | 2.0 | `api repos/:repo/actions/runs/:n` 30, `api repos/:repo/actions/runs/:n/jobs` 30 |
| `atomaton-github-mcp/update_pr` | 10 | 50 | 5.0 | `api repos/:repo/collaborators` 10, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/:n/comments` 10, `pr edit` 10, `pr view` 10 |
| `atomaton-github-mcp/get_pr` | 35 | 35 | 1.0 | `pr view` 35 |
| `atomaton-github-mcp/merge_base_into_branch` | 6 | 33 | 5.5 | `pr view` 6, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/files` 5, `pr list` 5, `run list` 5, `workflow run` 5, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/list_workflow_runs` | 23 | 23 | 1.0 | `api repos/:repo/actions/runs` 11, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 7, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/get_pr_diff` | 22 | 22 | 1.0 | `api repos/:repo/pulls/:n` 22 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_check_runs` | 12 | 12 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 3, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 9 | 9 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 648 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 319 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 164 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 77 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 40 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 25 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 8 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 3 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 948 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 207 |
| Atomaton Runner | `api graphql` | 181 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 125 |
| Atomaton Runner | `run list` | 92 |
| Atomaton Runner | `pr view` | 53 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 24 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 21 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 16 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 9 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2352/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 481 |
| Atomaton Patrol | `api graphql` | 171 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 121 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 108 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 15 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/04ad03ea1e92201e6b3e7482096e2294e2909734/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0cae99dc42483179830427b548bc09817ce0777f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/afade5708ce3833cd979e24b86555c70af4da512/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 294 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 41 |
| Atomaton Validate PR | `pr view` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 25 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api graphql` | 15 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/afade5708ce3833cd979e24b86555c70af4da512/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 6 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/04ad03ea1e92201e6b3e7482096e2294e2909734/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6fa72ddfd001b333912f4fe257bbcac3881daaca/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...97f3ff9e7a74277420a05fc74b096025f5e7e45b` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/0668c51e610ae470450f199b5c1229c8dbd01004/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0cae99dc42483179830427b548bc09817ce0777f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3436ac2f81c65330a5e300306b38d4f39577e936/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/836ff4fd3fa2508edb5b4a35c20fa7f35294906f...0668c51e610ae470450f199b5c1229c8dbd01004` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/3bcec8db26036beeed52b320c36b82a0c0e93ed9...fbd905fdc5baf407dbca4cb9304efc89662e4cc7` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/836ff4fd3fa2508edb5b4a35c20fa7f35294906f...fbd905fdc5baf407dbca4cb9304efc89662e4cc7` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Check** | (all) | 62 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `pr view` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Check | `run list` | 9 |
| Atomaton Check | `workflow run` | 9 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/04ad03ea1e92201e6b3e7482096e2294e2909734/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0668c51e610ae470450f199b5c1229c8dbd01004/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0cae99dc42483179830427b548bc09817ce0777f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6fa72ddfd001b333912f4fe257bbcac3881daaca/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/afade5708ce3833cd979e24b86555c70af4da512/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fbd905fdc5baf407dbca4cb9304efc89662e4cc7/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 55 |
| Atomaton Manual Comment | `run list` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Manual Comment | `api graphql` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 41 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Sub-Issue Closed | `api graphql` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Merge Queue** | (all) | 35 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Merge Queue | `api graphql` | 4 |
| Atomaton Merge Queue | `pr view` | 3 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 2 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 2 |
| Atomaton Merge Queue | `workflow run` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/0cae99dc42483179830427b548bc09817ce0777f/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...0cae99dc42483179830427b548bc09817ce0777f` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2351` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `pr merge` | 1 |
| Atomaton Merge Queue | `workflow view` | 1 |
| **Atomaton PR Entry** | (all) | 17 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton PR Entry | `pr view` | 4 |
| Atomaton PR Entry | `run list` | 4 |
| Atomaton PR Entry | `workflow run` | 4 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/9b0d4b622825f4bcef96df891890145e02128cf5...07420a7e775eb14a4a37f42dec81f8826028202c` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6fa72ddfd001b333912f4fe257bbcac3881daaca/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1950 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 29 | 1537 | 294 | Atomaton Validate PR: 116, Atomaton Merge Queue: 88, Atomaton Patrol: 542, Atomaton Check: 19, Atomaton Runner: 562, Atomaton PR Closed: 9, Atomaton Manual Comment: 141, Atomaton Deploy Entry: 1, Atomaton Deploy: 11, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 45 |
| 2026-12-25 14:00 | 37 | 1405 | 288 | Atomaton Validate PR: 144, Atomaton Patrol: 451, Atomaton Update: 16, Atomaton Deploy: 11, Atomaton Check: 13, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Entry: 90, Atomaton Manual Comment: 223, Atomaton Sub-Issue Closed: 343, Atomaton PR Closed: 7, Atomaton Runner: 103 |
| 2026-12-25 15:00 | 30 | 1843 | 467 | Atomaton Sub-Issue Closed: 98, Atomaton Manual Comment: 130, Atomaton Runner: 946, Atomaton Patrol: 480, Atomaton Validate PR: 166, Atomaton Check: 21, Atomaton New Release: 2 |
| 2026-12-25 16:00 | 35 | 2092 | 436 | Atomaton Validate PR: 158, Atomaton Check: 52, Atomaton Runner: 1293, Atomaton Patrol: 438, Atomaton Manual Comment: 113, Atomaton Sub-Issue Closed: 25, Atomaton Deploy: 10, Atomaton New Release: 2, Atomaton Entry: 1 |
| 2026-12-25 17:00 | 62 | 2315 | 524 | Atomaton Validate PR: 325, Atomaton Patrol: 696, Atomaton Check: 57, Atomaton PR Entry: 25, Atomaton Deploy Entry: 1, Atomaton Runner: 1157, Atomaton PR Closed: 7, Atomaton Deploy: 4, Atomaton Update: 19, Atomaton New Release: 4, Atomaton Merge Queue: 20 |
| 2026-12-25 18:00 | 46 | 1698 | 363 | Atomaton Validate PR: 232, Atomaton Merge Queue: 35, Atomaton Check: 47, Atomaton Deploy: 7, Atomaton Runner: 781, Atomaton Patrol: 481, Atomaton Manual Comment: 55, Atomaton Sub-Issue Closed: 41, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton PR Entry: 9 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 13:00 | 4559 / 5000 | 4756 / 5000 | 30 / 30 | 10 / 10 | 4933 / 5000 | 4923 / 5000 |
| 2026-12-25 14:00 | 4791 / 5000 | 4897 / 5000 | 30 / 30 | 10 / 10 | 4872 / 5000 | 4919 / 5000 |
| 2026-12-25 15:00 | 4681 / 5000 | 4804 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 16:00 | 4723 / 5000 | 4809 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 17:00 | 4605 / 5000 | 4723 / 5000 | 30 / 30 | 10 / 10 | 4791 / 5000 | 4854 / 5000 |
| 2026-12-25 18:00 | 4514 / 5000 | 4747 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51827754093#1** |  |  | 14 | 2 |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51827754093 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51827793235#1** |  |  | 0 | 0 |  |  |
| **51827763855#1** |  |  | 9 | 1 |  |  |
| 51827763855 | Atomaton Validate PR / validate | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 2 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51827763855 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51828160270#1** |  |  | 6 | 0 |  |  |
| 51828160270 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51828160270 | Atomaton Check / signal-validation | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 1 |  |  |  |
| 51828160270 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51828160270 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51828160270 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51828160270 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51827568641#1** |  |  | 105 | 28 | -422 | 28 |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51827568641 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51827568641 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 5 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api graphql` | 3 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` | 3 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51827568641 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51828361632#1** |  |  | 24 | 4 |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51828361632 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51828320799#1** |  |  | 7 | 1 |  |  |
| 51828320799 | Atomaton Validate PR / validate | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 2 |  |  |  |
| 51828320799 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51828320799 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51828320799 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51828320799 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51828320799 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51827467055#1** |  |  | 146 | 29 | -410 | 50 |
| 51827467055 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51827467055 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51827467055 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 6 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 6 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 4 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2352/check-runs` | 2 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51827467055 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51828458542#1** |  |  | 12 | 1 |  |  |
| 51828458542 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 2 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51828458542 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51829054360#1** |  |  | 56 | 9 |  |  |
| 51829054360 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 2 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51829054360 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51829207303#1** |  |  | 13 | 3 |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/commits/6fa72ddfd001b333912f4fe257bbcac3881daaca/check-runs` | 2 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51829207303 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51829456592#1** |  |  | 7 | 0 |  |  |
| 51829456592 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6fa72ddfd001b333912f4fe257bbcac3881daaca/check-runs` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51829456592 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51829457132#1** |  |  | 1 | 0 |  |  |
| 51829457132 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51829488165#1** |  |  | 4 | 0 |  |  |
| 51829488165 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/9b0d4b622825f4bcef96df891890145e02128cf5...07420a7e775eb14a4a37f42dec81f8826028202c` | 1 |  |  |  |
| 51829488165 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51829488165 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51829488165 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51829931593#1** |  |  | 36 | 8 |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 3 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51829931593 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51829370194#1** |  |  | 147 | 35 | 34 | -238 |
| 51829370194 | Atomaton Runner / run | `api graphql` | 34 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51829370194 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51829370194 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 5 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 5 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 3 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51829370194 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51830087280#1** |  |  | 58 | 0 | 57 | 17 |
| 51830087280 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51830087280 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 49 |  |  |  |
| 51830087280 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51830087280 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51830087280 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51830087280 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51830291342#1** |  |  | 14 | 2 |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51830291342 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51830334068#1** |  |  | 17 | 7 |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` | 2 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51830334068 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51831466631#1** |  |  | 8 | 1 |  |  |
| 51831466631 | Atomaton Validate PR / validate | `api repos/:repo/commits/3436ac2f81c65330a5e300306b38d4f39577e936/check-runs` | 2 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51831466631 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
