# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,255 | 1.4% | 60 | 4,391 | 9 | 8.0 |
| Last 30 days | 3,047 | 4.1% | 130 | 5,108 | 11 | 10.7 |
| Last year | 3,828 | 4.8% | 169 | 10,246 | 12 | 12.1 |
| All time | 3,828 | 4.8% | 169 | 10,246 | 12 | 12.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,644 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

550 sessions.

**Ran to an end without a report:** 107 of 545 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**748,387,842 tokens** over 635 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 624 of 635 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 397,465 | 2,853,736 | 10,570,996 | 30,306,423 | 748,387,842 |
| messages per session | 61 | 223 | 330 | 523 | 49,547 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 190 | 34.5% |
| `reviewer` | 189 | 34.4% |
| `atomaton` | 127 | 23.1% |
| `architect` | 37 | 6.7% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,964 | 272 | 150 | 2.7% |
| `read` | 4,477 | 60 | 6 | 1.3% |
| `grep` | 2,397 | 70 | 2 | 2.9% |
| `edit` | 1,397 | 39 | 1 | 2.8% |
| `fetch` | 431 | 44 | 1 | 10.2% |
| `check_merge_readiness` | 341 | 1 | 0 | 0.3% |
| `commit_and_push` | 333 | 28 | 1 | 8.4% |
| `load_skill` | 330 | 1 | 2 | 0.3% |
| `get_issue_comments` | 316 | 0 | 1 | 0% |
| `get_pr` | 304 | 5 | 1 | 1.6% |
| `create_pr` | 285 | 61 | 1 | 21.4% |
| `write` | 278 | 3 | 0 | 1.1% |
| `get_check_runs` | 265 | 8 | 0 | 3% |
| `get_issue` | 255 | 0 | 0 | 0% |
| `request_close_issue` | 184 | 1 | 0 | 0.5% |
| `get_pr_diff` | 177 | 1 | 0 | 0.6% |
| `get_branch` | 151 | 1 | 0 | 0.7% |
| `merge_pr` | 149 | 1 | 0 | 0.7% |
| `glob` | 142 | 1 | 0 | 0.7% |
| `search_code` | 118 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_pr_reviews` | 102 | 1 | 0 | 1% |
| `create_sub_issue` | 101 | 5 | 1 | 5% |
| `update_pr` | 99 | 9 | 0 | 9.1% |
| `search_issues` | 94 | 1 | 0 | 1.1% |
| `list` | 86 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 67 | 3 | 0 | 4.5% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 38 | 8 | 0 | 21.1% |
| `delegate` | 36 | 1 | 0 | 2.8% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `get_job_log` | 31 | 3 | 0 | 9.7% |
| `list_workflow_runs` | 31 | 0 | 0 | 0% |
| `get_workflow_run` | 29 | 0 | 0 | 0% |
| `delegate_readonly_large` | 28 | 0 | 0 | 0% |
| `list_prs` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 15 | 9 | 0 | 60% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,124 | 71.5% |
| `edit` | 1,273 | 12.8% |
| `search` | 816 | 8.2% |
| `open` | 492 | 4.9% |
| `verify` | 259 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 174 | 52.7% |
| `japanese` | 134 | 40.6% |
| `invariant-shape` | 6 | 1.8% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,357 sessions.

**Ran to an end without a report:** 349 of 1,318 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,364,710,045 tokens** over 1,407 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,396 of 1,407 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 829,007 | 3,788,452 | 11,486,057 | 35,882,108 | 2,364,710,045 |
| messages per session | 95 | 236 | 343 | 598 | 156,304 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 494 | 36.4% |
| `engineer` | 455 | 33.5% |
| `atomaton` | 357 | 26.3% |
| `architect` | 43 | 3.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,958 | 695 | 456 | 2.3% |
| `read` | 18,475 | 165 | 17 | 0.9% |
| `grep` | 9,270 | 139 | 20 | 1.5% |
| `edit` | 5,344 | 135 | 1 | 2.5% |
| `fetch` | 1,355 | 97 | 1 | 7.2% |
| `load_skill` | 1,330 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,061 | 39 | 0 | 3.7% |
| `get_pr` | 1,049 | 6 | 3 | 0.6% |
| `get_issue_comments` | 1,042 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 975 | 10 | 0 | 1% |
| `commit_and_push` | 879 | 62 | 1 | 7.1% |
| `get_issue` | 879 | 1 | 2 | 0.1% |
| `write` | 695 | 10 | 0 | 1.4% |
| `create_pr` | 676 | 105 | 1 | 15.5% |
| `list` | 610 | 4 | 0 | 0.7% |
| `get_branch` | 599 | 5 | 0 | 0.8% |
| `glob` | 559 | 1 | 1 | 0.2% |
| `get_pr_diff` | 542 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 456 | 4 | 0 | 0.9% |
| `merge_pr` | 407 | 3 | 0 | 0.7% |
| `search_issues` | 324 | 1 | 0 | 0.3% |
| `search_code` | 320 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 207 | 8 | 1 | 3.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 125 | 3 | 0 | 2.4% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 107 | 12 | 0 | 11.2% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `delegate` | 75 | 2 | 0 | 2.7% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 45 | 0 | 0 | 0% |
| `sync_branch` | 45 | 19 | 0 | 42.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `get_job_log` | 31 | 3 | 0 | 9.7% |
| `list_workflow_runs` | 31 | 0 | 0 | 0% |
| `get_workflow_run` | 29 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,809 | 72.8% |
| `edit` | 3,216 | 10.7% |
| `search` | 2,624 | 8.8% |
| `open` | 1,254 | 4.2% |
| `verify` | 1,055 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 52.8% |
| `japanese` | 558 | 42% |
| `invariant-shape` | 16 | 1.2% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,658 sessions.

**Ran to an end without a report:** 404 of 1,606 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,475,645,062 tokens** over 1,797 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,784 of 1,797 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 935,640 | 4,339,212 | 16,895,165 | 73,718,100 | 3,475,645,062 |
| messages per session | 102 | 256 | 439 | 731 | 207,805 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 618 | 37.3% |
| `engineer` | 552 | 33.3% |
| `atomaton` | 436 | 26.3% |
| `architect` | 44 | 2.7% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,232 | 863 | 577 | 2.3% |
| `read` | 24,620 | 197 | 17 | 0.8% |
| `grep` | 14,046 | 251 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,413 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,400 | 52 | 0 | 3.7% |
| `get_pr` | 1,399 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,396 | 1 | 12 | 0.1% |
| `get_issue` | 1,241 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,182 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,075 | 71 | 1 | 6.6% |
| `list` | 972 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 878 | 2 | 2 | 0.2% |
| `create_pr` | 846 | 160 | 1 | 18.9% |
| `get_branch` | 804 | 5 | 0 | 0.6% |
| `get_pr_diff` | 681 | 4 | 0 | 0.6% |
| `request_close_issue` | 559 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 472 | 3 | 0 | 0.6% |
| `search_issues` | 455 | 1 | 3 | 0.2% |
| `search_code` | 372 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 229 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 151 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `merge_base_into_branch` | 111 | 12 | 0 | 10.8% |
| `delegate` | 104 | 2 | 0 | 1.9% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_readonly_large` | 52 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_job_log` | 31 | 3 | 0 | 9.7% |
| `list_workflow_runs` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_workflow_run` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 28,420 | 74.3% |
| `edit` | 3,848 | 10.1% |
| `search` | 3,151 | 8.2% |
| `open` | 1,517 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.3% |
| `japanese` | 558 | 34.4% |
| `project/conventions` | 241 | 14.8% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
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

1,775 sessions.

**Ran to an end without a report:** 404 of 1,606 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,475,645,062 tokens** over 1,797 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,784 of 1,797 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 935,640 | 4,339,212 | 16,895,165 | 73,718,100 | 3,475,645,062 |
| messages per session | 94 | 251 | 425 | 731 | 208,293 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 635 | 35.8% |
| `reviewer` | 627 | 35.3% |
| `atomaton` | 460 | 25.9% |
| `architect` | 44 | 2.5% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,232 | 863 | 577 | 2.3% |
| `read` | 24,620 | 197 | 17 | 0.8% |
| `grep` | 14,046 | 251 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,413 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,400 | 52 | 0 | 3.7% |
| `get_pr` | 1,399 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,396 | 1 | 12 | 0.1% |
| `get_issue` | 1,241 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,182 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,075 | 71 | 1 | 6.6% |
| `list` | 972 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 878 | 2 | 2 | 0.2% |
| `create_pr` | 846 | 160 | 1 | 18.9% |
| `get_branch` | 804 | 5 | 0 | 0.6% |
| `get_pr_diff` | 681 | 4 | 0 | 0.6% |
| `request_close_issue` | 559 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 472 | 3 | 0 | 0.6% |
| `search_issues` | 455 | 1 | 3 | 0.2% |
| `search_code` | 372 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 229 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 151 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `merge_base_into_branch` | 111 | 12 | 0 | 10.8% |
| `delegate` | 104 | 2 | 0 | 1.9% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_readonly_large` | 52 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_job_log` | 31 | 3 | 0 | 9.7% |
| `list_workflow_runs` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_workflow_run` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 28,420 | 74.3% |
| `edit` | 3,848 | 10.1% |
| `search` | 3,151 | 8.2% |
| `open` | 1,517 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.3% |
| `japanese` | 558 | 34.4% |
| `project/conventions` | 241 | 14.8% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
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
| 2026-12-18 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-18 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-18 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
