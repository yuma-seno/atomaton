# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,415 | 1.4% | 37 | 4,391 | 7 | 7.1 |
| Last 30 days | 3,503 | 3.7% | 101 | 5,108 | 10 | 10.0 |
| Last year | 4,286 | 4.4% | 145 | 10,246 | 11 | 11.3 |
| All time | 4,286 | 4.4% | 145 | 10,246 | 11 | 11.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,097 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

635 sessions.

**Ran to an end without a report:** 130 of 630 sessions whose last run the core recorded as `completed` — 20.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**567,597,099 tokens** over 749 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 731 of 749 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 295,121 | 2,034,694 | 6,680,539 | 11,424,370 | 567,597,099 |
| messages per session | 44 | 176 | 297 | 523 | 44,306 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 219 | 34.5% |
| `reviewer` | 215 | 33.9% |
| `atomaton` | 134 | 21.1% |
| `architect` | 61 | 9.6% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,120 | 272 | 130 | 3.3% |
| `read` | 3,448 | 79 | 6 | 2.3% |
| `grep` | 1,955 | 116 | 4 | 5.9% |
| `edit` | 1,065 | 26 | 1 | 2.4% |
| `commit_and_push` | 371 | 28 | 2 | 7.5% |
| `create_pr` | 371 | 102 | 2 | 27.5% |
| `check_merge_readiness` | 364 | 2 | 0 | 0.5% |
| `load_skill` | 288 | 1 | 2 | 0.3% |
| `fetch` | 272 | 22 | 1 | 8.1% |
| `write` | 261 | 2 | 0 | 0.8% |
| `get_pr` | 241 | 5 | 3 | 2.1% |
| `request_close_issue` | 217 | 0 | 0 | 0% |
| `get_issue` | 216 | 0 | 1 | 0% |
| `get_issue_comments` | 212 | 2 | 1 | 0.9% |
| `get_check_runs` | 200 | 6 | 0 | 3% |
| `merge_pr` | 181 | 1 | 0 | 0.6% |
| `get_pr_diff` | 151 | 1 | 0 | 0.7% |
| `search_code` | 136 | 0 | 0 | 0% |
| `create_sub_issue` | 133 | 3 | 2 | 2.3% |
| `get_branch` | 126 | 1 | 0 | 0.8% |
| `glob` | 119 | 1 | 0 | 0.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 111 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 88 | 5 | 0 | 5.7% |
| `update_pr` | 84 | 8 | 0 | 9.5% |
| `list` | 67 | 1 | 0 | 1.5% |
| `get_job_log` | 66 | 4 | 1 | 6.1% |
| `delegate` | 65 | 1 | 0 | 1.5% |
| `get_workflow_run` | 63 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `get_pr_reviews` | 60 | 1 | 0 | 1.7% |
| `delegate_readonly_large` | 52 | 0 | 0 | 0% |
| `merge_base_into_branch` | 48 | 10 | 3 | 20.8% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `list_pr_review_comments` | 23 | 0 | 0 | 0% |
| `sync_branch` | 17 | 8 | 0 | 47.1% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `reload_environment` | 13 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 5 | 0 | 50% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,913 | 72.8% |
| `edit` | 1,199 | 14.8% |
| `search` | 458 | 5.6% |
| `open` | 366 | 4.5% |
| `verify` | 184 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 148 | 51.4% |
| `japanese` | 117 | 40.6% |
| `invariant-shape` | 9 | 3.1% |
| `reference-repos` | 4 | 1.4% |
| `vector-design` | 3 | 1% |
| `web-search` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

1,561 sessions.

**Ran to an end without a report:** 405 of 1,521 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,475,755,097 tokens** over 1,644 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,626 of 1,644 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 655,490 | 3,535,337 | 11,128,319 | 35,882,108 | 2,475,755,097 |
| messages per session | 84 | 231 | 343 | 598 | 167,104 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 561 | 35.9% |
| `engineer` | 520 | 33.3% |
| `atomaton` | 404 | 25.9% |
| `architect` | 68 | 4.4% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,481 | 770 | 473 | 2.4% |
| `read` | 19,235 | 203 | 17 | 1.1% |
| `grep` | 9,825 | 204 | 22 | 2.1% |
| `edit` | 5,564 | 137 | 1 | 2.5% |
| `load_skill` | 1,388 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `get_issue_comments` | 1,089 | 3 | 2 | 0.3% |
| `get_check_runs` | 1,088 | 40 | 0 | 3.7% |
| `get_pr` | 1,088 | 6 | 5 | 0.6% |
| `check_merge_readiness` | 1,080 | 11 | 0 | 1% |
| `commit_and_push` | 985 | 66 | 2 | 6.7% |
| `get_issue` | 925 | 1 | 3 | 0.1% |
| `create_pr` | 802 | 146 | 2 | 18.2% |
| `write` | 724 | 10 | 0 | 1.4% |
| `get_branch` | 625 | 5 | 0 | 0.8% |
| `list` | 609 | 4 | 0 | 0.7% |
| `glob` | 576 | 1 | 1 | 0.2% |
| `get_pr_diff` | 570 | 1 | 0 | 0.2% |
| `request_close_issue` | 524 | 4 | 0 | 0.8% |
| `merge_pr` | 472 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `search_code` | 377 | 0 | 2 | 0% |
| `search_issues` | 355 | 1 | 0 | 0.3% |
| `create_sub_issue` | 252 | 8 | 2 | 3.2% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 248 | 20 | 0 | 8.1% |
| `launch_sub_agent` | 154 | 5 | 0 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `merge_base_into_branch` | 119 | 14 | 3 | 11.8% |
| `delegate` | 114 | 3 | 0 | 2.6% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `delegate_readonly_large` | 69 | 0 | 0 | 0% |
| `get_job_log` | 66 | 4 | 1 | 6.1% |
| `get_workflow_run` | 63 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `delegate_large` | 57 | 3 | 0 | 5.3% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 48 | 19 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 13 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,895 | 72.7% |
| `edit` | 3,471 | 11% |
| `search` | 2,694 | 8.6% |
| `open` | 1,327 | 4.2% |
| `verify` | 1,094 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 733 | 52.8% |
| `japanese` | 582 | 41.9% |
| `invariant-shape` | 19 | 1.4% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,863 sessions.

**Ran to an end without a report:** 460 of 1,810 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,587,377,194 tokens** over 2,036 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,016 of 2,036 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 773,806 | 4,068,104 | 13,477,611 | 73,718,100 | 3,587,377,194 |
| messages per session | 92 | 246 | 408 | 731 | 218,663 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 685 | 36.8% |
| `engineer` | 617 | 33.1% |
| `atomaton` | 484 | 26% |
| `architect` | 69 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,757 | 938 | 594 | 2.4% |
| `read` | 25,397 | 235 | 17 | 0.9% |
| `grep` | 14,610 | 316 | 42 | 2.2% |
| `edit` | 7,724 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,472 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,444 | 3 | 12 | 0.2% |
| `get_pr` | 1,438 | 15 | 5 | 1% |
| `get_check_runs` | 1,427 | 53 | 0 | 3.7% |
| `get_issue` | 1,289 | 15 | 8 | 1.2% |
| `check_merge_readiness` | 1,287 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,181 | 75 | 2 | 6.4% |
| `list` | 979 | 9 | 0 | 0.9% |
| `create_pr` | 972 | 201 | 2 | 20.7% |
| `write` | 923 | 12 | 0 | 1.3% |
| `glob` | 895 | 2 | 2 | 0.2% |
| `get_branch` | 830 | 5 | 0 | 0.6% |
| `get_pr_diff` | 709 | 4 | 0 | 0.6% |
| `request_close_issue` | 627 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 537 | 3 | 0 | 0.6% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 429 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 274 | 8 | 2 | 2.9% |
| `update_pr` | 248 | 20 | 0 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 180 | 7 | 0 | 3.9% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 143 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 123 | 14 | 3 | 11.4% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 76 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `get_job_log` | 66 | 4 | 1 | 6.1% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_workflow_run` | 63 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 14 | 0 | 0 | 0% |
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
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,508 | 74.2% |
| `edit` | 4,103 | 10.3% |
| `search` | 3,221 | 8.1% |
| `open` | 1,590 | 4% |
| `verify` | 1,335 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 733 | 43.6% |
| `japanese` | 582 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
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
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,981 sessions.

**Ran to an end without a report:** 460 of 1,810 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 118 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,587,377,194 tokens** over 2,036 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,016 of 2,036 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 773,806 | 4,068,104 | 13,477,611 | 73,718,100 | 3,587,377,194 |
| messages per session | 85 | 242 | 403 | 731 | 219,160 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 701 | 35.4% |
| `reviewer` | 694 | 35% |
| `atomaton` | 508 | 25.6% |
| `architect` | 69 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,757 | 938 | 594 | 2.4% |
| `read` | 25,397 | 235 | 17 | 0.9% |
| `grep` | 14,610 | 316 | 42 | 2.2% |
| `edit` | 7,724 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,472 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,444 | 3 | 12 | 0.2% |
| `get_pr` | 1,438 | 15 | 5 | 1% |
| `get_check_runs` | 1,427 | 53 | 0 | 3.7% |
| `get_issue` | 1,289 | 15 | 8 | 1.2% |
| `check_merge_readiness` | 1,287 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,181 | 75 | 2 | 6.4% |
| `list` | 979 | 9 | 0 | 0.9% |
| `create_pr` | 972 | 201 | 2 | 20.7% |
| `write` | 923 | 12 | 0 | 1.3% |
| `glob` | 895 | 2 | 2 | 0.2% |
| `get_branch` | 830 | 5 | 0 | 0.6% |
| `get_pr_diff` | 709 | 4 | 0 | 0.6% |
| `request_close_issue` | 627 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 537 | 3 | 0 | 0.6% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 429 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 274 | 8 | 2 | 2.9% |
| `update_pr` | 248 | 20 | 0 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 180 | 7 | 0 | 3.9% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 143 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 123 | 14 | 3 | 11.4% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 76 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `get_job_log` | 66 | 4 | 1 | 6.1% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_workflow_run` | 63 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 14 | 0 | 0 | 0% |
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
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,508 | 74.2% |
| `edit` | 4,103 | 10.3% |
| `search` | 3,221 | 8.1% |
| `open` | 1,590 | 4% |
| `verify` | 1,335 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 733 | 43.6% |
| `japanese` | 582 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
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
| `agent-prompt-surface` | 1 | 0.1% |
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

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
