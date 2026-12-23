# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,179 | 2.2% | 44 | 4,724 | 6 | 7.9 |
| Last 30 days | 4,765 | 3.3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,599 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,599 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,368 |
| `failed` | 178 |
| `stopped` | 37 |
| `context_limit` | 16 |

## Last 7 days

826 sessions.

**Ran to an end without a report:** 190 of 815 sessions whose last run the core recorded as `completed` — 23.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**715,740,602 tokens** over 1,213 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,191 of 1,213 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 349,801 | 1,299,763 | 3,600,761 | 9,592,390 | 715,740,602 |
| messages per session | 51 | 142 | 279 | 345 | 56,244 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 278 | 33.7% |
| `reviewer` | 278 | 33.7% |
| `atomaton` | 201 | 24.3% |
| `architect` | 69 | 8.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,392 | 327 | 115 | 4.4% |
| `read` | 4,103 | 101 | 3 | 2.5% |
| `grep` | 2,678 | 219 | 7 | 8.2% |
| `check_merge_readiness` | 853 | 43 | 1 | 5% |
| `edit` | 711 | 16 | 0 | 2.3% |
| `get_issue_comments` | 570 | 17 | 1 | 3% |
| `commit_and_push` | 559 | 64 | 1 | 11.4% |
| `load_skill` | 531 | 14 | 1 | 2.6% |
| `create_pr` | 465 | 135 | 2 | 29% |
| `get_issue` | 382 | 4 | 0 | 1% |
| `merge_base_into_branch` | 375 | 68 | 9 | 18.1% |
| `list_workflow_runs` | 358 | 18 | 0 | 5% |
| `get_pr` | 328 | 8 | 1 | 2.4% |
| `get_pr_diff` | 304 | 2 | 0 | 0.7% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `request_close_issue` | 240 | 4 | 0 | 1.7% |
| `get_workflow_run` | 239 | 9 | 3 | 3.8% |
| `delegate` | 236 | 1 | 0 | 0.4% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `get_check_runs` | 182 | 11 | 0 | 6% |
| `fetch` | 170 | 6 | 0 | 3.5% |
| `get_branch` | 168 | 5 | 1 | 3% |
| `search_code` | 151 | 0 | 0 | 0% |
| `write` | 149 | 3 | 0 | 2% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `update_pr` | 136 | 6 | 0 | 4.4% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 83 | 0 | 0 | 0% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `delegate_large` | 74 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 55 | 0 | 0 | 0% |
| `get_pr_reviews` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 23 | 3 | 0 | 13% |
| `list_issues` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,023 | 68% |
| `edit` | 1,211 | 16.4% |
| `open` | 584 | 7.9% |
| `search` | 389 | 5.3% |
| `verify` | 185 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 332 | 62.5% |
| `conventions` | 169 | 31.8% |
| `invariant-shape` | 22 | 4.1% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,967 sessions.

**Ran to an end without a report:** 516 of 1,917 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,968,571,715 tokens** over 2,356 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,332 of 2,356 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 2,922,028 | 9,337,047 | 35,882,108 | 2,968,571,715 |
| messages per session | 81 | 223 | 340 | 598 | 201,823 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 695 | 35.3% |
| `engineer` | 663 | 33.7% |
| `atomaton` | 515 | 26.2% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,959 | 974 | 545 | 2.7% |
| `read` | 21,684 | 246 | 20 | 1.1% |
| `grep` | 11,318 | 325 | 26 | 2.9% |
| `edit` | 5,827 | 140 | 1 | 2.4% |
| `load_skill` | 1,791 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,707 | 53 | 1 | 3.1% |
| `get_issue_comments` | 1,586 | 18 | 3 | 1.1% |
| `fetch` | 1,483 | 102 | 1 | 6.9% |
| `commit_and_push` | 1,336 | 121 | 2 | 9.1% |
| `get_pr` | 1,329 | 14 | 4 | 1.1% |
| `get_issue` | 1,225 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,208 | 50 | 0 | 4.1% |
| `create_pr` | 1,010 | 196 | 3 | 19.4% |
| `get_pr_diff` | 817 | 3 | 0 | 0.4% |
| `write` | 811 | 13 | 0 | 1.6% |
| `get_branch` | 741 | 9 | 1 | 1.2% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 624 | 8 | 0 | 1.3% |
| `search_issues` | 538 | 1 | 0 | 0.2% |
| `merge_pr` | 532 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 496 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 468 | 80 | 9 | 17.1% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 362 | 26 | 0 | 7.2% |
| `list_workflow_runs` | 358 | 18 | 0 | 5% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 299 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_workflow_run` | 239 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 204 | 17 | 1 | 8.3% |
| `list_prs` | 174 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 129 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 108 | 3 | 0 | 2.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 103 | 0 | 0 | 0% |
| `sync_branch` | 67 | 22 | 0 | 32.8% |
| `list_issues` | 46 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,878 | 72% |
| `edit` | 4,193 | 11.7% |
| `search` | 2,932 | 8.2% |
| `open` | 1,757 | 4.9% |
| `verify` | 1,199 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 861 | 48.1% |
| `conventions` | 852 | 47.6% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,290 sessions.

**Ran to an end without a report:** 578 of 2,227 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,103,016,807 tokens** over 2,765 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,739 of 2,765 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,312,794 | 11,546,188 | 73,718,100 | 4,103,016,807 |
| messages per session | 87 | 236 | 400 | 731 | 255,384 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 830 | 36.2% |
| `engineer` | 770 | 33.6% |
| `atomaton` | 595 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,536 | 1,146 | 668 | 2.6% |
| `read` | 28,176 | 280 | 20 | 1% |
| `grep` | 16,299 | 437 | 46 | 2.7% |
| `edit` | 8,060 | 178 | 1 | 2.2% |
| `fetch` | 2,544 | 200 | 1 | 7.9% |
| `get_issue_comments` | 1,948 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,929 | 53 | 1 | 2.7% |
| `load_skill` | 1,892 | 24 | 3 | 1.3% |
| `get_pr` | 1,694 | 23 | 4 | 1.4% |
| `get_issue` | 1,592 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,563 | 63 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `commit_and_push` | 1,544 | 131 | 2 | 8.5% |
| `create_pr` | 1,192 | 254 | 3 | 21.3% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,016 | 15 | 0 | 1.5% |
| `get_pr_diff` | 960 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 954 | 9 | 1 | 0.9% |
| `request_close_issue` | 736 | 9 | 0 | 1.2% |
| `search_issues` | 672 | 1 | 3 | 0.1% |
| `merge_pr` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 588 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 473 | 80 | 9 | 16.9% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 362 | 26 | 0 | 7.2% |
| `list_workflow_runs` | 358 | 18 | 0 | 5% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 328 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 242 | 0 | 4 | 0% |
| `get_workflow_run` | 239 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 164 | 2 | 0 | 1.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 116 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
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
| `other` | 32,725 | 73.5% |
| `edit` | 4,866 | 10.9% |
| `search` | 3,469 | 7.8% |
| `open` | 2,030 | 4.6% |
| `verify` | 1,446 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 861 | 41% |
| `conventions` | 852 | 40.5% |
| `project/conventions` | 241 | 11.5% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,416 sessions.

**Ran to an end without a report:** 578 of 2,227 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 126 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,103,016,807 tokens** over 2,765 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,739 of 2,765 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,312,794 | 11,546,188 | 73,718,100 | 4,103,016,807 |
| messages per session | 82 | 233 | 397 | 731 | 255,913 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 861 | 35.6% |
| `reviewer` | 840 | 34.8% |
| `atomaton` | 619 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,536 | 1,146 | 668 | 2.6% |
| `read` | 28,176 | 280 | 20 | 1% |
| `grep` | 16,299 | 437 | 46 | 2.7% |
| `edit` | 8,060 | 178 | 1 | 2.2% |
| `fetch` | 2,544 | 200 | 1 | 7.9% |
| `get_issue_comments` | 1,948 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,929 | 53 | 1 | 2.7% |
| `load_skill` | 1,892 | 24 | 3 | 1.3% |
| `get_pr` | 1,694 | 23 | 4 | 1.4% |
| `get_issue` | 1,592 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,563 | 63 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `commit_and_push` | 1,544 | 131 | 2 | 8.5% |
| `create_pr` | 1,192 | 254 | 3 | 21.3% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,016 | 15 | 0 | 1.5% |
| `get_pr_diff` | 960 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 954 | 9 | 1 | 0.9% |
| `request_close_issue` | 736 | 9 | 0 | 1.2% |
| `search_issues` | 672 | 1 | 3 | 0.1% |
| `merge_pr` | 603 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 588 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 473 | 80 | 9 | 16.9% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 362 | 26 | 0 | 7.2% |
| `list_workflow_runs` | 358 | 18 | 0 | 5% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 328 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 242 | 0 | 4 | 0% |
| `get_workflow_run` | 239 | 9 | 3 | 3.8% |
| `get_job_log` | 236 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 164 | 2 | 0 | 1.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 116 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 83 | 29 | 0 | 34.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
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
| `other` | 32,725 | 73.5% |
| `edit` | 4,866 | 10.9% |
| `search` | 3,469 | 7.8% |
| `open` | 2,030 | 4.6% |
| `verify` | 1,446 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 861 | 41% |
| `conventions` | 852 | 40.5% |
| `project/conventions` | 241 | 11.5% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 8417 |
| Atomaton Check | `run list` | 3019 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2081 |
| Atomaton Check | `api graphql` | 819 |
| Atomaton Check | `api repos/:repo/issues/:n` | 520 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 440 |
| Atomaton Check | `issue list` | 420 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 177 |
| Atomaton Check | `pr list` | 160 |
| Atomaton Check | `api repos/:repo/collaborators` | 140 |
| Atomaton Check | `issue create` | 140 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 60 |
| Atomaton Check | `workflow run` | 59 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 40 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 40 |
| Atomaton Check | `pr view` | 40 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 21 |
| Atomaton Check | `api rate_limit` | 20 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 20 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 20 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 20 |
| Atomaton Check | `issue close` | 20 |
| Atomaton Check | `issue comment` | 20 |
| Atomaton Check | `release download` | 20 |
| Atomaton Check | `api repos/:repo/commits/004ba367d8b937c65553d94d26228d68a38037a0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/10f913a7e0ff10b29a28325e1cb9f856bd72384b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/59e99459050a40fe88e130842624bb2250c3ee32/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/929bca399563844cd1f9ba380c4cca042d419ff8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f418dd661bcd9d261904a4b896f4cd36b0646a70/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/faed8d9e3f259304990f930f0b2fd00228a668c4/check-runs` | 1 |
| Atomaton Check | `api user` | 1 |
| **Atomaton Runner** | (all) | 5326 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 1143 |
| Atomaton Runner | `api graphql` | 907 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 651 |
| Atomaton Runner | `run list` | 581 |
| Atomaton Runner | `pr view` | 364 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 148 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 143 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 117 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 109 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 89 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 84 |
| Atomaton Runner | `api rate_limit` | 80 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 79 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 55 |
| Atomaton Runner | `label create` | 55 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 50 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 50 |
| Atomaton Runner | `pr list` | 50 |
| Atomaton Runner | `api repos/:repo/collaborators` | 49 |
| Atomaton Runner | `issue view` | 49 |
| Atomaton Runner | `workflow run` | 37 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 21 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 18 |
| Atomaton Runner | `issue comment` | 17 |
| Atomaton Runner | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/004ba367d8b937c65553d94d26228d68a38037a0/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/10f913a7e0ff10b29a28325e1cb9f856bd72384b/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/faed8d9e3f259304990f930f0b2fd00228a668c4/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1898` | 8 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 8 |
| Atomaton Runner | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/e8ee9e2cbf482281cea3a6b13c7cfba543ba7471/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...3498df06d39b1b2855a97a1fa5ff96f64515b75d` | 7 |
| Atomaton Runner | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/59e99459050a40fe88e130842624bb2250c3ee32/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...1266216c99f85afd05c39bde5215c7235442799c` | 6 |
| Atomaton Runner | `api repos/:repo/issues` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 6 |
| Atomaton Runner | `pr edit` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...004ba367d8b937c65553d94d26228d68a38037a0` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...477c50546495ad39337674561fff7e3da93f8658` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...62ad65d242be45629fe6eedb9c35166705d82a17` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 5 |
| Atomaton Runner | `issue close` | 5 |
| Atomaton Runner | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1898...10f913a7e0ff10b29a28325e1cb9f856bd72384b` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...26deea27b4aa5ceb960bb23139ac3c6c7d7a376f` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...09434f76d9f67a8659e141394b3a17195e91da2c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...430c69b1f3133c3e41312165755bc3b785c7ff54` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...faed8d9e3f259304990f930f0b2fd00228a668c4` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2232` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/branches/main` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...3c394836b890f74d317d8f3f38f583d0c928ac62` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...59e99459050a40fe88e130842624bb2250c3ee32` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...9a5bcf990ff808ae4f84d16e8ea615bd927cd81e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...d1276cfe7dcaca33c9efc897cf31b8919a42dfc2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...e8ee9e2cbf482281cea3a6b13c7cfba543ba7471` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...05b59edf1e9ef60d060e75557d1514cc99305cc2` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9096b033d745e6b74f9627e57bfcc61e39be442b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2233` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-update.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2163` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5e876ca/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/73d522ccb09ad6233ec7099944504f51b48e2bee/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/9a5bcf9/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-1911/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2163/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/bb02afd9e811ea506450c3706f4ebeaeb293ab18/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2239` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2232` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2233` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 1616 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 398 |
| Atomaton Patrol | `api graphql` | 374 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 258 |
| Atomaton Patrol | `run list` | 134 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 119 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 117 |
| Atomaton Patrol | `pr view` | 44 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 17 |
| Atomaton Patrol | `label create` | 17 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 11 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Patrol | `workflow run` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `api repos/:repo/commits/59e99459050a40fe88e130842624bb2250c3ee32/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/10f913a7e0ff10b29a28325e1cb9f856bd72384b/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `issue comment` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e8ee9e2cbf482281cea3a6b13c7cfba543ba7471/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/faed8d9e3f259304990f930f0b2fd00228a668c4/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/004ba367d8b937c65553d94d26228d68a38037a0/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...9a5bcf990ff808ae4f84d16e8ea615bd927cd81e` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1898` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Validate PR** | (all) | 1084 |
| Atomaton Validate PR | `pr view` | 159 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 133 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 100 |
| Atomaton Validate PR | `run list` | 92 |
| Atomaton Validate PR | `api graphql` | 69 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 54 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 42 |
| Atomaton Validate PR | `release download` | 41 |
| Atomaton Validate PR | `workflow run` | 38 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 35 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 26 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 26 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 21 |
| Atomaton Validate PR | `workflow view` | 21 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/59e99459050a40fe88e130842624bb2250c3ee32/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...9a5bcf990ff808ae4f84d16e8ea615bd927cd81e` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/004ba367d8b937c65553d94d26228d68a38037a0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...09434f76d9f67a8659e141394b3a17195e91da2c` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...1266216c99f85afd05c39bde5215c7235442799c` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...477c50546495ad39337674561fff7e3da93f8658` | 6 |
| Atomaton Validate PR | `issue comment` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/f418dd661bcd9d261904a4b896f4cd36b0646a70/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...3c394836b890f74d317d8f3f38f583d0c928ac62` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/26deea27b4aa5ceb960bb23139ac3c6c7d7a376f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/74b6418431b16c92f67b53d23b4dcab520d655e3...e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b445f314dc5945413d3137ab0741c6c8518d052f...26deea27b4aa5ceb960bb23139ac3c6c7d7a376f` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...33b94320188a3c92dabbc3e2864f4312b97ad802` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...430c69b1f3133c3e41312165755bc3b785c7ff54` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...d1276cfe7dcaca33c9efc897cf31b8919a42dfc2` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...3498df06d39b1b2855a97a1fa5ff96f64515b75d` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Validate PR | `label create` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...f418dd661bcd9d261904a4b896f4cd36b0646a70` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/10f913a7e0ff10b29a28325e1cb9f856bd72384b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9096b033d745e6b74f9627e57bfcc61e39be442b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/929bca399563844cd1f9ba380c4cca042d419ff8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bb02afd9e811ea506450c3706f4ebeaeb293ab18/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/faed8d9e3f259304990f930f0b2fd00228a668c4/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/8fa23911a4e5b0be4083d3223a129046a1313332...10f913a7e0ff10b29a28325e1cb9f856bd72384b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/dd4106d100598c96c91fb2f921b5ec17b8487fda...59e99459050a40fe88e130842624bb2250c3ee32` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f418dd661bcd9d261904a4b896f4cd36b0646a70/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/46a9a0e2cc841de89073c20b2c575d851aac549a...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...f418dd661bcd9d261904a4b896f4cd36b0646a70` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1898` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 534 |
| Atomaton Manual Comment | `api graphql` | 128 |
| Atomaton Manual Comment | `run list` | 95 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 58 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 37 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 15 |
| Atomaton Manual Comment | `pr view` | 15 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 14 |
| Atomaton Manual Comment | `workflow run` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Manual Comment | `issue view` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `pr list` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 4 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/commits/f418dd661bcd9d261904a4b896f4cd36b0646a70/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/compare/main...f418dd661bcd9d261904a4b896f4cd36b0646a70` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton PR Closed** | (all) | 189 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 52 |
| Atomaton PR Closed | `api graphql` | 39 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 37 |
| Atomaton PR Closed | `pr view` | 21 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton PR Closed | `workflow run` | 8 |
| Atomaton PR Closed | `api repos/:repo/commits/02320c79f466a1bcf8a8feeea2d31f1693644aef/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/1266216c99f85afd05c39bde5215c7235442799c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/59e99459050a40fe88e130842624bb2250c3ee32/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d1276cfe7dcaca33c9efc897cf31b8919a42dfc2/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/f418dd661bcd9d261904a4b896f4cd36b0646a70/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 43 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 20 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Deploy | `api repos/:repo/compare/main...b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0524aeba26403b85c66cda0631f91be8c812052d...73d522ccb09ad6233ec7099944504f51b48e2bee` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/0c2e15cb95393721c1c04484d3aceb387565f079...47e83d40ec2cc59309efcfe411e0fdee11c0af35` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/454f9397ba13bc8e09f46139fe146f6e61b69a72...0c2e15cb95393721c1c04484d3aceb387565f079` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/46303529a1a1917a9c166e9b10fa5efea5780f1a...b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/47e83d40ec2cc59309efcfe411e0fdee11c0af35...0524aeba26403b85c66cda0631f91be8c812052d` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/73d522ccb09ad6233ec7099944504f51b48e2bee...46303529a1a1917a9c166e9b10fa5efea5780f1a` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/78fda8eac74db838e940b1a1b8b491f871d283e9...454f9397ba13bc8e09f46139fe146f6e61b69a72` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4...f7cfbb8535cf348e93ae52f41feeb049cf2cfd35` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/fa44a5833c9ff18e6ebbb0a3568e5986b7f7cd38...3492d55e51759f2fff16287432a51bd6e932b24c` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 26 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2239` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Deploy Entry** | (all) | 9 |
| Atomaton Deploy Entry | `workflow run` | 9 |

Total: 17244 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 18:00 | 128 | 9024 | 0 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | 0 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17204 | 721 | Atomaton Validate PR: 1073, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 32 | 2390 | 244 | Atomaton Validate PR: 117, Atomaton PR Closed: 26, Atomaton Manual Comment: 23, Atomaton Check: 809, Atomaton Deploy: 13, Atomaton Runner: 1240, Atomaton Deploy Entry: 2, Atomaton Patrol: 160 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51459115890#1** |  |  | 1 | 0 |  |  |
| 51459115890 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51458213523#1** |  |  | 148 | 28 | 234 | 149 |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51458213523 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51458213523 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/commits/09434f76d9f67a8659e141394b3a17195e91da2c/check-runs` | 7 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/compare/main...09434f76d9f67a8659e141394b3a17195e91da2c` | 4 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51458213523 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51458213523 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51459206807#1** |  |  | 4 | 0 |  |  |
| 51459206807 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/b59354045abe4ed6bfc7abdbd1c59d993ad1c3f4...f7cfbb8535cf348e93ae52f41feeb049cf2cfd35` | 1 |  |  |  |
| 51459206807 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51459206807 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51459206807 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51459101590#1** |  |  | 8 | 1 |  |  |
| 51459101590 | Atomaton Validate PR / validate | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 2 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51459101590 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51459246583#1** |  |  | 9 | 1 |  |  |
| 51459246583 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51459246583 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51459246583 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51459246583 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51459246583 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51457975479#1** |  |  | 122 | 28 | 314 | 197 |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51457975479 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51457975479 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 4 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/compare/main...05b59edf1e9ef60d060e75557d1514cc99305cc2` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51457975479 | Atomaton Runner / run | `api repos/:repo/commits/3498df06d39b1b2855a97a1fa5ff96f64515b75d/check-runs` | 1 |  |  |  |
| 51457975479 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51459325238#1** |  |  | 8 | 1 |  |  |
| 51459325238 | Atomaton Validate PR / validate | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 2 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51459325238 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51459401459#1** |  |  | 7 | 1 |  |  |
| 51459401459 | Atomaton Validate PR / validate | `api repos/:repo/commits/05b59edf1e9ef60d060e75557d1514cc99305cc2/check-runs` | 2 |  |  |  |
| 51459401459 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51459401459 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51459401459 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51459401459 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51459401459 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51459524513#1** |  |  | 0 | 0 |  |  |
| **51456385338#1** |  |  | 115 | 18 | 583 | 357 |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 43 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51456385338 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2210` | 2 |  |  |  |
| 51456385338 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51456385338 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51456385338 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51456385338 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51456385338 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51459410343#1** |  |  | 8 | 1 |  |  |
| 51459410343 | Atomaton Validate PR / validate | `api repos/:repo/commits/a96fe9389dbd048fcfce7f1b01f47de3efc5b475/check-runs` | 2 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51459410343 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51459761009#1** |  |  | 0 | 0 |  |  |
| **51458742954#1** |  |  | 106 | 13 | 231 | 125 |
| 51458742954 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51458742954 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51458742954 | Atomaton Runner / run | `issue view` | 4 |  |  |  |
| 51458742954 | Atomaton Runner / run | `pr view` | 3 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-update.yml/runs` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/commits/5e876ca/check-runs` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2163/check-runs` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/commits/f7cfbb8535cf348e93ae52f41feeb049cf2cfd35/check-runs` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51458742954 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| **51459867247#1** |  |  | 0 | 0 |  |  |
| **51458906646#1** |  |  | 134 | 27 | 221 | 125 |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api graphql` | 23 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51458906646 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51458906646 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/commits/e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9/check-runs` | 6 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 6 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...e6b8f2e877eb7e3ce25117ceed0d9fcdd4b2efc9` | 3 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51458906646 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51459203804#1** |  |  | 133 | 28 | 159 | 105 |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51459203804 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51459203804 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 6 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/compare/main...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 3 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51459203804 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51457488936#1** |  |  | 159 | 30 | 501 | 326 |
| 51457488936 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51457488936 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51457488936 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/commits/430c69b1f3133c3e41312165755bc3b785c7ff54/check-runs` | 7 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51457488936 | Atomaton Runner / run | `issue view` | 5 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/compare/main...430c69b1f3133c3e41312165755bc3b785c7ff54` | 4 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51457488936 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51457488936 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51457488936 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51460362010#1** |  |  | 14 | 1 |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51460362010 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51460266824#1** |  |  | 160 | 0 | 199 | 35 |
| 51460266824 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |  |  |
| 51460266824 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 6 |  |  |  |
| 51460266824 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51460266824 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 2 |  |  |  |
| **51460859341#1** |  |  | 6 | 0 |  |  |
| 51460859341 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51460859341 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/477c50546495ad39337674561fff7e3da93f8658/check-runs` | 1 |  |  |  |
| 51460859341 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51460859341 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51460859341 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
