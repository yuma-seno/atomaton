# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,406 | 1.4% | 36 | 4,391 | 7 | 7.2 |
| Last 30 days | 3,521 | 3.7% | 100 | 5,108 | 10 | 10.0 |
| Last year | 4,304 | 4.4% | 144 | 10,246 | 11 | 11.3 |
| All time | 4,304 | 4.4% | 144 | 10,246 | 11 | 11.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,115 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

634 sessions.

**Ran to an end without a report:** 128 of 629 sessions whose last run the core recorded as `completed` — 20.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**554,386,058 tokens** over 745 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 727 of 745 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 286,369 | 2,002,030 | 6,680,539 | 11,424,370 | 554,386,058 |
| messages per session | 44 | 169 | 297 | 523 | 43,319 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 218 | 34.4% |
| `reviewer` | 215 | 33.9% |
| `atomaton` | 134 | 21.1% |
| `architect` | 61 | 9.6% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,882 | 259 | 128 | 3.3% |
| `read` | 3,320 | 80 | 3 | 2.4% |
| `grep` | 1,886 | 117 | 3 | 6.2% |
| `edit` | 1,023 | 23 | 1 | 2.2% |
| `create_pr` | 373 | 105 | 2 | 28.2% |
| `commit_and_push` | 368 | 26 | 2 | 7.1% |
| `check_merge_readiness` | 358 | 2 | 0 | 0.6% |
| `load_skill` | 275 | 1 | 2 | 0.4% |
| `fetch` | 256 | 22 | 0 | 8.6% |
| `write` | 246 | 3 | 0 | 1.2% |
| `get_pr` | 226 | 3 | 3 | 1.3% |
| `request_close_issue` | 217 | 0 | 0 | 0% |
| `get_issue` | 215 | 0 | 1 | 0% |
| `get_issue_comments` | 209 | 2 | 1 | 1% |
| `get_check_runs` | 194 | 6 | 0 | 3.1% |
| `merge_pr` | 180 | 1 | 0 | 0.6% |
| `get_pr_diff` | 145 | 1 | 0 | 0.7% |
| `search_code` | 136 | 1 | 0 | 0.7% |
| `create_sub_issue` | 133 | 3 | 2 | 2.3% |
| `get_branch` | 123 | 1 | 0 | 0.8% |
| `glob` | 116 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 110 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 89 | 5 | 0 | 5.6% |
| `update_pr` | 82 | 8 | 0 | 9.8% |
| `get_job_log` | 68 | 4 | 1 | 5.9% |
| `delegate` | 66 | 1 | 0 | 1.5% |
| `list` | 66 | 0 | 0 | 0% |
| `get_workflow_run` | 65 | 1 | 2 | 1.5% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `get_pr_reviews` | 55 | 1 | 0 | 1.8% |
| `delegate_readonly_large` | 52 | 0 | 0 | 0% |
| `merge_base_into_branch` | 48 | 10 | 3 | 20.8% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 31 | 1 | 0 | 3.2% |
| `list_prs` | 25 | 0 | 0 | 0% |
| `list_pr_review_comments` | 20 | 0 | 0 | 0% |
| `sync_branch` | 17 | 8 | 0 | 47.1% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,698 | 72.3% |
| `edit` | 1,171 | 14.9% |
| `search` | 461 | 5.8% |
| `open` | 366 | 4.6% |
| `verify` | 186 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 141 | 51.3% |
| `japanese` | 112 | 40.7% |
| `invariant-shape` | 8 | 2.9% |
| `reference-repos` | 4 | 1.5% |
| `vector-design` | 3 | 1.1% |
| `web-search` | 3 | 1.1% |
| `environment` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,570 sessions.

**Ran to an end without a report:** 407 of 1,530 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,485,786,952 tokens** over 1,654 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,636 of 1,654 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 654,915 | 3,529,510 | 11,128,319 | 35,882,108 | 2,485,786,952 |
| messages per session | 84 | 231 | 343 | 598 | 167,664 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 566 | 36.1% |
| `engineer` | 524 | 33.4% |
| `atomaton` | 404 | 25.7% |
| `architect` | 68 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,600 | 772 | 473 | 2.4% |
| `read` | 19,269 | 204 | 17 | 1.1% |
| `grep` | 9,840 | 205 | 22 | 2.1% |
| `edit` | 5,576 | 137 | 1 | 2.5% |
| `load_skill` | 1,389 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `get_issue_comments` | 1,089 | 3 | 2 | 0.3% |
| `get_check_runs` | 1,088 | 40 | 0 | 3.7% |
| `get_pr` | 1,088 | 6 | 5 | 0.6% |
| `check_merge_readiness` | 1,084 | 11 | 0 | 1% |
| `commit_and_push` | 992 | 66 | 2 | 6.7% |
| `get_issue` | 927 | 1 | 3 | 0.1% |
| `create_pr` | 809 | 149 | 2 | 18.4% |
| `write` | 727 | 11 | 0 | 1.5% |
| `get_branch` | 625 | 5 | 0 | 0.8% |
| `list` | 611 | 4 | 0 | 0.7% |
| `glob` | 578 | 1 | 1 | 0.2% |
| `get_pr_diff` | 570 | 1 | 0 | 0.2% |
| `request_close_issue` | 527 | 4 | 0 | 0.8% |
| `merge_pr` | 475 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `search_code` | 377 | 1 | 2 | 0.3% |
| `search_issues` | 355 | 1 | 0 | 0.3% |
| `create_sub_issue` | 252 | 8 | 2 | 3.2% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 250 | 20 | 0 | 8% |
| `launch_sub_agent` | 155 | 5 | 0 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `merge_base_into_branch` | 119 | 14 | 3 | 11.8% |
| `delegate` | 115 | 3 | 0 | 2.6% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `delegate_readonly_large` | 69 | 0 | 0 | 0% |
| `get_job_log` | 68 | 4 | 1 | 5.9% |
| `get_workflow_run` | 65 | 1 | 2 | 1.5% |
| `list_workflow_runs` | 62 | 0 | 0 | 0% |
| `delegate_large` | 58 | 3 | 0 | 5.2% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 48 | 19 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,983 | 72.7% |
| `edit` | 3,489 | 11% |
| `search` | 2,700 | 8.5% |
| `open` | 1,332 | 4.2% |
| `verify` | 1,096 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 734 | 52.8% |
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

1,872 sessions.

**Ran to an end without a report:** 462 of 1,819 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,597,409,049 tokens** over 2,046 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,026 of 2,046 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,671 | 4,047,714 | 13,477,611 | 73,718,100 | 3,597,409,049 |
| messages per session | 92 | 245 | 408 | 731 | 219,223 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 690 | 36.9% |
| `engineer` | 621 | 33.2% |
| `atomaton` | 484 | 25.9% |
| `architect` | 69 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,876 | 940 | 594 | 2.4% |
| `read` | 25,431 | 236 | 17 | 0.9% |
| `grep` | 14,625 | 317 | 42 | 2.2% |
| `edit` | 7,736 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,473 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,444 | 3 | 12 | 0.2% |
| `get_pr` | 1,438 | 15 | 5 | 1% |
| `get_check_runs` | 1,427 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,291 | 11 | 0 | 0.9% |
| `get_issue` | 1,291 | 15 | 8 | 1.2% |
| `commit_and_push` | 1,188 | 75 | 2 | 6.3% |
| `list` | 981 | 9 | 0 | 0.9% |
| `create_pr` | 979 | 204 | 2 | 20.8% |
| `write` | 926 | 13 | 0 | 1.4% |
| `glob` | 897 | 2 | 2 | 0.2% |
| `get_branch` | 830 | 5 | 0 | 0.6% |
| `get_pr_diff` | 709 | 4 | 0 | 0.6% |
| `request_close_issue` | 630 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 540 | 3 | 0 | 0.6% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 429 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 274 | 8 | 2 | 2.9% |
| `update_pr` | 250 | 20 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 181 | 7 | 0 | 3.9% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 144 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 123 | 14 | 3 | 11.4% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 76 | 0 | 3 | 0% |
| `get_job_log` | 68 | 4 | 1 | 5.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 66 | 3 | 0 | 4.5% |
| `get_workflow_run` | 65 | 1 | 2 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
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
| `reload_environment` | 15 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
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
| `other` | 29,596 | 74.2% |
| `edit` | 4,121 | 10.3% |
| `search` | 3,227 | 8.1% |
| `open` | 1,595 | 4% |
| `verify` | 1,337 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 734 | 43.6% |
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

1,991 sessions.

**Ran to an end without a report:** 462 of 1,819 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,597,409,049 tokens** over 2,046 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,026 of 2,046 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,671 | 4,047,714 | 13,477,611 | 73,718,100 | 3,597,409,049 |
| messages per session | 85 | 241 | 403 | 731 | 219,723 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 706 | 35.5% |
| `reviewer` | 699 | 35.1% |
| `atomaton` | 508 | 25.5% |
| `architect` | 69 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,876 | 940 | 594 | 2.4% |
| `read` | 25,431 | 236 | 17 | 0.9% |
| `grep` | 14,625 | 317 | 42 | 2.2% |
| `edit` | 7,736 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,473 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,444 | 3 | 12 | 0.2% |
| `get_pr` | 1,438 | 15 | 5 | 1% |
| `get_check_runs` | 1,427 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,291 | 11 | 0 | 0.9% |
| `get_issue` | 1,291 | 15 | 8 | 1.2% |
| `commit_and_push` | 1,188 | 75 | 2 | 6.3% |
| `list` | 981 | 9 | 0 | 0.9% |
| `create_pr` | 979 | 204 | 2 | 20.8% |
| `write` | 926 | 13 | 0 | 1.4% |
| `glob` | 897 | 2 | 2 | 0.2% |
| `get_branch` | 830 | 5 | 0 | 0.6% |
| `get_pr_diff` | 709 | 4 | 0 | 0.6% |
| `request_close_issue` | 630 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 540 | 3 | 0 | 0.6% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 429 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 274 | 8 | 2 | 2.9% |
| `update_pr` | 250 | 20 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 181 | 7 | 0 | 3.9% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 144 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 123 | 14 | 3 | 11.4% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 76 | 0 | 3 | 0% |
| `get_job_log` | 68 | 4 | 1 | 5.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 66 | 3 | 0 | 4.5% |
| `get_workflow_run` | 65 | 1 | 2 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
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
| `reload_environment` | 15 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 3 | 0 | 0 | 0% |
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
| `other` | 29,596 | 74.2% |
| `edit` | 4,121 | 10.3% |
| `search` | 3,227 | 8.1% |
| `open` | 1,595 | 4% |
| `verify` | 1,337 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 734 | 43.6% |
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
