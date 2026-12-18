# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,197 | 1.4% | 71 | 4,391 | 9 | 8.6 |
| Last 30 days | 2,943 | 4.3% | 140 | 5,108 | 12 | 11.0 |
| Last year | 3,724 | 4.9% | 176 | 10,246 | 12 | 12.3 |
| All time | 3,724 | 4.9% | 176 | 10,246 | 12 | 12.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,540 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

527 sessions.

**Ran to an end without a report:** 114 of 522 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**774,141,162 tokens** over 599 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 590 of 599 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 443,005 | 3,131,825 | 11,979,849 | 30,306,423 | 774,141,162 |
| messages per session | 68 | 227 | 330 | 523 | 50,390 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 185 | 35.1% |
| `reviewer` | 177 | 33.6% |
| `atomaton` | 126 | 23.9% |
| `architect` | 32 | 6.1% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,372 | 274 | 148 | 2.6% |
| `read` | 4,713 | 60 | 6 | 1.3% |
| `grep` | 2,459 | 67 | 1 | 2.7% |
| `edit` | 1,459 | 39 | 1 | 2.7% |
| `fetch` | 430 | 44 | 1 | 10.2% |
| `load_skill` | 344 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 342 | 2 | 0 | 0.6% |
| `commit_and_push` | 331 | 28 | 1 | 8.5% |
| `get_issue_comments` | 318 | 0 | 1 | 0% |
| `get_pr` | 310 | 5 | 1 | 1.6% |
| `get_check_runs` | 286 | 10 | 0 | 3.5% |
| `write` | 283 | 3 | 0 | 1.1% |
| `create_pr` | 267 | 54 | 1 | 20.2% |
| `get_issue` | 259 | 0 | 0 | 0% |
| `get_pr_diff` | 178 | 1 | 0 | 0.6% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_branch` | 151 | 0 | 0 | 0% |
| `glob` | 144 | 1 | 0 | 0.7% |
| `merge_pr` | 134 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_pr_reviews` | 109 | 1 | 0 | 0.9% |
| `search_code` | 109 | 0 | 0 | 0% |
| `create_sub_issue` | 104 | 4 | 1 | 3.8% |
| `update_pr` | 104 | 9 | 0 | 8.7% |
| `list` | 91 | 1 | 0 | 1.1% |
| `search_issues` | 86 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 65 | 3 | 0 | 4.6% |
| `list_pr_review_comments` | 53 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `delegate_readonly_large` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `get_workflow_run` | 21 | 1 | 0 | 4.8% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 2 | 0 | 11.1% |
| `get_job_log` | 18 | 3 | 0 | 16.7% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 15 | 9 | 0 | 60% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,484 | 72.2% |
| `edit` | 1,313 | 12.7% |
| `search` | 832 | 8% |
| `open` | 489 | 4.7% |
| `verify` | 254 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 184 | 53.5% |
| `japanese` | 138 | 40.1% |
| `invariant-shape` | 7 | 2% |
| `reference-repos` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `web-search` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,313 sessions.

**Ran to an end without a report:** 349 of 1,274 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,344,901,342 tokens** over 1,350 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,341 of 1,350 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 894,080 | 3,861,930 | 11,546,188 | 35,882,108 | 2,344,901,342 |
| messages per session | 99 | 239 | 343 | 598 | 154,337 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 476 | 36.3% |
| `engineer` | 441 | 33.6% |
| `atomaton` | 350 | 26.7% |
| `architect` | 38 | 2.9% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,718 | 686 | 448 | 2.3% |
| `read` | 18,398 | 163 | 17 | 0.9% |
| `grep` | 9,196 | 136 | 19 | 1.5% |
| `edit` | 5,305 | 134 | 1 | 2.5% |
| `fetch` | 1,354 | 97 | 1 | 7.2% |
| `load_skill` | 1,322 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,055 | 40 | 0 | 3.8% |
| `get_issue_comments` | 1,035 | 1 | 2 | 0.1% |
| `get_pr` | 1,034 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 949 | 10 | 0 | 1.1% |
| `get_issue` | 870 | 1 | 2 | 0.1% |
| `commit_and_push` | 859 | 62 | 1 | 7.2% |
| `write` | 694 | 10 | 0 | 1.4% |
| `create_pr` | 648 | 98 | 1 | 15.1% |
| `list` | 609 | 4 | 0 | 0.7% |
| `get_branch` | 595 | 4 | 0 | 0.7% |
| `glob` | 553 | 1 | 1 | 0.2% |
| `get_pr_diff` | 536 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 438 | 4 | 0 | 0.9% |
| `merge_pr` | 386 | 2 | 0 | 0.5% |
| `search_issues` | 313 | 1 | 0 | 0.3% |
| `search_code` | 309 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 232 | 20 | 0 | 8.6% |
| `create_sub_issue` | 202 | 7 | 1 | 3.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `launch_sub_agent` | 120 | 3 | 0 | 2.5% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 104 | 12 | 0 | 11.5% |
| `delegate_readonly` | 76 | 0 | 0 | 0% |
| `delegate` | 68 | 2 | 0 | 2.9% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `sync_branch` | 45 | 19 | 0 | 42.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `delegate_readonly_large` | 42 | 0 | 0 | 0% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `get_workflow_run` | 21 | 1 | 0 | 4.8% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_job_log` | 18 | 3 | 0 | 16.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,640 | 72.8% |
| `edit` | 3,175 | 10.7% |
| `search` | 2,616 | 8.8% |
| `open` | 1,240 | 4.2% |
| `verify` | 1,047 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 700 | 53% |
| `japanese` | 553 | 41.8% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `web-search` | 15 | 1.1% |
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

1,614 sessions.

**Ran to an end without a report:** 404 of 1,562 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,455,836,359 tokens** over 1,740 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,729 of 1,740 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 962,946 | 4,433,208 | 16,895,165 | 73,718,100 | 3,455,836,359 |
| messages per session | 104 | 257 | 439 | 731 | 205,838 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 600 | 37.2% |
| `engineer` | 538 | 33.3% |
| `atomaton` | 429 | 26.6% |
| `architect` | 39 | 2.4% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,992 | 854 | 569 | 2.2% |
| `read` | 24,543 | 195 | 17 | 0.8% |
| `grep` | 13,972 | 248 | 39 | 1.8% |
| `edit` | 7,465 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,405 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,394 | 53 | 0 | 3.8% |
| `get_issue_comments` | 1,389 | 1 | 12 | 0.1% |
| `get_pr` | 1,384 | 15 | 3 | 1.1% |
| `get_issue` | 1,232 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,156 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,055 | 71 | 1 | 6.7% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 893 | 12 | 0 | 1.3% |
| `glob` | 872 | 2 | 2 | 0.2% |
| `create_pr` | 818 | 153 | 1 | 18.7% |
| `get_branch` | 800 | 4 | 0 | 0.5% |
| `get_pr_diff` | 675 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `request_close_issue` | 541 | 5 | 0 | 0.9% |
| `merge_pr` | 451 | 2 | 0 | 0.4% |
| `search_issues` | 444 | 1 | 3 | 0.2% |
| `search_code` | 361 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 232 | 20 | 0 | 8.6% |
| `create_sub_issue` | 224 | 7 | 1 | 3.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 146 | 5 | 0 | 3.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 105 | 0 | 0 | 0% |
| `delegate` | 97 | 2 | 0 | 2.1% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `delegate_readonly_large` | 49 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 21 | 1 | 0 | 4.8% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_job_log` | 18 | 3 | 0 | 16.7% |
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
| `other` | 28,251 | 74.4% |
| `edit` | 3,807 | 10% |
| `search` | 3,143 | 8.3% |
| `open` | 1,503 | 4% |
| `verify` | 1,288 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 700 | 43.3% |
| `japanese` | 553 | 34.2% |
| `project/conventions` | 241 | 14.9% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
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

1,730 sessions.

**Ran to an end without a report:** 404 of 1,562 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,455,836,359 tokens** over 1,740 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,729 of 1,740 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 962,946 | 4,433,208 | 16,895,165 | 73,718,100 | 3,455,836,359 |
| messages per session | 97 | 253 | 425 | 731 | 206,323 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 620 | 35.8% |
| `reviewer` | 609 | 35.2% |
| `atomaton` | 453 | 26.2% |
| `architect` | 39 | 2.3% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,992 | 854 | 569 | 2.2% |
| `read` | 24,543 | 195 | 17 | 0.8% |
| `grep` | 13,972 | 248 | 39 | 1.8% |
| `edit` | 7,465 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,405 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,394 | 53 | 0 | 3.8% |
| `get_issue_comments` | 1,389 | 1 | 12 | 0.1% |
| `get_pr` | 1,384 | 15 | 3 | 1.1% |
| `get_issue` | 1,232 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,156 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,055 | 71 | 1 | 6.7% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 893 | 12 | 0 | 1.3% |
| `glob` | 872 | 2 | 2 | 0.2% |
| `create_pr` | 818 | 153 | 1 | 18.7% |
| `get_branch` | 800 | 4 | 0 | 0.5% |
| `get_pr_diff` | 675 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `request_close_issue` | 541 | 5 | 0 | 0.9% |
| `merge_pr` | 451 | 2 | 0 | 0.4% |
| `search_issues` | 444 | 1 | 3 | 0.2% |
| `search_code` | 361 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 232 | 20 | 0 | 8.6% |
| `create_sub_issue` | 224 | 7 | 1 | 3.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 146 | 5 | 0 | 3.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 105 | 0 | 0 | 0% |
| `delegate` | 97 | 2 | 0 | 2.1% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `delegate_readonly_large` | 49 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 21 | 1 | 0 | 4.8% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `get_job_log` | 18 | 3 | 0 | 16.7% |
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
| `other` | 28,251 | 74.4% |
| `edit` | 3,807 | 10% |
| `search` | 3,143 | 8.3% |
| `open` | 1,503 | 4% |
| `verify` | 1,288 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 700 | 43.3% |
| `japanese` | 553 | 34.2% |
| `project/conventions` | 241 | 14.9% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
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
