# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,535 | 3.1% | 54 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,199 | 3.7% | 96 | 5,108 | 9 | 10.0 |
| Last year | 6,033 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 6,033 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,771 |
| `failed` | 183 |
| `context_limit` | 40 |
| `stopped` | 39 |

## Last 7 days

867 sessions.

**Ran to an end without a report:** 214 of 850 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**810,136,239 tokens** over 1,321 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,298 of 1,321 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 374,625 | 1,338,740 | 3,525,719 | 9,592,390 | 810,136,239 |
| messages per session | 56 | 150 | 283 | 345 | 62,944 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 298 | 34.4% |
| `reviewer` | 296 | 34.1% |
| `atomaton` | 204 | 23.5% |
| `architect` | 69 | 8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,259 | 369 | 132 | 4.5% |
| `read` | 4,637 | 100 | 3 | 2.2% |
| `grep` | 2,909 | 236 | 7 | 8.1% |
| `check_merge_readiness` | 1,011 | 41 | 2 | 4.1% |
| `edit` | 705 | 16 | 0 | 2.3% |
| `get_issue_comments` | 639 | 16 | 2 | 2.5% |
| `commit_and_push` | 614 | 65 | 4 | 10.6% |
| `load_skill` | 613 | 13 | 1 | 2.1% |
| `create_pr` | 474 | 126 | 2 | 26.6% |
| `merge_base_into_branch` | 468 | 61 | 9 | 13% |
| `get_issue` | 439 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 409 | 20 | 1 | 4.9% |
| `get_pr` | 392 | 9 | 1 | 2.3% |
| `get_pr_diff` | 371 | 2 | 0 | 0.5% |
| `search_issues` | 285 | 0 | 0 | 0% |
| `get_workflow_run` | 272 | 9 | 3 | 3.3% |
| `request_close_issue` | 258 | 4 | 0 | 1.6% |
| `get_job_log` | 247 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 213 | 13 | 0 | 6.1% |
| `merge_pr` | 194 | 2 | 0 | 1% |
| `get_branch` | 187 | 5 | 1 | 2.7% |
| `fetch` | 174 | 9 | 0 | 5.2% |
| `update_pr` | 167 | 6 | 0 | 3.6% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `write` | 146 | 3 | 0 | 2.1% |
| `search_code` | 143 | 0 | 0 | 0% |
| `glob` | 121 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `delegate_large` | 97 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `list_prs` | 73 | 0 | 1 | 0% |
| `list` | 65 | 2 | 0 | 3.1% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,611 | 67.9% |
| `edit` | 1,407 | 17% |
| `open` | 631 | 7.6% |
| `search` | 398 | 4.8% |
| `verify` | 212 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 387 | 63.1% |
| `conventions` | 192 | 31.3% |
| `invariant-shape` | 24 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,041 sessions.

**Ran to an end without a report:** 544 of 1,985 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,078,048,744 tokens** over 2,511 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,486 of 2,511 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,952 | 2,790,441 | 9,217,315 | 35,882,108 | 3,078,048,744 |
| messages per session | 83 | 222 | 338 | 598 | 210,298 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 726 | 35.6% |
| `engineer` | 694 | 34% |
| `atomaton` | 526 | 25.8% |
| `architect` | 87 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,085 | 1,022 | 565 | 2.8% |
| `read` | 22,369 | 250 | 20 | 1.1% |
| `grep` | 11,636 | 350 | 26 | 3% |
| `edit` | 5,853 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,887 | 51 | 2 | 2.7% |
| `load_skill` | 1,877 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,659 | 17 | 4 | 1% |
| `fetch` | 1,501 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,411 | 122 | 5 | 8.6% |
| `get_pr` | 1,399 | 15 | 4 | 1.1% |
| `get_issue` | 1,287 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,243 | 52 | 0 | 4.2% |
| `create_pr` | 1,045 | 197 | 3 | 18.9% |
| `get_pr_diff` | 888 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 762 | 9 | 1 | 1.2% |
| `request_close_issue` | 653 | 8 | 0 | 1.2% |
| `glob` | 634 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `merge_base_into_branch` | 562 | 73 | 9 | 13% |
| `search_issues` | 559 | 1 | 0 | 0.2% |
| `merge_pr` | 545 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 420 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 394 | 26 | 0 | 6.6% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 193 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `delegate_large` | 133 | 3 | 0 | 2.3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly_large` | 109 | 0 | 0 | 0% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `sync_branch` | 72 | 23 | 0 | 31.9% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 16 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,645 | 71.8% |
| `edit` | 4,430 | 11.9% |
| `search` | 2,959 | 8% |
| `open` | 1,819 | 4.9% |
| `verify` | 1,232 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 917 | 48.9% |
| `conventions` | 878 | 46.8% |
| `invariant-shape` | 40 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,364 sessions.

**Ran to an end without a report:** 606 of 2,295 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,212,493,836 tokens** over 2,920 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,893 of 2,920 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,212,493,836 |
| messages per session | 88 | 235 | 398 | 731 | 263,859 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 861 | 36.4% |
| `engineer` | 801 | 33.9% |
| `atomaton` | 606 | 25.6% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,662 | 1,194 | 688 | 2.6% |
| `read` | 28,861 | 284 | 20 | 1% |
| `grep` | 16,617 | 462 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,109 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,021 | 17 | 14 | 0.8% |
| `load_skill` | 1,978 | 23 | 3 | 1.2% |
| `get_pr` | 1,764 | 24 | 4 | 1.4% |
| `get_issue` | 1,654 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,619 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,598 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,227 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,031 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 966 | 4 | 2 | 0.4% |
| `request_close_issue` | 765 | 9 | 0 | 1.2% |
| `search_issues` | 693 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 567 | 73 | 9 | 12.9% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 394 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 141 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 116 | 0 | 3 | 0% |
| `sync_branch` | 88 | 30 | 0 | 34.1% |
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
| `get_issue_family` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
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
| `other` | 33,492 | 73.3% |
| `edit` | 5,103 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,092 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 917 | 41.9% |
| `conventions` | 878 | 40.1% |
| `project/conventions` | 241 | 11% |
| `invariant-shape` | 40 | 1.8% |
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
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,494 sessions.

**Ran to an end without a report:** 606 of 2,295 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,212,493,836 tokens** over 2,920 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,893 of 2,920 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,212,493,836 |
| messages per session | 83 | 232 | 397 | 731 | 264,452 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 894 | 35.8% |
| `reviewer` | 873 | 35% |
| `atomaton` | 630 | 25.3% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,662 | 1,194 | 688 | 2.6% |
| `read` | 28,861 | 284 | 20 | 1% |
| `grep` | 16,617 | 462 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,109 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,021 | 17 | 14 | 0.8% |
| `load_skill` | 1,978 | 23 | 3 | 1.2% |
| `get_pr` | 1,764 | 24 | 4 | 1.4% |
| `get_issue` | 1,654 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,619 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,598 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,227 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,031 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 966 | 4 | 2 | 0.4% |
| `request_close_issue` | 765 | 9 | 0 | 1.2% |
| `search_issues` | 693 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 567 | 73 | 9 | 12.9% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 394 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 141 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 116 | 0 | 3 | 0% |
| `sync_branch` | 88 | 30 | 0 | 34.1% |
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
| `get_issue_family` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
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
| `other` | 33,492 | 73.3% |
| `edit` | 5,103 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,092 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 917 | 41.9% |
| `conventions` | 878 | 40.1% |
| `project/conventions` | 241 | 11% |
| `invariant-shape` | 40 | 1.8% |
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
| **Atomaton Check** | (all) | 2999 |
| Atomaton Check | `run list` | 1120 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 759 |
| Atomaton Check | `api graphql` | 245 |
| Atomaton Check | `api repos/:repo/issues/:n` | 182 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 154 |
| Atomaton Check | `issue list` | 147 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 56 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 49 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Check | `workflow run` | 21 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `pr view` | 14 |
| Atomaton Check | `api rate_limit` | 7 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Check | `api user` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
| Atomaton Check | `release download` | 7 |
| Atomaton Check | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 960 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 404 |
| Atomaton Patrol | `api graphql` | 288 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 85 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 71 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `run list` | 12 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Runner** | (all) | 592 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 172 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 75 |
| Atomaton Runner | `api graphql` | 69 |
| Atomaton Runner | `run list` | 67 |
| Atomaton Runner | `pr view` | 38 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 13 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...faeb4b9a8eda4f33befb92df1e165bae25ab1c08` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/commits/053f68ac10f73164e414ec3422a2bac3d110c1e1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c315fa5e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 307 |
| Atomaton Validate PR | `pr view` | 46 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 40 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 18 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Validate PR | `api graphql` | 16 |
| Atomaton Validate PR | `release download` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 11 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...a13ba93950311b77808554a18f3f116b36e46b3e` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 291 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 147 |
| Atomaton Sub-Issue Closed | `api graphql` | 89 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 24 |
| Atomaton Sub-Issue Closed | `pr list` | 21 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-390` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-430` | 1 |
| **Atomaton Entry** | (all) | 174 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Entry | `api repos/:repo/issues` | 29 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api rate_limit` | 3 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 80 |
| Atomaton Manual Comment | `api graphql` | 24 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `run list` | 9 |
| Atomaton Manual Comment | `pr list` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 39 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 19 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 9 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Deploy | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...553170b55a4b54bb759160f328af054a810fe1e6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/c315fa5ec8025a8ecc1fcfc193cb74a7910abc32...39b7a01dcb1cfdc329409191309cb3433b34e37b` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/e476d7c7f0191acef9926a4bf4fe1046a20b5505...c315fa5ec8025a8ecc1fcfc193cb74a7910abc32` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...e476d7c7f0191acef9926a4bf4fe1046a20b5505` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Update** | (all) | 17 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 8 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 5492 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 37 | 2889 | 387 | Atomaton Validate PR: 163, Atomaton PR Closed: 16, Atomaton Patrol: 462, Atomaton Check: 1299, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Runner: 479, Atomaton Entry: 174, Atomaton Manual Comment: 17, Atomaton Sub-Issue Closed: 249, Atomaton Update: 17, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51553878660#1** |  |  | 26 | 0 |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51553878660 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51553776441#1** |  |  | 13 | 1 |  |  |
| 51553776441 | Atomaton Validate PR / machinery | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 2 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51553776441 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51553877376#1** |  |  | 2 | 0 |  |  |
| 51553877376 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51553877376 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51554121793#1** |  |  | 439 | 0 |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `run list` | 171 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 106 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51554121793 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51554121793 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51554121793 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51554121793 | Atomaton Check / signal-validation | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 1 |  |  |  |
| 51554121793 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51554121793 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51554121793 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51554121793 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51554109236#1** |  |  | 7 | 1 |  |  |
| 51554109236 | Atomaton Validate PR / validate | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 2 |  |  |  |
| 51554109236 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51554109236 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51554109236 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51554109236 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51554109236 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51555291600#1** |  |  | 1 | 0 |  |  |
| 51555291600 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51555251304#1** |  |  | 35 | 3 |  |  |
| 51555251304 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51555251304 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 2 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/statuses` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/statuses` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51555251304 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51554382073#1** |  |  | 85 | 25 | 19 | 8 |
| 51554382073 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51554382073 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51554382073 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |  |  |  |
| 51554382073 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51554382073 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51554382073 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51555742721#1** |  |  | 7 | 0 |  |  |
| 51555742721 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51555742721 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51555741446#1** |  |  | 1 | 0 |  |  |
| 51555741446 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51555829656#1** |  |  | 4 | 0 |  |  |
| 51555829656 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...553170b55a4b54bb759160f328af054a810fe1e6` | 1 |  |  |  |
| 51555829656 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51555829656 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51555829656 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51555850295#1** |  |  | 9 | 1 |  |  |
| 51555850295 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51555850295 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51555850295 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51555850295 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51555850295 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51549379837#1** |  |  | 204 | 27 | -217 | -177 |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 90 |  |  |  |
| 51549379837 | Atomaton Runner / run | `run list` | 19 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51549379837 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 8 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51549379837 | Atomaton Runner / run | `workflow run` | 5 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/collaborators` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/compare/main...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `pr edit` | 2 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/commits/053f68ac10f73164e414ec3422a2bac3d110c1e1/check-runs` | 1 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/compare/main...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51549379837 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51555820849#1** |  |  | 2 | 0 |  |  |
| 51555820849 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 1 |  |  |  |
| 51555820849 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| **51555884167#1** |  |  | 2 | 0 |  |  |
| 51555884167 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 1 |  |  |  |
| 51555884167 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| **51555873264#1** |  |  | 43 | 9 |  |  |
| 51555873264 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 2 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51555873264 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51556040548#1** |  |  | 183 | 72 |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 53 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 39 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 16 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 60 |  |  |  |
| 51556040548 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51556037958#1** |  |  | 2 | 0 |  |  |
| 51556037958 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51556037958 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51556959844#1** |  |  | 38 | 0 | 34 | 0 |
| 51556959844 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51556959844 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51556959844 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 30 |  |  |  |
| 51556959844 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51556959844 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51556959844 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51557184072#1** |  |  | 2 | 0 |  |  |
| 51557184072 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51557184072 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
