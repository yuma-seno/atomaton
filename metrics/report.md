# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-19.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,352 | 1.6% | 47 | 4,391 | 8 | 7.3 |
| Last 30 days | 3,228 | 4.1% | 116 | 5,108 | 11 | 10.2 |
| Last year | 4,009 | 4.7% | 157 | 10,246 | 11 | 11.7 |
| All time | 4,009 | 4.7% | 157 | 10,246 | 11 | 11.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,820 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

581 sessions.

**Ran to an end without a report:** 104 of 575 sessions whose last run the core recorded as `completed` — 18.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**714,420,631 tokens** over 671 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 655 of 671 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 348,080 | 2,762,691 | 10,378,153 | 30,306,423 | 714,420,631 |
| messages per session | 53 | 215 | 331 | 523 | 48,847 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 201 | 34.6% |
| `reviewer` | 200 | 34.4% |
| `atomaton` | 127 | 21.9% |
| `architect` | 46 | 7.9% |
| `designer` | 7 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,520 | 286 | 151 | 3% |
| `read` | 4,216 | 72 | 6 | 1.7% |
| `grep` | 2,308 | 92 | 4 | 4% |
| `edit` | 1,309 | 40 | 1 | 3.1% |
| `fetch` | 380 | 31 | 1 | 8.2% |
| `check_merge_readiness` | 358 | 1 | 0 | 0.3% |
| `commit_and_push` | 354 | 29 | 2 | 8.2% |
| `create_pr` | 316 | 72 | 2 | 22.8% |
| `load_skill` | 314 | 1 | 2 | 0.3% |
| `get_issue_comments` | 312 | 1 | 1 | 0.3% |
| `get_pr` | 295 | 5 | 2 | 1.7% |
| `write` | 291 | 3 | 0 | 1% |
| `get_issue` | 250 | 0 | 0 | 0% |
| `get_check_runs` | 248 | 6 | 0 | 2.4% |
| `request_close_issue` | 197 | 1 | 0 | 0.5% |
| `get_pr_diff` | 171 | 1 | 0 | 0.6% |
| `merge_pr` | 161 | 1 | 0 | 0.6% |
| `get_branch` | 153 | 1 | 0 | 0.7% |
| `glob` | 135 | 1 | 0 | 0.7% |
| `search_code` | 117 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 107 | 5 | 1 | 4.7% |
| `search_issues` | 104 | 1 | 0 | 1% |
| `update_pr` | 96 | 9 | 0 | 9.4% |
| `get_pr_reviews` | 90 | 1 | 0 | 1.1% |
| `list` | 80 | 1 | 0 | 1.3% |
| `launch_sub_agent` | 72 | 4 | 0 | 5.6% |
| `delegate` | 58 | 2 | 0 | 3.4% |
| `get_job_log` | 52 | 4 | 1 | 7.7% |
| `list_workflow_runs` | 46 | 0 | 0 | 0% |
| `merge_base_into_branch` | 45 | 9 | 3 | 20% |
| `get_workflow_run` | 43 | 0 | 2 | 0% |
| `list_pr_review_comments` | 41 | 0 | 0 | 0% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `delegate_readonly_large` | 33 | 0 | 0 | 0% |
| `delegate_large` | 29 | 1 | 0 | 3.4% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,701 | 70.4% |
| `edit` | 1,266 | 13.3% |
| `search` | 784 | 8.2% |
| `open` | 505 | 5.3% |
| `verify` | 264 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 165 | 52.5% |
| `japanese` | 126 | 40.1% |
| `invariant-shape` | 7 | 2.2% |
| `reference-repos` | 4 | 1.3% |
| `web-search` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,426 sessions.

**Ran to an end without a report:** 359 of 1,386 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,406,271,493 tokens** over 1,483 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,467 of 1,483 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 773,806 | 3,675,495 | 11,486,057 | 35,882,108 | 2,406,271,493 |
| messages per session | 92 | 235 | 343 | 598 | 160,388 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 516 | 36.2% |
| `engineer` | 479 | 33.6% |
| `atomaton` | 370 | 25.9% |
| `architect` | 53 | 3.7% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,588 | 730 | 460 | 2.4% |
| `read` | 18,719 | 181 | 17 | 1% |
| `grep` | 9,493 | 168 | 22 | 1.8% |
| `edit` | 5,393 | 136 | 1 | 2.5% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `load_skill` | 1,349 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,072 | 39 | 0 | 3.6% |
| `get_pr` | 1,066 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,056 | 2 | 2 | 0.2% |
| `check_merge_readiness` | 1,012 | 10 | 0 | 1% |
| `commit_and_push` | 919 | 63 | 2 | 6.9% |
| `get_issue` | 895 | 1 | 2 | 0.1% |
| `create_pr` | 721 | 116 | 2 | 16.1% |
| `write` | 711 | 10 | 0 | 1.4% |
| `get_branch` | 613 | 5 | 0 | 0.8% |
| `list` | 613 | 4 | 0 | 0.7% |
| `glob` | 565 | 1 | 1 | 0.2% |
| `get_pr_diff` | 548 | 1 | 0 | 0.2% |
| `request_close_issue` | 481 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 430 | 3 | 0 | 0.7% |
| `search_issues` | 338 | 1 | 0 | 0.3% |
| `search_code` | 335 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 237 | 20 | 0 | 8.4% |
| `create_sub_issue` | 216 | 8 | 1 | 3.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 132 | 4 | 0 | 3% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `merge_base_into_branch` | 114 | 13 | 3 | 11.4% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 100 | 3 | 0 | 3% |
| `delegate_readonly` | 84 | 0 | 0 | 0% |
| `delegate_large` | 56 | 3 | 0 | 5.4% |
| `create_root_issue` | 53 | 1 | 0 | 1.9% |
| `get_job_log` | 52 | 4 | 1 | 7.7% |
| `delegate_readonly_large` | 50 | 0 | 0 | 0% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `list_workflow_runs` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 0 | 2 | 0% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,220 | 72.6% |
| `edit` | 3,325 | 10.9% |
| `search` | 2,665 | 8.7% |
| `open` | 1,301 | 4.3% |
| `verify` | 1,077 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 712 | 52.8% |
| `japanese` | 566 | 42% |
| `invariant-shape` | 17 | 1.3% |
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
| `writing/japanese` | 1 | 0.1% |

## Last year

1,727 sessions.

**Ran to an end without a report:** 414 of 1,674 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,517,206,510 tokens** over 1,873 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,855 of 1,873 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 883,077 | 4,255,929 | 16,096,532 | 73,718,100 | 3,517,206,510 |
| messages per session | 99 | 253 | 425 | 731 | 211,889 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 640 | 37.1% |
| `engineer` | 576 | 33.4% |
| `atomaton` | 449 | 26% |
| `architect` | 54 | 3.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,862 | 898 | 581 | 2.3% |
| `read` | 24,864 | 213 | 17 | 0.9% |
| `grep` | 14,269 | 280 | 42 | 2% |
| `edit` | 7,553 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,432 | 10 | 2 | 0.7% |
| `get_pr` | 1,416 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,411 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,410 | 2 | 12 | 0.1% |
| `get_issue` | 1,257 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,219 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,115 | 72 | 2 | 6.5% |
| `list` | 975 | 9 | 0 | 0.9% |
| `write` | 910 | 12 | 0 | 1.3% |
| `create_pr` | 891 | 171 | 2 | 19.2% |
| `glob` | 884 | 2 | 2 | 0.2% |
| `get_branch` | 818 | 5 | 0 | 0.6% |
| `get_pr_diff` | 687 | 4 | 0 | 0.6% |
| `request_close_issue` | 584 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 495 | 3 | 0 | 0.6% |
| `search_issues` | 469 | 1 | 3 | 0.2% |
| `search_code` | 387 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 238 | 8 | 1 | 3.4% |
| `update_pr` | 237 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 158 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 129 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 113 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 57 | 0 | 3 | 0% |
| `get_job_log` | 52 | 4 | 1 | 7.7% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 0 | 2 | 0% |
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
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,831 | 74.2% |
| `edit` | 3,957 | 10.2% |
| `search` | 3,192 | 8.2% |
| `open` | 1,564 | 4% |
| `verify` | 1,318 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 712 | 43.4% |
| `japanese` | 566 | 34.5% |
| `project/conventions` | 241 | 14.7% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 17 | 1% |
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

1,844 sessions.

**Ran to an end without a report:** 414 of 1,674 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,517,206,510 tokens** over 1,873 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,855 of 1,873 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 883,077 | 4,255,929 | 16,096,532 | 73,718,100 | 3,517,206,510 |
| messages per session | 91 | 246 | 408 | 731 | 212,377 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 659 | 35.7% |
| `reviewer` | 649 | 35.2% |
| `atomaton` | 473 | 25.7% |
| `architect` | 54 | 2.9% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,862 | 898 | 581 | 2.3% |
| `read` | 24,864 | 213 | 17 | 0.9% |
| `grep` | 14,269 | 280 | 42 | 2% |
| `edit` | 7,553 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,432 | 10 | 2 | 0.7% |
| `get_pr` | 1,416 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,411 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,410 | 2 | 12 | 0.1% |
| `get_issue` | 1,257 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,219 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,115 | 72 | 2 | 6.5% |
| `list` | 975 | 9 | 0 | 0.9% |
| `write` | 910 | 12 | 0 | 1.3% |
| `create_pr` | 891 | 171 | 2 | 19.2% |
| `glob` | 884 | 2 | 2 | 0.2% |
| `get_branch` | 818 | 5 | 0 | 0.6% |
| `get_pr_diff` | 687 | 4 | 0 | 0.6% |
| `request_close_issue` | 584 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 495 | 3 | 0 | 0.6% |
| `search_issues` | 469 | 1 | 3 | 0.2% |
| `search_code` | 387 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 238 | 8 | 1 | 3.4% |
| `update_pr` | 237 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 158 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 129 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 113 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 57 | 0 | 3 | 0% |
| `get_job_log` | 52 | 4 | 1 | 7.7% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 46 | 0 | 0 | 0% |
| `get_workflow_run` | 43 | 0 | 2 | 0% |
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
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,831 | 74.2% |
| `edit` | 3,957 | 10.2% |
| `search` | 3,192 | 8.2% |
| `open` | 1,564 | 4% |
| `verify` | 1,318 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 712 | 43.4% |
| `japanese` | 566 | 34.5% |
| `project/conventions` | 241 | 14.7% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 17 | 1% |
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
| 2026-12-19 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-19 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-19 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
