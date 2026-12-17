# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,250 | 1.5% | 90 | 4,391 | 10 | 9.6 |
| Last 30 days | 2,748 | 4.6% | 156 | 5,108 | 12 | 11.3 |
| Last year | 3,529 | 5.2% | 190 | 10,246 | 13 | 12.8 |
| All time | 3,529 | 5.2% | 190 | 10,246 | 13 | 12.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,345 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

543 sessions.

**Ran to an end without a report:** 144 of 537 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**901,860,797 tokens** over 587 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 585 of 587 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 692,005 | 3,366,622 | 11,979,849 | 30,306,423 | 901,860,797 |
| messages per session | 94 | 235 | 331 | 523 | 59,991 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 198 | 36.5% |
| `reviewer` | 188 | 34.6% |
| `atomaton` | 132 | 24.3% |
| `architect` | 18 | 3.3% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,343 | 295 | 170 | 2.4% |
| `read` | 6,260 | 62 | 6 | 1% |
| `grep` | 3,173 | 57 | 2 | 1.8% |
| `edit` | 1,792 | 39 | 1 | 2.2% |
| `fetch` | 519 | 54 | 1 | 10.4% |
| `load_skill` | 433 | 1 | 2 | 0.2% |
| `get_check_runs` | 410 | 16 | 0 | 3.9% |
| `get_pr` | 408 | 5 | 1 | 1.2% |
| `check_merge_readiness` | 400 | 6 | 0 | 1.5% |
| `get_issue_comments` | 394 | 0 | 1 | 0% |
| `commit_and_push` | 381 | 34 | 1 | 8.9% |
| `write` | 317 | 4 | 0 | 1.3% |
| `get_issue` | 300 | 1 | 0 | 0.3% |
| `create_pr` | 274 | 43 | 1 | 15.7% |
| `get_pr_diff` | 232 | 1 | 0 | 0.4% |
| `get_branch` | 207 | 4 | 0 | 1.9% |
| `request_close_issue` | 180 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 162 | 1 | 0 | 0.6% |
| `glob` | 158 | 0 | 1 | 0% |
| `merge_pr` | 148 | 2 | 0 | 1.4% |
| `update_pr` | 134 | 11 | 0 | 8.2% |
| `list` | 112 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 97 | 2 | 1 | 2.1% |
| `search_code` | 95 | 0 | 0 | 0% |
| `search_issues` | 92 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `launch_sub_agent` | 62 | 2 | 0 | 3.2% |
| `merge_base_into_branch` | 42 | 9 | 0 | 21.4% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 33 | 1 | 0 | 3% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly` | 17 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 14 | 0 | 0 | 0% |
| `delegate_large` | 14 | 2 | 0 | 14.3% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `list_workflow_runs` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,038 | 73.2% |
| `edit` | 1,489 | 12.1% |
| `search` | 935 | 7.6% |
| `open` | 525 | 4.3% |
| `verify` | 356 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 239 | 55.2% |
| `japanese` | 170 | 39.3% |
| `invariant-shape` | 9 | 2.1% |
| `web-search` | 5 | 1.2% |
| `vector-design` | 3 | 0.7% |
| `environment` | 2 | 0.5% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |

## Last 30 days

1,227 sessions.

**Ran to an end without a report:** 346 of 1,188 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,295,741,671 tokens** over 1,224 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,222 of 1,224 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,021,179 | 4,092,747 | 11,772,980 | 35,882,108 | 2,295,741,671 |
| messages per session | 105 | 241 | 346 | 598 | 150,452 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 448 | 36.5% |
| `engineer` | 416 | 33.9% |
| `atomaton` | 332 | 27.1% |
| `architect` | 23 | 1.9% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,276 | 659 | 438 | 2.3% |
| `read` | 18,145 | 157 | 17 | 0.9% |
| `grep` | 8,985 | 120 | 19 | 1.3% |
| `edit` | 5,240 | 128 | 1 | 2.4% |
| `fetch` | 1,347 | 97 | 1 | 7.2% |
| `load_skill` | 1,295 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,047 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,031 | 1 | 2 | 0.1% |
| `get_pr` | 1,022 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 895 | 10 | 0 | 1.1% |
| `get_issue` | 857 | 2 | 2 | 0.2% |
| `commit_and_push` | 819 | 59 | 1 | 7.2% |
| `write` | 687 | 10 | 0 | 1.5% |
| `list` | 602 | 4 | 0 | 0.7% |
| `create_pr` | 598 | 79 | 1 | 13.2% |
| `get_branch` | 585 | 4 | 0 | 0.7% |
| `glob` | 535 | 0 | 1 | 0% |
| `get_pr_diff` | 523 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 408 | 4 | 0 | 1% |
| `merge_pr` | 360 | 2 | 0 | 0.6% |
| `search_issues` | 289 | 1 | 0 | 0.3% |
| `search_code` | 283 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `create_sub_issue` | 185 | 5 | 1 | 2.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 122 | 0 | 4 | 0% |
| `launch_sub_agent` | 112 | 2 | 0 | 1.8% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `merge_base_into_branch` | 96 | 12 | 0 | 12.5% |
| `delegate` | 65 | 2 | 0 | 3.1% |
| `delegate_readonly` | 65 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `delegate_readonly_large` | 31 | 0 | 0 | 0% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `list_workflow_runs` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,350 | 72.9% |
| `edit` | 3,095 | 10.6% |
| `search` | 2,587 | 8.8% |
| `open` | 1,214 | 4.1% |
| `verify` | 1,030 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 53.4% |
| `japanese` | 537 | 41.5% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.2% |
| `web-search` | 15 | 1.2% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,528 sessions.

**Ran to an end without a report:** 401 of 1,476 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,406,676,688 tokens** over 1,614 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,610 of 1,614 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,099,294 | 4,714,238 | 17,628,752 | 73,718,100 | 3,406,676,688 |
| messages per session | 109 | 262 | 445 | 731 | 201,953 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 572 | 37.4% |
| `engineer` | 513 | 33.6% |
| `atomaton` | 411 | 26.9% |
| `architect` | 24 | 1.6% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,550 | 827 | 559 | 2.2% |
| `read` | 24,290 | 189 | 17 | 0.8% |
| `grep` | 13,761 | 232 | 39 | 1.7% |
| `edit` | 7,400 | 163 | 1 | 2.2% |
| `fetch` | 2,389 | 195 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,386 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,385 | 1 | 12 | 0.1% |
| `load_skill` | 1,378 | 10 | 2 | 0.7% |
| `get_pr` | 1,372 | 15 | 3 | 1.1% |
| `get_issue` | 1,219 | 16 | 7 | 1.3% |
| `check_merge_readiness` | 1,102 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,015 | 68 | 1 | 6.7% |
| `list` | 964 | 9 | 0 | 0.9% |
| `write` | 886 | 12 | 0 | 1.4% |
| `glob` | 854 | 1 | 2 | 0.1% |
| `get_branch` | 790 | 4 | 0 | 0.5% |
| `create_pr` | 768 | 134 | 1 | 17.4% |
| `get_pr_diff` | 662 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 511 | 5 | 0 | 1% |
| `merge_pr` | 425 | 2 | 0 | 0.5% |
| `search_issues` | 420 | 1 | 3 | 0.2% |
| `search_code` | 335 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 207 | 5 | 1 | 2.4% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 138 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 100 | 12 | 0 | 12% |
| `delegate` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 45 | 3 | 0 | 6.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 38 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `list_workflow_runs` | 4 | 0 | 0 | 0% |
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
| `other` | 27,961 | 74.5% |
| `edit` | 3,727 | 9.9% |
| `search` | 3,114 | 8.3% |
| `open` | 1,477 | 3.9% |
| `verify` | 1,271 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 43.5% |
| `japanese` | 537 | 33.8% |
| `project/conventions` | 241 | 15.2% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,643 sessions.

**Ran to an end without a report:** 401 of 1,476 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,406,676,688 tokens** over 1,614 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,610 of 1,614 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,099,294 | 4,714,238 | 17,628,752 | 73,718,100 | 3,406,676,688 |
| messages per session | 102 | 256 | 439 | 731 | 202,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 594 | 36.2% |
| `reviewer` | 581 | 35.4% |
| `atomaton` | 435 | 26.5% |
| `architect` | 24 | 1.5% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,550 | 827 | 559 | 2.2% |
| `read` | 24,290 | 189 | 17 | 0.8% |
| `grep` | 13,761 | 232 | 39 | 1.7% |
| `edit` | 7,400 | 163 | 1 | 2.2% |
| `fetch` | 2,389 | 195 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,386 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,385 | 1 | 12 | 0.1% |
| `load_skill` | 1,378 | 10 | 2 | 0.7% |
| `get_pr` | 1,372 | 15 | 3 | 1.1% |
| `get_issue` | 1,219 | 16 | 7 | 1.3% |
| `check_merge_readiness` | 1,102 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,015 | 68 | 1 | 6.7% |
| `list` | 964 | 9 | 0 | 0.9% |
| `write` | 886 | 12 | 0 | 1.4% |
| `glob` | 854 | 1 | 2 | 0.1% |
| `get_branch` | 790 | 4 | 0 | 0.5% |
| `create_pr` | 768 | 134 | 1 | 17.4% |
| `get_pr_diff` | 662 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 511 | 5 | 0 | 1% |
| `merge_pr` | 425 | 2 | 0 | 0.5% |
| `search_issues` | 420 | 1 | 3 | 0.2% |
| `search_code` | 335 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 207 | 5 | 1 | 2.4% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 138 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 100 | 12 | 0 | 12% |
| `delegate` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 45 | 3 | 0 | 6.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 38 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `list_workflow_runs` | 4 | 0 | 0 | 0% |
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
| `other` | 27,961 | 74.5% |
| `edit` | 3,727 | 9.9% |
| `search` | 3,114 | 8.3% |
| `open` | 1,477 | 3.9% |
| `verify` | 1,271 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 43.5% |
| `japanese` | 537 | 33.8% |
| `project/conventions` | 241 | 15.2% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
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
| 2026-12-17 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-17 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-17 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
