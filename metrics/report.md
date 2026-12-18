# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,275 | 1.3% | 58 | 4,391 | 9 | 8.0 |
| Last 30 days | 3,067 | 4.1% | 129 | 5,108 | 11 | 10.7 |
| Last year | 3,848 | 4.8% | 168 | 10,246 | 12 | 12.0 |
| All time | 3,848 | 4.8% | 168 | 10,246 | 12 | 12.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,664 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

559 sessions.

**Ran to an end without a report:** 109 of 554 sessions whose last run the core recorded as `completed` — 19.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**755,732,861 tokens** over 641 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 630 of 641 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 383,721 | 2,853,736 | 10,570,996 | 30,306,423 | 755,732,861 |
| messages per session | 60 | 222 | 330 | 523 | 50,024 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 193 | 34.5% |
| `reviewer` | 191 | 34.2% |
| `atomaton` | 129 | 23.1% |
| `architect` | 39 | 7% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,048 | 275 | 151 | 2.7% |
| `read` | 4,508 | 60 | 6 | 1.3% |
| `grep` | 2,425 | 74 | 2 | 3.1% |
| `edit` | 1,398 | 39 | 1 | 2.8% |
| `fetch` | 431 | 44 | 1 | 10.2% |
| `check_merge_readiness` | 345 | 1 | 0 | 0.3% |
| `commit_and_push` | 336 | 28 | 1 | 8.3% |
| `load_skill` | 332 | 1 | 2 | 0.3% |
| `get_issue_comments` | 318 | 0 | 1 | 0% |
| `get_pr` | 306 | 5 | 1 | 1.6% |
| `create_pr` | 289 | 61 | 1 | 21.1% |
| `write` | 278 | 3 | 0 | 1.1% |
| `get_check_runs` | 266 | 8 | 0 | 3% |
| `get_issue` | 258 | 0 | 0 | 0% |
| `request_close_issue` | 187 | 1 | 0 | 0.5% |
| `get_pr_diff` | 178 | 1 | 0 | 0.6% |
| `get_branch` | 155 | 1 | 0 | 0.6% |
| `merge_pr` | 151 | 1 | 0 | 0.7% |
| `glob` | 143 | 1 | 0 | 0.7% |
| `search_code` | 120 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 103 | 5 | 1 | 4.9% |
| `get_pr_reviews` | 102 | 1 | 0 | 1% |
| `update_pr` | 99 | 9 | 0 | 9.1% |
| `search_issues` | 97 | 1 | 0 | 1% |
| `list` | 86 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 68 | 3 | 0 | 4.4% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 42 | 9 | 0 | 21.4% |
| `delegate` | 37 | 1 | 0 | 2.7% |
| `list_workflow_runs` | 35 | 1 | 0 | 2.9% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `get_job_log` | 32 | 3 | 1 | 9.4% |
| `delegate_readonly_large` | 29 | 0 | 0 | 0% |
| `get_workflow_run` | 29 | 0 | 1 | 0% |
| `list_prs` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 9 | 0 | 56.3% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,188 | 71.5% |
| `edit` | 1,286 | 12.8% |
| `search` | 821 | 8.2% |
| `open` | 494 | 4.9% |
| `verify` | 259 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 174 | 52.4% |
| `japanese` | 136 | 41% |
| `invariant-shape` | 6 | 1.8% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,366 sessions.

**Ran to an end without a report:** 351 of 1,327 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,372,055,064 tokens** over 1,413 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,402 of 1,413 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,164 | 3,788,452 | 11,486,057 | 35,882,108 | 2,372,055,064 |
| messages per session | 95 | 236 | 343 | 598 | 156,781 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 496 | 36.3% |
| `engineer` | 458 | 33.5% |
| `atomaton` | 359 | 26.3% |
| `architect` | 45 | 3.3% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,042 | 698 | 457 | 2.3% |
| `read` | 18,506 | 165 | 17 | 0.9% |
| `grep` | 9,298 | 143 | 20 | 1.5% |
| `edit` | 5,345 | 135 | 1 | 2.5% |
| `fetch` | 1,355 | 97 | 1 | 7.2% |
| `load_skill` | 1,332 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,062 | 39 | 0 | 3.7% |
| `get_pr` | 1,051 | 6 | 3 | 0.6% |
| `get_issue_comments` | 1,044 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 979 | 10 | 0 | 1% |
| `commit_and_push` | 882 | 62 | 1 | 7% |
| `get_issue` | 882 | 1 | 2 | 0.1% |
| `write` | 695 | 10 | 0 | 1.4% |
| `create_pr` | 680 | 105 | 1 | 15.4% |
| `list` | 610 | 4 | 0 | 0.7% |
| `get_branch` | 603 | 5 | 0 | 0.8% |
| `glob` | 560 | 1 | 1 | 0.2% |
| `get_pr_diff` | 543 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 459 | 4 | 0 | 0.9% |
| `merge_pr` | 409 | 3 | 0 | 0.7% |
| `search_issues` | 327 | 1 | 0 | 0.3% |
| `search_code` | 322 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 209 | 8 | 1 | 3.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 126 | 3 | 0 | 2.4% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 111 | 13 | 0 | 11.7% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `delegate` | 76 | 2 | 0 | 2.6% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 46 | 0 | 0 | 0% |
| `sync_branch` | 46 | 19 | 0 | 41.3% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `list_workflow_runs` | 35 | 1 | 0 | 2.9% |
| `get_job_log` | 32 | 3 | 1 | 9.4% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `get_workflow_run` | 29 | 0 | 1 | 0% |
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
| `other` | 21,873 | 72.8% |
| `edit` | 3,229 | 10.7% |
| `search` | 2,629 | 8.8% |
| `open` | 1,256 | 4.2% |
| `verify` | 1,055 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 52.7% |
| `japanese` | 560 | 42% |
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

1,667 sessions.

**Ran to an end without a report:** 406 of 1,615 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,482,990,081 tokens** over 1,803 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,790 of 1,803 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 928,300 | 4,339,212 | 16,096,532 | 73,718,100 | 3,482,990,081 |
| messages per session | 101 | 256 | 439 | 731 | 208,282 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 620 | 37.2% |
| `engineer` | 555 | 33.3% |
| `atomaton` | 438 | 26.3% |
| `architect` | 46 | 2.8% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,316 | 866 | 578 | 2.3% |
| `read` | 24,651 | 197 | 17 | 0.8% |
| `grep` | 14,074 | 255 | 40 | 1.8% |
| `edit` | 7,505 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,415 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,401 | 52 | 0 | 3.7% |
| `get_pr` | 1,401 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,398 | 1 | 12 | 0.1% |
| `get_issue` | 1,244 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,186 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,078 | 71 | 1 | 6.6% |
| `list` | 972 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 850 | 160 | 1 | 18.8% |
| `get_branch` | 808 | 5 | 0 | 0.6% |
| `get_pr_diff` | 682 | 4 | 0 | 0.6% |
| `request_close_issue` | 562 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 474 | 3 | 0 | 0.6% |
| `search_issues` | 458 | 1 | 3 | 0.2% |
| `search_code` | 374 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 231 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 152 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 115 | 13 | 0 | 11.3% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `delegate` | 105 | 2 | 0 | 1.9% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 62 | 26 | 0 | 41.9% |
| `delegate_readonly_large` | 53 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_workflow_runs` | 35 | 1 | 0 | 2.9% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `get_job_log` | 32 | 3 | 1 | 9.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_workflow_run` | 29 | 0 | 1 | 0% |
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
| `other` | 28,484 | 74.3% |
| `edit` | 3,861 | 10.1% |
| `search` | 3,156 | 8.2% |
| `open` | 1,519 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.2% |
| `japanese` | 560 | 34.5% |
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

1,784 sessions.

**Ran to an end without a report:** 406 of 1,615 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,482,990,081 tokens** over 1,803 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,790 of 1,803 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 928,300 | 4,339,212 | 16,096,532 | 73,718,100 | 3,482,990,081 |
| messages per session | 93 | 250 | 425 | 731 | 208,770 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 638 | 35.8% |
| `reviewer` | 629 | 35.3% |
| `atomaton` | 462 | 25.9% |
| `architect` | 46 | 2.6% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,316 | 866 | 578 | 2.3% |
| `read` | 24,651 | 197 | 17 | 0.8% |
| `grep` | 14,074 | 255 | 40 | 1.8% |
| `edit` | 7,505 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,415 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,401 | 52 | 0 | 3.7% |
| `get_pr` | 1,401 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,398 | 1 | 12 | 0.1% |
| `get_issue` | 1,244 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,186 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,078 | 71 | 1 | 6.6% |
| `list` | 972 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 850 | 160 | 1 | 18.8% |
| `get_branch` | 808 | 5 | 0 | 0.6% |
| `get_pr_diff` | 682 | 4 | 0 | 0.6% |
| `request_close_issue` | 562 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 474 | 3 | 0 | 0.6% |
| `search_issues` | 458 | 1 | 3 | 0.2% |
| `search_code` | 374 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 231 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 152 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 115 | 13 | 0 | 11.3% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `delegate` | 105 | 2 | 0 | 1.9% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 62 | 26 | 0 | 41.9% |
| `delegate_readonly_large` | 53 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_workflow_runs` | 35 | 1 | 0 | 2.9% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `get_job_log` | 32 | 3 | 1 | 9.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_workflow_run` | 29 | 0 | 1 | 0% |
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
| `other` | 28,484 | 74.3% |
| `edit` | 3,861 | 10.1% |
| `search` | 3,156 | 8.2% |
| `open` | 1,519 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.2% |
| `japanese` | 560 | 34.5% |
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
