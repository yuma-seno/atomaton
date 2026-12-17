# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,257 | 1.5% | 74 | 4,391 | 10 | 9.0 |
| Last 30 days | 2,867 | 4.4% | 146 | 5,108 | 12 | 11.0 |
| Last year | 3,648 | 5% | 182 | 10,246 | 12 | 12.5 |
| All time | 3,648 | 5% | 182 | 10,246 | 12 | 12.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,464 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

538 sessions.

**Ran to an end without a report:** 124 of 532 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**872,657,648 tokens** over 622 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 615 of 622 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 520,746 | 3,250,135 | 11,424,370 | 30,306,423 | 872,657,648 |
| messages per session | 84 | 232 | 330 | 523 | 56,270 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 187 | 34.8% |
| `reviewer` | 183 | 34% |
| `atomaton` | 134 | 24.9% |
| `architect` | 27 | 5% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,377 | 295 | 159 | 2.6% |
| `read` | 5,693 | 63 | 6 | 1.1% |
| `grep` | 2,968 | 61 | 2 | 2.1% |
| `edit` | 1,672 | 41 | 1 | 2.5% |
| `fetch` | 473 | 47 | 1 | 9.9% |
| `load_skill` | 393 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 388 | 6 | 0 | 1.5% |
| `get_pr` | 363 | 5 | 1 | 1.4% |
| `commit_and_push` | 360 | 32 | 1 | 8.9% |
| `get_check_runs` | 357 | 12 | 0 | 3.4% |
| `get_issue_comments` | 355 | 0 | 1 | 0% |
| `write` | 297 | 4 | 0 | 1.3% |
| `get_issue` | 287 | 0 | 0 | 0% |
| `create_pr` | 270 | 49 | 1 | 18.1% |
| `get_pr_diff` | 215 | 1 | 0 | 0.5% |
| `get_branch` | 191 | 4 | 0 | 2.1% |
| `request_close_issue` | 177 | 1 | 0 | 0.6% |
| `glob` | 158 | 1 | 1 | 0.6% |
| `merge_pr` | 145 | 2 | 0 | 1.4% |
| `get_pr_reviews` | 136 | 1 | 0 | 0.7% |
| `update_pr` | 123 | 10 | 0 | 8.1% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list` | 109 | 1 | 0 | 0.9% |
| `search_code` | 108 | 0 | 0 | 0% |
| `create_sub_issue` | 100 | 3 | 1 | 3% |
| `search_issues` | 97 | 1 | 0 | 1% |
| `list_pr_review_comments` | 67 | 0 | 0 | 0% |
| `launch_sub_agent` | 65 | 2 | 0 | 3.1% |
| `merge_base_into_branch` | 42 | 9 | 0 | 21.4% |
| `delegate` | 34 | 1 | 0 | 2.9% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 24 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `delegate_readonly_large` | 23 | 0 | 0 | 0% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `delegate_large` | 19 | 2 | 0 | 10.5% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_workflow_run` | 18 | 0 | 0 | 0% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `get_job_log` | 16 | 3 | 0 | 18.8% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,290 | 72.9% |
| `edit` | 1,413 | 12.4% |
| `search` | 874 | 7.7% |
| `open` | 506 | 4.4% |
| `verify` | 294 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 214 | 54.5% |
| `japanese` | 157 | 39.9% |
| `invariant-shape` | 8 | 2% |
| `reference-repos` | 3 | 0.8% |
| `vector-design` | 3 | 0.8% |
| `web-search` | 3 | 0.8% |
| `environment` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,268 sessions.

**Ran to an end without a report:** 342 of 1,229 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,330,550,180 tokens** over 1,308 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,301 of 1,308 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 925,357 | 3,960,230 | 11,546,188 | 35,882,108 | 2,330,550,180 |
| messages per session | 103 | 241 | 346 | 598 | 152,815 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 462 | 36.4% |
| `engineer` | 425 | 33.5% |
| `atomaton` | 341 | 26.9% |
| `architect` | 32 | 2.5% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,549 | 682 | 442 | 2.3% |
| `read` | 18,307 | 160 | 17 | 0.9% |
| `grep` | 9,111 | 127 | 19 | 1.4% |
| `edit` | 5,298 | 134 | 1 | 2.5% |
| `fetch` | 1,354 | 97 | 1 | 7.2% |
| `load_skill` | 1,311 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,054 | 39 | 0 | 3.7% |
| `get_pr` | 1,033 | 6 | 3 | 0.6% |
| `get_issue_comments` | 1,032 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 932 | 10 | 0 | 1.1% |
| `get_issue` | 864 | 1 | 2 | 0.1% |
| `commit_and_push` | 839 | 60 | 1 | 7.2% |
| `write` | 692 | 10 | 0 | 1.4% |
| `create_pr` | 619 | 86 | 1 | 13.9% |
| `list` | 604 | 4 | 0 | 0.7% |
| `get_branch` | 593 | 4 | 0 | 0.7% |
| `glob` | 544 | 1 | 1 | 0.2% |
| `get_pr_diff` | 534 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 460 | 1 | 0 | 0.2% |
| `request_close_issue` | 424 | 4 | 0 | 0.9% |
| `merge_pr` | 375 | 2 | 0 | 0.5% |
| `search_issues` | 304 | 1 | 0 | 0.3% |
| `search_code` | 298 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `create_sub_issue` | 188 | 6 | 1 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `launch_sub_agent` | 115 | 2 | 0 | 1.7% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 100 | 13 | 0 | 13% |
| `delegate_readonly` | 72 | 0 | 0 | 0% |
| `delegate` | 67 | 2 | 0 | 3% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 37 | 0 | 0 | 0% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_workflow_run` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 16 | 3 | 0 | 18.8% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,522 | 72.8% |
| `edit` | 3,145 | 10.6% |
| `search` | 2,607 | 8.8% |
| `open` | 1,235 | 4.2% |
| `verify` | 1,040 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 696 | 53.1% |
| `japanese` | 547 | 41.7% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `web-search` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,569 sessions.

**Ran to an end without a report:** 397 of 1,517 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,441,485,197 tokens** over 1,698 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,689 of 1,698 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,010,705 | 4,544,302 | 17,628,752 | 73,718,100 | 3,441,485,197 |
| messages per session | 107 | 259 | 445 | 731 | 204,316 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 586 | 37.3% |
| `engineer` | 522 | 33.3% |
| `atomaton` | 420 | 26.8% |
| `architect` | 33 | 2.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,823 | 850 | 563 | 2.2% |
| `read` | 24,452 | 192 | 17 | 0.8% |
| `grep` | 13,887 | 239 | 39 | 1.7% |
| `edit` | 7,458 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,394 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,393 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,383 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,139 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,035 | 69 | 1 | 6.7% |
| `list` | 966 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 863 | 2 | 2 | 0.2% |
| `get_branch` | 798 | 4 | 0 | 0.5% |
| `create_pr` | 789 | 141 | 1 | 17.9% |
| `get_pr_diff` | 673 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 542 | 1 | 0 | 0.2% |
| `request_close_issue` | 527 | 5 | 0 | 0.9% |
| `merge_pr` | 440 | 2 | 0 | 0.5% |
| `search_issues` | 435 | 1 | 3 | 0.2% |
| `search_code` | 350 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 104 | 13 | 0 | 12.5% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `delegate_large` | 50 | 3 | 0 | 6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_readonly_large` | 44 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_workflow_run` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 16 | 3 | 0 | 18.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,133 | 74.4% |
| `edit` | 3,777 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,281 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 696 | 43.4% |
| `japanese` | 547 | 34.1% |
| `project/conventions` | 241 | 15% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,685 sessions.

**Ran to an end without a report:** 397 of 1,517 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,441,485,197 tokens** over 1,698 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,689 of 1,698 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,010,705 | 4,544,302 | 17,628,752 | 73,718,100 | 3,441,485,197 |
| messages per session | 99 | 256 | 439 | 731 | 204,801 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 604 | 35.8% |
| `reviewer` | 595 | 35.3% |
| `atomaton` | 444 | 26.4% |
| `architect` | 33 | 2% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,823 | 850 | 563 | 2.2% |
| `read` | 24,452 | 192 | 17 | 0.8% |
| `grep` | 13,887 | 239 | 39 | 1.7% |
| `edit` | 7,458 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,394 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,393 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,383 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,139 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,035 | 69 | 1 | 6.7% |
| `list` | 966 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 863 | 2 | 2 | 0.2% |
| `get_branch` | 798 | 4 | 0 | 0.5% |
| `create_pr` | 789 | 141 | 1 | 17.9% |
| `get_pr_diff` | 673 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 542 | 1 | 0 | 0.2% |
| `request_close_issue` | 527 | 5 | 0 | 0.9% |
| `merge_pr` | 440 | 2 | 0 | 0.5% |
| `search_issues` | 435 | 1 | 3 | 0.2% |
| `search_code` | 350 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 104 | 13 | 0 | 12.5% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `delegate_large` | 50 | 3 | 0 | 6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_readonly_large` | 44 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_workflow_run` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 16 | 3 | 0 | 18.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,133 | 74.4% |
| `edit` | 3,777 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,281 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 696 | 43.4% |
| `japanese` | 547 | 34.1% |
| `project/conventions` | 241 | 15% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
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
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
