# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,342 | 1.6% | 43 | 4,391 | 8 | 7.2 |
| Last 30 days | 3,310 | 4% | 111 | 5,108 | 11 | 10.1 |
| Last year | 4,093 | 4.6% | 152 | 10,246 | 11 | 11.6 |
| All time | 4,093 | 4.6% | 152 | 10,246 | 11 | 11.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,904 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

601 sessions.

**Ran to an end without a report:** 113 of 595 sessions whose last run the core recorded as `completed` — 19%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**662,768,418 tokens** over 690 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 673 of 690 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 316,404 | 2,649,216 | 9,592,390 | 30,306,423 | 662,768,418 |
| messages per session | 49 | 209 | 330 | 523 | 47,621 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 208 | 34.6% |
| `reviewer` | 202 | 33.6% |
| `atomaton` | 131 | 21.8% |
| `architect` | 54 | 9% |
| `designer` | 6 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,314 | 285 | 146 | 3.1% |
| `read` | 3,971 | 78 | 6 | 2% |
| `grep` | 2,185 | 103 | 4 | 4.7% |
| `edit` | 1,206 | 34 | 1 | 2.8% |
| `fetch` | 357 | 31 | 1 | 8.7% |
| `check_merge_readiness` | 356 | 1 | 0 | 0.3% |
| `commit_and_push` | 356 | 28 | 2 | 7.9% |
| `create_pr` | 332 | 80 | 2 | 24.1% |
| `load_skill` | 307 | 1 | 2 | 0.3% |
| `write` | 279 | 2 | 0 | 0.7% |
| `get_pr` | 271 | 5 | 2 | 1.8% |
| `get_issue_comments` | 248 | 2 | 1 | 0.8% |
| `get_check_runs` | 229 | 6 | 0 | 2.6% |
| `get_issue` | 219 | 0 | 0 | 0% |
| `request_close_issue` | 203 | 0 | 0 | 0% |
| `merge_pr` | 167 | 1 | 0 | 0.6% |
| `get_pr_diff` | 161 | 1 | 0 | 0.6% |
| `get_branch` | 145 | 1 | 0 | 0.7% |
| `glob` | 130 | 1 | 0 | 0.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `create_sub_issue` | 112 | 5 | 1 | 4.5% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 101 | 1 | 0 | 1% |
| `update_pr` | 90 | 9 | 0 | 10% |
| `get_pr_reviews` | 78 | 1 | 0 | 1.3% |
| `list` | 78 | 1 | 0 | 1.3% |
| `launch_sub_agent` | 75 | 4 | 0 | 5.3% |
| `delegate` | 60 | 2 | 0 | 3.3% |
| `get_job_log` | 56 | 4 | 1 | 7.1% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 46 | 0 | 2 | 0% |
| `merge_base_into_branch` | 44 | 9 | 3 | 20.5% |
| `delegate_readonly_large` | 43 | 0 | 0 | 0% |
| `delegate_readonly` | 36 | 0 | 0 | 0% |
| `list_pr_review_comments` | 33 | 0 | 0 | 0% |
| `delegate_large` | 29 | 1 | 0 | 3.4% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,579 | 70.6% |
| `edit` | 1,281 | 13.8% |
| `search` | 730 | 7.8% |
| `open` | 482 | 5.2% |
| `verify` | 242 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 159 | 51.8% |
| `japanese` | 125 | 40.7% |
| `invariant-shape` | 8 | 2.6% |
| `reference-repos` | 4 | 1.3% |
| `web-search` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `atomaton-surface` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

1,471 sessions.

**Ran to an end without a report:** 374 of 1,431 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,425,198,683 tokens** over 1,530 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,513 of 1,530 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 722,362 | 3,651,091 | 11,424,370 | 35,882,108 | 2,425,198,683 |
| messages per session | 89 | 234 | 343 | 598 | 162,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 531 | 36.1% |
| `engineer` | 492 | 33.4% |
| `atomaton` | 379 | 25.8% |
| `architect` | 61 | 4.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,862 | 739 | 462 | 2.4% |
| `read` | 18,886 | 188 | 17 | 1% |
| `grep` | 9,615 | 180 | 22 | 1.9% |
| `edit` | 5,435 | 137 | 1 | 2.5% |
| `load_skill` | 1,368 | 1 | 2 | 0.1% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `get_check_runs` | 1,077 | 39 | 0 | 3.6% |
| `get_pr` | 1,073 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,064 | 3 | 2 | 0.3% |
| `check_merge_readiness` | 1,033 | 10 | 0 | 1% |
| `commit_and_push` | 937 | 63 | 2 | 6.7% |
| `get_issue` | 898 | 1 | 2 | 0.1% |
| `create_pr` | 745 | 124 | 2 | 16.6% |
| `write` | 713 | 10 | 0 | 1.4% |
| `get_branch` | 616 | 5 | 0 | 0.8% |
| `list` | 608 | 4 | 0 | 0.7% |
| `glob` | 570 | 1 | 1 | 0.2% |
| `get_pr_diff` | 555 | 1 | 0 | 0.2% |
| `request_close_issue` | 495 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 443 | 3 | 0 | 0.7% |
| `search_code` | 351 | 0 | 2 | 0% |
| `search_issues` | 340 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `create_sub_issue` | 224 | 8 | 1 | 3.6% |
| `launch_sub_agent` | 137 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `merge_base_into_branch` | 114 | 13 | 3 | 11.4% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 102 | 3 | 0 | 2.9% |
| `delegate_readonly` | 86 | 0 | 0 | 0% |
| `delegate_readonly_large` | 60 | 0 | 0 | 0% |
| `delegate_large` | 56 | 3 | 0 | 5.4% |
| `get_job_log` | 56 | 4 | 1 | 7.1% |
| `create_root_issue` | 53 | 1 | 0 | 1.9% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `get_workflow_run` | 46 | 0 | 2 | 0% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,433 | 72.7% |
| `edit` | 3,368 | 10.9% |
| `search` | 2,673 | 8.7% |
| `open` | 1,306 | 4.2% |
| `verify` | 1,082 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 722 | 52.8% |
| `japanese` | 575 | 42% |
| `invariant-shape` | 18 | 1.3% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,773 sessions.

**Ran to an end without a report:** 429 of 1,720 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,536,820,780 tokens** over 1,922 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,903 of 1,922 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 829,304 | 4,204,039 | 13,863,651 | 73,718,100 | 3,536,820,780 |
| messages per session | 97 | 251 | 425 | 731 | 213,994 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 655 | 36.9% |
| `engineer` | 589 | 33.2% |
| `atomaton` | 459 | 25.9% |
| `architect` | 62 | 3.5% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,138 | 907 | 583 | 2.3% |
| `read` | 25,048 | 220 | 17 | 0.9% |
| `grep` | 14,400 | 292 | 42 | 2% |
| `edit` | 7,595 | 172 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,452 | 10 | 2 | 0.7% |
| `get_pr` | 1,423 | 15 | 4 | 1.1% |
| `get_issue_comments` | 1,419 | 3 | 12 | 0.2% |
| `get_check_runs` | 1,416 | 52 | 0 | 3.7% |
| `get_issue` | 1,262 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,240 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,133 | 72 | 2 | 6.4% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 915 | 179 | 2 | 19.6% |
| `write` | 912 | 12 | 0 | 1.3% |
| `glob` | 889 | 2 | 2 | 0.2% |
| `get_branch` | 821 | 5 | 0 | 0.6% |
| `get_pr_diff` | 694 | 4 | 0 | 0.6% |
| `request_close_issue` | 598 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 508 | 3 | 0 | 0.6% |
| `search_issues` | 472 | 1 | 3 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 246 | 8 | 1 | 3.3% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 163 | 6 | 0 | 3.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 131 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly_large` | 67 | 0 | 3 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `get_job_log` | 56 | 4 | 1 | 7.1% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 46 | 0 | 2 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,046 | 74.2% |
| `edit` | 4,000 | 10.2% |
| `search` | 3,200 | 8.2% |
| `open` | 1,569 | 4% |
| `verify` | 1,323 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 722 | 43.4% |
| `japanese` | 575 | 34.6% |
| `project/conventions` | 241 | 14.5% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,890 sessions.

**Ran to an end without a report:** 429 of 1,720 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,536,820,780 tokens** over 1,922 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,903 of 1,922 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 829,304 | 4,204,039 | 13,863,651 | 73,718,100 | 3,536,820,780 |
| messages per session | 89 | 245 | 408 | 731 | 214,482 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 672 | 35.6% |
| `reviewer` | 664 | 35.1% |
| `atomaton` | 483 | 25.6% |
| `architect` | 62 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,138 | 907 | 583 | 2.3% |
| `read` | 25,048 | 220 | 17 | 0.9% |
| `grep` | 14,400 | 292 | 42 | 2% |
| `edit` | 7,595 | 172 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,452 | 10 | 2 | 0.7% |
| `get_pr` | 1,423 | 15 | 4 | 1.1% |
| `get_issue_comments` | 1,419 | 3 | 12 | 0.2% |
| `get_check_runs` | 1,416 | 52 | 0 | 3.7% |
| `get_issue` | 1,262 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,240 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,133 | 72 | 2 | 6.4% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 915 | 179 | 2 | 19.6% |
| `write` | 912 | 12 | 0 | 1.3% |
| `glob` | 889 | 2 | 2 | 0.2% |
| `get_branch` | 821 | 5 | 0 | 0.6% |
| `get_pr_diff` | 694 | 4 | 0 | 0.6% |
| `request_close_issue` | 598 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 508 | 3 | 0 | 0.6% |
| `search_issues` | 472 | 1 | 3 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 246 | 8 | 1 | 3.3% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 163 | 6 | 0 | 3.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 131 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly_large` | 67 | 0 | 3 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `get_job_log` | 56 | 4 | 1 | 7.1% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 46 | 0 | 2 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `edit_sub_issue_body` | 1 | 0 | 0 | 0% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,046 | 74.2% |
| `edit` | 4,000 | 10.2% |
| `search` | 3,200 | 8.2% |
| `open` | 1,569 | 4% |
| `verify` | 1,323 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 722 | 43.4% |
| `japanese` | 575 | 34.6% |
| `project/conventions` | 241 | 14.5% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-20 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-20 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-20 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
