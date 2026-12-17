# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,202 | 1.6% | 98 | 4,391 | 11 | 9.8 |
| Last 30 days | 2,685 | 4.7% | 162 | 5,108 | 13 | 11.4 |
| Last year | 3,466 | 5.3% | 195 | 10,246 | 13 | 13.0 |
| All time | 3,466 | 5.3% | 195 | 10,246 | 13 | 13.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,282 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

510 sessions.

**Ran to an end without a report:** 134 of 504 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**906,933,437 tokens** over 556 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 554 of 556 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,164 | 3,567,922 | 11,979,849 | 30,306,423 | 906,933,437 |
| messages per session | 99 | 239 | 331 | 523 | 58,760 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 186 | 36.5% |
| `reviewer` | 178 | 34.9% |
| `atomaton` | 125 | 24.5% |
| `architect` | 14 | 2.7% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,192 | 294 | 168 | 2.4% |
| `read` | 6,187 | 62 | 6 | 1% |
| `grep` | 3,122 | 49 | 2 | 1.6% |
| `edit` | 1,777 | 39 | 1 | 2.2% |
| `fetch` | 518 | 55 | 1 | 10.6% |
| `load_skill` | 426 | 1 | 2 | 0.2% |
| `get_check_runs` | 408 | 16 | 0 | 3.9% |
| `get_pr` | 406 | 5 | 1 | 1.2% |
| `get_issue_comments` | 392 | 0 | 1 | 0% |
| `check_merge_readiness` | 388 | 6 | 0 | 1.5% |
| `commit_and_push` | 366 | 34 | 1 | 9.3% |
| `write` | 301 | 4 | 0 | 1.3% |
| `get_issue` | 298 | 1 | 0 | 0.3% |
| `create_pr` | 252 | 36 | 1 | 14.3% |
| `get_pr_diff` | 229 | 1 | 0 | 0.4% |
| `get_branch` | 206 | 4 | 0 | 1.9% |
| `request_close_issue` | 174 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 162 | 1 | 0 | 0.6% |
| `glob` | 155 | 0 | 1 | 0% |
| `merge_pr` | 141 | 2 | 0 | 1.4% |
| `update_pr` | 134 | 11 | 0 | 8.2% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list` | 103 | 1 | 0 | 1% |
| `search_issues` | 88 | 1 | 0 | 1.1% |
| `create_sub_issue` | 87 | 2 | 1 | 2.3% |
| `search_code` | 87 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `launch_sub_agent` | 56 | 2 | 0 | 3.6% |
| `merge_base_into_branch` | 41 | 9 | 0 | 22% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 33 | 1 | 0 | 3% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `get_workflow_run` | 5 | 0 | 0 | 0% |
| `get_job_log` | 3 | 2 | 0 | 66.7% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,945 | 73.4% |
| `edit` | 1,460 | 12% |
| `search` | 919 | 7.5% |
| `open` | 517 | 4.2% |
| `verify` | 351 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 235 | 55.2% |
| `japanese` | 168 | 39.4% |
| `invariant-shape` | 9 | 2.1% |
| `web-search` | 5 | 1.2% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,190 sessions.

**Ran to an end without a report:** 336 of 1,151 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,285,273,106 tokens** over 1,188 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,186 of 1,188 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,084,438 | 4,154,222 | 11,979,849 | 35,882,108 | 2,285,273,106 |
| messages per session | 107 | 245 | 355 | 598 | 148,960 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 438 | 36.8% |
| `engineer` | 403 | 33.9% |
| `atomaton` | 323 | 27.1% |
| `architect` | 18 | 1.5% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,076 | 658 | 436 | 2.3% |
| `read` | 18,036 | 155 | 17 | 0.9% |
| `grep` | 8,909 | 112 | 19 | 1.3% |
| `edit` | 5,225 | 128 | 1 | 2.4% |
| `fetch` | 1,343 | 98 | 1 | 7.3% |
| `load_skill` | 1,283 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,045 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,027 | 1 | 2 | 0.1% |
| `get_pr` | 1,020 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 883 | 10 | 0 | 1.1% |
| `get_issue` | 853 | 2 | 2 | 0.2% |
| `commit_and_push` | 804 | 59 | 1 | 7.3% |
| `write` | 671 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 583 | 4 | 0 | 0.7% |
| `create_pr` | 576 | 72 | 1 | 12.5% |
| `glob` | 526 | 0 | 1 | 0% |
| `get_pr_diff` | 520 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 401 | 4 | 0 | 1% |
| `merge_pr` | 353 | 2 | 0 | 0.6% |
| `search_issues` | 277 | 1 | 0 | 0.4% |
| `search_code` | 273 | 1 | 2 | 0.4% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `create_sub_issue` | 175 | 5 | 1 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 121 | 0 | 4 | 0% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `launch_sub_agent` | 106 | 2 | 0 | 1.9% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 65 | 2 | 0 | 3.1% |
| `delegate_readonly` | 61 | 0 | 0 | 0% |
| `create_root_issue` | 49 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 35 | 3 | 0 | 8.6% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 29 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `get_workflow_run` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `get_job_log` | 3 | 2 | 0 | 66.7% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,209 | 72.9% |
| `edit` | 3,065 | 10.5% |
| `search` | 2,571 | 8.8% |
| `open` | 1,206 | 4.1% |
| `verify` | 1,025 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 686 | 53.5% |
| `japanese` | 531 | 41.4% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.2% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,491 sessions.

**Ran to an end without a report:** 391 of 1,439 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,396,208,123 tokens** over 1,578 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,574 of 1,578 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,137,968 | 4,769,134 | 17,629,142 | 73,718,100 | 3,396,208,123 |
| messages per session | 111 | 264 | 450 | 731 | 200,461 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 562 | 37.7% |
| `engineer` | 500 | 33.5% |
| `atomaton` | 402 | 27% |
| `architect` | 19 | 1.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,350 | 826 | 557 | 2.2% |
| `read` | 24,181 | 187 | 17 | 0.8% |
| `grep` | 13,685 | 224 | 39 | 1.6% |
| `edit` | 7,385 | 163 | 1 | 2.2% |
| `fetch` | 2,385 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,384 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,381 | 1 | 12 | 0.1% |
| `get_pr` | 1,370 | 15 | 3 | 1.1% |
| `load_skill` | 1,366 | 10 | 2 | 0.7% |
| `get_issue` | 1,215 | 16 | 7 | 1.3% |
| `check_merge_readiness` | 1,090 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,000 | 68 | 1 | 6.8% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 746 | 127 | 1 | 17% |
| `get_pr_diff` | 659 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 504 | 5 | 0 | 1% |
| `merge_pr` | 418 | 2 | 0 | 0.5% |
| `search_issues` | 408 | 1 | 3 | 0.2% |
| `search_code` | 325 | 1 | 2 | 0.3% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 197 | 5 | 1 | 2.5% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 132 | 4 | 0 | 3% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 82 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `get_workflow_run` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `get_job_log` | 3 | 2 | 0 | 66.7% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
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
| `other` | 27,820 | 74.5% |
| `edit` | 3,697 | 9.9% |
| `search` | 3,098 | 8.3% |
| `open` | 1,469 | 3.9% |
| `verify` | 1,266 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 686 | 43.5% |
| `japanese` | 531 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,606 sessions.

**Ran to an end without a report:** 391 of 1,439 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,396,208,123 tokens** over 1,578 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,574 of 1,578 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,137,968 | 4,769,134 | 17,629,142 | 73,718,100 | 3,396,208,123 |
| messages per session | 103 | 257 | 439 | 731 | 200,943 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 581 | 36.2% |
| `reviewer` | 571 | 35.6% |
| `atomaton` | 426 | 26.5% |
| `architect` | 19 | 1.2% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,350 | 826 | 557 | 2.2% |
| `read` | 24,181 | 187 | 17 | 0.8% |
| `grep` | 13,685 | 224 | 39 | 1.6% |
| `edit` | 7,385 | 163 | 1 | 2.2% |
| `fetch` | 2,385 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,384 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,381 | 1 | 12 | 0.1% |
| `get_pr` | 1,370 | 15 | 3 | 1.1% |
| `load_skill` | 1,366 | 10 | 2 | 0.7% |
| `get_issue` | 1,215 | 16 | 7 | 1.3% |
| `check_merge_readiness` | 1,090 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,000 | 68 | 1 | 6.8% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 746 | 127 | 1 | 17% |
| `get_pr_diff` | 659 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 504 | 5 | 0 | 1% |
| `merge_pr` | 418 | 2 | 0 | 0.5% |
| `search_issues` | 408 | 1 | 3 | 0.2% |
| `search_code` | 325 | 1 | 2 | 0.3% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 227 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 197 | 5 | 1 | 2.5% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 132 | 4 | 0 | 3% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 82 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `get_workflow_run` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `get_job_log` | 3 | 2 | 0 | 66.7% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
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
| `other` | 27,820 | 74.5% |
| `edit` | 3,697 | 9.9% |
| `search` | 3,098 | 8.3% |
| `open` | 1,469 | 3.9% |
| `verify` | 1,266 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 686 | 43.5% |
| `japanese` | 531 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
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
