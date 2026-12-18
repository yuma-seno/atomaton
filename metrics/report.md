# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,252 | 1.4% | 61 | 4,391 | 9 | 8.0 |
| Last 30 days | 3,034 | 4.2% | 132 | 5,108 | 11 | 10.7 |
| Last year | 3,815 | 4.8% | 169 | 10,246 | 12 | 12.1 |
| All time | 3,815 | 4.8% | 169 | 10,246 | 12 | 12.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,631 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

551 sessions.

**Ran to an end without a report:** 109 of 546 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**756,465,713 tokens** over 628 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 618 of 628 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 401,941 | 2,958,694 | 10,570,996 | 30,306,423 | 756,465,713 |
| messages per session | 63 | 223 | 330 | 523 | 50,302 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 191 | 34.7% |
| `reviewer` | 190 | 34.5% |
| `atomaton` | 127 | 23% |
| `architect` | 36 | 6.5% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,175 | 274 | 150 | 2.7% |
| `read` | 4,578 | 62 | 6 | 1.4% |
| `grep` | 2,446 | 70 | 2 | 2.9% |
| `edit` | 1,404 | 39 | 1 | 2.8% |
| `fetch` | 431 | 44 | 1 | 10.2% |
| `check_merge_readiness` | 356 | 2 | 0 | 0.6% |
| `commit_and_push` | 339 | 28 | 1 | 8.3% |
| `load_skill` | 335 | 1 | 2 | 0.3% |
| `get_issue_comments` | 316 | 0 | 1 | 0% |
| `get_pr` | 309 | 5 | 1 | 1.6% |
| `create_pr` | 287 | 61 | 1 | 21.3% |
| `write` | 280 | 3 | 0 | 1.1% |
| `get_check_runs` | 277 | 9 | 0 | 3.2% |
| `get_issue` | 256 | 0 | 0 | 0% |
| `request_close_issue` | 186 | 1 | 0 | 0.5% |
| `get_pr_diff` | 178 | 1 | 0 | 0.6% |
| `get_branch` | 153 | 1 | 0 | 0.7% |
| `merge_pr` | 149 | 1 | 0 | 0.7% |
| `glob` | 143 | 1 | 0 | 0.7% |
| `search_code` | 117 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_pr_reviews` | 104 | 1 | 0 | 1% |
| `update_pr` | 104 | 9 | 0 | 8.7% |
| `create_sub_issue` | 101 | 5 | 1 | 5% |
| `search_issues` | 90 | 1 | 0 | 1.1% |
| `list` | 88 | 1 | 0 | 1.1% |
| `launch_sub_agent` | 67 | 3 | 0 | 4.5% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `delegate` | 36 | 1 | 0 | 2.8% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `delegate_readonly_large` | 28 | 0 | 0 | 0% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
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
| `other` | 7,304 | 71.8% |
| `edit` | 1,298 | 12.8% |
| `search` | 822 | 8.1% |
| `open` | 492 | 4.8% |
| `verify` | 259 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 177 | 52.8% |
| `japanese` | 136 | 40.6% |
| `invariant-shape` | 6 | 1.8% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,352 sessions.

**Ran to an end without a report:** 349 of 1,313 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,359,724,017 tokens** over 1,395 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,385 of 1,395 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 832,367 | 3,801,367 | 11,546,188 | 35,882,108 | 2,359,724,017 |
| messages per session | 96 | 236 | 343 | 598 | 156,038 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 493 | 36.5% |
| `engineer` | 453 | 33.5% |
| `atomaton` | 356 | 26.3% |
| `architect` | 42 | 3.1% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,914 | 693 | 453 | 2.3% |
| `read` | 18,462 | 165 | 17 | 0.9% |
| `grep` | 9,264 | 139 | 20 | 1.5% |
| `edit` | 5,344 | 135 | 1 | 2.5% |
| `fetch` | 1,355 | 97 | 1 | 7.2% |
| `load_skill` | 1,329 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,059 | 39 | 0 | 3.7% |
| `get_pr` | 1,047 | 6 | 3 | 0.6% |
| `get_issue_comments` | 1,040 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 973 | 10 | 0 | 1% |
| `get_issue` | 878 | 1 | 2 | 0.1% |
| `commit_and_push` | 876 | 62 | 1 | 7.1% |
| `write` | 695 | 10 | 0 | 1.4% |
| `create_pr` | 675 | 105 | 1 | 15.6% |
| `list` | 609 | 4 | 0 | 0.7% |
| `get_branch` | 598 | 5 | 0 | 0.8% |
| `glob` | 557 | 1 | 1 | 0.2% |
| `get_pr_diff` | 541 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 456 | 4 | 0 | 0.9% |
| `merge_pr` | 406 | 3 | 0 | 0.7% |
| `search_issues` | 320 | 1 | 0 | 0.3% |
| `search_code` | 319 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 207 | 8 | 1 | 3.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 125 | 3 | 0 | 2.4% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 104 | 12 | 0 | 11.5% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `delegate` | 75 | 2 | 0 | 2.7% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 45 | 0 | 0 | 0% |
| `sync_branch` | 45 | 19 | 0 | 42.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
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
| `other` | 21,773 | 72.8% |
| `edit` | 3,210 | 10.7% |
| `search` | 2,623 | 8.8% |
| `open` | 1,253 | 4.2% |
| `verify` | 1,055 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 52.8% |
| `japanese` | 557 | 41.9% |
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

1,653 sessions.

**Ran to an end without a report:** 404 of 1,601 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,470,659,034 tokens** over 1,785 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,773 of 1,785 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 943,895 | 4,360,042 | 16,895,165 | 73,718,100 | 3,470,659,034 |
| messages per session | 102 | 256 | 439 | 731 | 207,539 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 617 | 37.3% |
| `engineer` | 550 | 33.3% |
| `atomaton` | 435 | 26.3% |
| `architect` | 43 | 2.6% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,188 | 861 | 574 | 2.3% |
| `read` | 24,607 | 197 | 17 | 0.8% |
| `grep` | 14,040 | 251 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,412 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,398 | 52 | 0 | 3.7% |
| `get_pr` | 1,397 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,394 | 1 | 12 | 0.1% |
| `get_issue` | 1,240 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,180 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,072 | 71 | 1 | 6.6% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 876 | 2 | 2 | 0.2% |
| `create_pr` | 845 | 160 | 1 | 18.9% |
| `get_branch` | 803 | 5 | 0 | 0.6% |
| `get_pr_diff` | 680 | 4 | 0 | 0.6% |
| `request_close_issue` | 559 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 471 | 3 | 0 | 0.6% |
| `search_issues` | 451 | 1 | 3 | 0.2% |
| `search_code` | 371 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 229 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 151 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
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
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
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
| `other` | 28,384 | 74.3% |
| `edit` | 3,842 | 10.1% |
| `search` | 3,150 | 8.2% |
| `open` | 1,516 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.3% |
| `japanese` | 557 | 34.3% |
| `project/conventions` | 241 | 14.9% |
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

1,770 sessions.

**Ran to an end without a report:** 404 of 1,601 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,470,659,034 tokens** over 1,785 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,773 of 1,785 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 943,895 | 4,360,042 | 16,895,165 | 73,718,100 | 3,470,659,034 |
| messages per session | 95 | 251 | 425 | 731 | 208,027 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 633 | 35.8% |
| `reviewer` | 626 | 35.4% |
| `atomaton` | 459 | 25.9% |
| `architect` | 43 | 2.4% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,188 | 861 | 574 | 2.3% |
| `read` | 24,607 | 197 | 17 | 0.8% |
| `grep` | 14,040 | 251 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,412 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,398 | 52 | 0 | 3.7% |
| `get_pr` | 1,397 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,394 | 1 | 12 | 0.1% |
| `get_issue` | 1,240 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,180 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,072 | 71 | 1 | 6.6% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 876 | 2 | 2 | 0.2% |
| `create_pr` | 845 | 160 | 1 | 18.9% |
| `get_branch` | 803 | 5 | 0 | 0.6% |
| `get_pr_diff` | 680 | 4 | 0 | 0.6% |
| `request_close_issue` | 559 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 471 | 3 | 0 | 0.6% |
| `search_issues` | 451 | 1 | 3 | 0.2% |
| `search_code` | 371 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 229 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 151 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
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
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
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
| `other` | 28,384 | 74.3% |
| `edit` | 3,842 | 10.1% |
| `search` | 3,150 | 8.2% |
| `open` | 1,516 | 4% |
| `verify` | 1,296 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 702 | 43.3% |
| `japanese` | 557 | 34.3% |
| `project/conventions` | 241 | 14.9% |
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
