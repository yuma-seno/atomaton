# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,377 | 2.4% | 47 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,974 | 3.4% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,808 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,808 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,568 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 22 |

## Last 7 days

852 sessions.

**Ran to an end without a report:** 201 of 841 sessions whose last run the core recorded as `completed` — 23.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**771,834,837 tokens** over 1,277 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,254 of 1,277 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,834 | 1,358,543 | 3,600,761 | 9,592,390 | 771,834,837 |
| messages per session | 53 | 146 | 283 | 345 | 60,203 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 289 | 33.9% |
| `reviewer` | 289 | 33.9% |
| `atomaton` | 205 | 24.1% |
| `architect` | 69 | 8.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,899 | 356 | 125 | 4.5% |
| `read` | 4,408 | 99 | 3 | 2.2% |
| `grep` | 2,830 | 229 | 7 | 8.1% |
| `check_merge_readiness` | 947 | 41 | 2 | 4.3% |
| `edit` | 724 | 16 | 0 | 2.2% |
| `get_issue_comments` | 613 | 17 | 2 | 2.8% |
| `commit_and_push` | 596 | 64 | 4 | 10.7% |
| `load_skill` | 572 | 14 | 1 | 2.4% |
| `create_pr` | 477 | 133 | 2 | 27.9% |
| `get_issue` | 425 | 4 | 0 | 0.9% |
| `merge_base_into_branch` | 420 | 63 | 9 | 15% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `get_pr` | 360 | 8 | 1 | 2.2% |
| `get_pr_diff` | 345 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 260 | 9 | 3 | 3.5% |
| `request_close_issue` | 252 | 4 | 0 | 1.6% |
| `get_job_log` | 243 | 8 | 1 | 3.3% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 202 | 12 | 0 | 5.9% |
| `merge_pr` | 196 | 2 | 0 | 1% |
| `fetch` | 180 | 8 | 0 | 4.4% |
| `get_branch` | 178 | 5 | 1 | 2.8% |
| `update_pr` | 158 | 6 | 0 | 3.8% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_large` | 83 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list` | 65 | 2 | 0 | 3.1% |
| `list_prs` | 64 | 1 | 0 | 1.6% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 25 | 4 | 0 | 16% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,341 | 67.6% |
| `edit` | 1,318 | 16.7% |
| `open` | 627 | 7.9% |
| `search` | 408 | 5.2% |
| `verify` | 205 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 364 | 63.6% |
| `conventions` | 177 | 30.9% |
| `invariant-shape` | 22 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,001 sessions.

**Ran to an end without a report:** 529 of 1,951 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,026,865,760 tokens** over 2,425 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,400 of 2,425 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 577,447 | 2,842,532 | 9,293,897 | 35,882,108 | 3,026,865,760 |
| messages per session | 82 | 222 | 338 | 598 | 206,182 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 710 | 35.5% |
| `engineer` | 675 | 33.7% |
| `atomaton` | 522 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,525 | 1,006 | 557 | 2.8% |
| `read` | 22,030 | 248 | 20 | 1.1% |
| `grep` | 11,485 | 337 | 26 | 2.9% |
| `edit` | 5,847 | 140 | 1 | 2.4% |
| `load_skill` | 1,832 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,805 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,630 | 18 | 4 | 1.1% |
| `fetch` | 1,495 | 104 | 1 | 7% |
| `commit_and_push` | 1,379 | 121 | 5 | 8.8% |
| `get_pr` | 1,363 | 14 | 4 | 1% |
| `get_issue` | 1,268 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,230 | 51 | 0 | 4.1% |
| `create_pr` | 1,030 | 197 | 3 | 19.1% |
| `get_pr_diff` | 859 | 3 | 0 | 0.3% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 752 | 9 | 1 | 1.2% |
| `request_close_issue` | 639 | 8 | 0 | 1.3% |
| `glob` | 629 | 3 | 1 | 0.5% |
| `list` | 627 | 6 | 0 | 1% |
| `search_issues` | 549 | 1 | 0 | 0.2% |
| `merge_pr` | 539 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 513 | 75 | 9 | 14.6% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 183 | 1 | 4 | 0.5% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_large` | 117 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 69 | 23 | 0 | 33.3% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,241 | 71.8% |
| `edit` | 4,311 | 11.8% |
| `search` | 2,952 | 8.1% |
| `open` | 1,801 | 4.9% |
| `verify` | 1,220 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 893 | 48.7% |
| `conventions` | 860 | 46.9% |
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

2,324 sessions.

**Ran to an end without a report:** 591 of 2,261 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,161,310,852 tokens** over 2,834 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,807 of 2,834 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,250,135 | 11,486,057 | 73,718,100 | 4,161,310,852 |
| messages per session | 88 | 235 | 398 | 731 | 259,743 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 845 | 36.4% |
| `engineer` | 782 | 33.6% |
| `atomaton` | 602 | 25.9% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,102 | 1,178 | 680 | 2.6% |
| `read` | 28,522 | 282 | 20 | 1% |
| `grep` | 16,466 | 449 | 46 | 2.7% |
| `edit` | 8,080 | 178 | 1 | 2.2% |
| `fetch` | 2,556 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,027 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,992 | 18 | 14 | 0.9% |
| `load_skill` | 1,933 | 24 | 3 | 1.2% |
| `get_pr` | 1,728 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,587 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,585 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,212 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,002 | 6 | 0 | 0.6% |
| `get_branch` | 965 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 751 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 610 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 518 | 75 | 9 | 14.5% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_prs` | 251 | 1 | 4 | 0.4% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 125 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 33,088 | 73.4% |
| `edit` | 4,984 | 11.1% |
| `search` | 3,489 | 7.7% |
| `open` | 2,074 | 4.6% |
| `verify` | 1,467 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 893 | 41.7% |
| `conventions` | 860 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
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

2,453 sessions.

**Ran to an end without a report:** 591 of 2,261 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,161,310,852 tokens** over 2,834 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,807 of 2,834 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,250,135 | 11,486,057 | 73,718,100 | 4,161,310,852 |
| messages per session | 83 | 232 | 397 | 731 | 260,310 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 875 | 35.7% |
| `reviewer` | 856 | 34.9% |
| `atomaton` | 626 | 25.5% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,102 | 1,178 | 680 | 2.6% |
| `read` | 28,522 | 282 | 20 | 1% |
| `grep` | 16,466 | 449 | 46 | 2.7% |
| `edit` | 8,080 | 178 | 1 | 2.2% |
| `fetch` | 2,556 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,027 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,992 | 18 | 14 | 0.9% |
| `load_skill` | 1,933 | 24 | 3 | 1.2% |
| `get_pr` | 1,728 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,587 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,585 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,212 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,002 | 6 | 0 | 0.6% |
| `get_branch` | 965 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 751 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 610 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 518 | 75 | 9 | 14.5% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_prs` | 251 | 1 | 4 | 0.4% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 125 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `get_issue_family` | 8 | 0 | 0 | 0% |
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
| `other` | 33,088 | 73.4% |
| `edit` | 4,984 | 11.1% |
| `search` | 3,489 | 7.7% |
| `open` | 2,074 | 4.6% |
| `verify` | 1,467 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 893 | 41.7% |
| `conventions` | 860 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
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
| **Atomaton Check** | (all) | 1662 |
| Atomaton Check | `run list` | 604 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 411 |
| Atomaton Check | `api graphql` | 147 |
| Atomaton Check | `api repos/:repo/issues/:n` | 104 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 88 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 33 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `pr view` | 8 |
| Atomaton Check | `api rate_limit` | 4 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| Atomaton Check | `release download` | 4 |
| Atomaton Check | `api user` | 3 |
| Atomaton Check | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 1080 |
| Atomaton Patrol | `api graphql` | 421 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 335 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 109 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 56 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 55 |
| Atomaton Patrol | `pr view` | 18 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Patrol | `label create` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| **Atomaton Runner** | (all) | 1020 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 219 |
| Atomaton Runner | `api graphql` | 163 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 134 |
| Atomaton Runner | `run list` | 110 |
| Atomaton Runner | `pr view` | 80 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...e02f6544f58561ff640dcedfde2b7cfc018de4f6` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `issue view` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...fb611d546265783f663865e75b80757c0aa286c8` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/rescue/:n/engineer` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...24074f420e1136bbe3d725d223cb0b4b27777964` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Validate PR** | (all) | 637 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 89 |
| Atomaton Validate PR | `pr view` | 72 |
| Atomaton Validate PR | `api graphql` | 67 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 64 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 26 |
| Atomaton Validate PR | `release download` | 22 |
| Atomaton Validate PR | `workflow run` | 22 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/c31136cf770ebee216c1f6228b4a121662af1390...dc87fea52640f19f4de15360909d24808ff949f3` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 187 |
| Atomaton Manual Comment | `run list` | 49 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton Manual Comment | `api graphql` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 24 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton PR Closed** | (all) | 81 |
| Atomaton PR Closed | `api graphql` | 23 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 14 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 17 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...b0ce1026df54bb7f29f53d1fed53cc53ee013178` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/dd17dab955dacf917e06838de113c96a1b2a8d48...cfc827d856fba2c758d8702badec7cb8aa5bf7e8` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 4698 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 72 | 5138 | 642 | Atomaton Validate PR: 604, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 2075, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Runner: 1098, Atomaton Patrol: 1080, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17 |
| 2026-12-24 04:00 | 6 | 107 | 17 | Atomaton Validate PR: 74, Atomaton Manual Comment: 11, Atomaton PR Closed: 22 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51502265480#1** |  |  | 12 | 1 |  |  |
| 51502265480 | Atomaton Validate PR / validate | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 2 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `api repos/:repo/compare/c31136cf770ebee216c1f6228b4a121662af1390...dc87fea52640f19f4de15360909d24808ff949f3` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51502265480 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51502220437#1** |  |  | 38 | 7 |  |  |
| 51502220437 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 2 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 1 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51502220437 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51502601571#1** |  |  | 15 | 0 |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51502601571 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51502566177#1** |  |  | 7 | 1 |  |  |
| 51502566177 | Atomaton Validate PR / validate | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 2 |  |  |  |
| 51502566177 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51502566177 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502566177 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51502566177 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502566177 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51502647156#1** |  |  | 12 | 1 |  |  |
| 51502647156 | Atomaton Validate PR / validate | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51502647156 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51502958829#1** |  |  | 44 | 7 |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 2 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 1 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51502958829 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51503084588#1** |  |  | 32 | 3 |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 3 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51503084588 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51503320101#1** |  |  | 9 | 1 |  |  |
| 51503320101 | Atomaton Validate PR / validate | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 2 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51503320101 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51503639801#1** |  |  | 30 | 2 |  |  |
| 51503639801 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51503639801 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 9 |  |  |  |
| 51503639801 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51503639801 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51503639801 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / resolve-parent | `api graphql` | 2 |  |  |  |
| 51503639801 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51503639801 | Atomaton PR Closed / notify-parent | `issue comment` | 1 |  |  |  |
| **51503582077#1** |  |  | 8 | 1 |  |  |
| 51503582077 | Atomaton Validate PR / validate | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 2 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51503582077 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51504066604#1** |  |  | 8 | 1 |  |  |
| 51504066604 | Atomaton Validate PR / validate | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 2 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51504066604 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51504240803#1** |  |  | 7 | 1 |  |  |
| 51504240803 | Atomaton Validate PR / validate | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 2 |  |  |  |
| 51504240803 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51504240803 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51504240803 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51504240803 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51504240803 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51504575667#1** |  |  | 27 | 6 |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 2 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/compare/c31136cf770ebee216c1f6228b4a121662af1390...dc87fea52640f19f4de15360909d24808ff949f3` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51504575667 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51504864957#1** |  |  | 9 | 1 |  |  |
| 51504864957 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51504864957 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51504864957 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51504864957 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51504864957 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51505147586#1** |  |  | 2 | 0 |  |  |
| 51505147586 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51505147586 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51504944543#1** |  |  | 16 | 2 |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 2 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51504944543 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51505259619#1** |  |  | 9 | 1 |  |  |
| 51505259619 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51505259619 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51505259619 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51505259619 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51505259619 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51505260789#1** |  |  | 21 | 5 |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 2 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51505175692#1** |  |  | 37 | 7 |  |  |
| 51505175692 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 1 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51505175692 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51505679978#1** |  |  | 22 | 2 |  |  |
| 51505679978 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
