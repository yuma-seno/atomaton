# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,589 | 0.8% | 34 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,025 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,830 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,830 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,633 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

686 sessions.

**Ran to an end without a report:** 152 of 683 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 41 | 116 | 237 | 345 | 37,055 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 33.2% |
| `engineer` | 225 | 32.8% |
| `atomaton` | 170 | 24.8% |
| `architect` | 62 | 9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,364 | 237 | 100 | 4.4% |
| `read` | 2,297 | 88 | 5 | 3.8% |
| `grep` | 1,579 | 150 | 6 | 9.5% |
| `edit` | 704 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 439 | 11 | 1 | 2.5% |
| `create_pr` | 412 | 125 | 3 | 30.3% |
| `commit_and_push` | 386 | 24 | 2 | 6.2% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `load_skill` | 221 | 6 | 3 | 2.7% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_pr` | 181 | 7 | 2 | 3.9% |
| `get_issue` | 178 | 2 | 0 | 1.1% |
| `get_issue_comments` | 169 | 7 | 2 | 4.1% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `write` | 152 | 3 | 0 | 2% |
| `merge_base_into_branch` | 149 | 40 | 9 | 26.8% |
| `search_code` | 141 | 0 | 0 | 0% |
| `fetch` | 128 | 4 | 0 | 3.1% |
| `get_pr_diff` | 126 | 1 | 0 | 0.8% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `search_issues` | 119 | 1 | 0 | 0.8% |
| `get_branch` | 116 | 3 | 0 | 2.6% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `launch_sub_agent` | 103 | 12 | 1 | 11.7% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate` | 101 | 1 | 0 | 1% |
| `get_check_runs` | 100 | 3 | 0 | 3% |
| `glob` | 77 | 2 | 0 | 2.6% |
| `update_pr` | 68 | 3 | 0 | 4.4% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 55 | 0 | 0 | 0% |
| `list` | 49 | 1 | 0 | 2% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,727 | 69.5% |
| `edit` | 850 | 15.8% |
| `open` | 350 | 6.5% |
| `search` | 303 | 5.6% |
| `verify` | 134 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 103 | 46.6% |
| `japanese` | 102 | 46.2% |
| `invariant-shape` | 8 | 3.6% |
| `reference-repos` | 3 | 1.4% |
| `web-search` | 2 | 0.9% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |
| `vector-design` | 1 | 0.5% |

## Last 30 days

1,766 sessions.

**Ran to an end without a report:** 474 of 1,724 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 78 | 223 | 340 | 598 | 179,414 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 625 | 35.4% |
| `engineer` | 592 | 33.5% |
| `atomaton` | 468 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,403 | 845 | 509 | 2.5% |
| `read` | 19,815 | 225 | 19 | 1.1% |
| `grep` | 10,196 | 249 | 25 | 2.4% |
| `edit` | 5,779 | 141 | 1 | 2.4% |
| `load_skill` | 1,463 | 6 | 3 | 0.4% |
| `fetch` | 1,407 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,259 | 21 | 1 | 1.7% |
| `get_pr` | 1,162 | 12 | 4 | 1% |
| `get_issue_comments` | 1,161 | 8 | 3 | 0.7% |
| `commit_and_push` | 1,128 | 77 | 2 | 6.8% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `get_issue` | 1,009 | 3 | 2 | 0.3% |
| `create_pr` | 924 | 180 | 3 | 19.5% |
| `write` | 760 | 13 | 0 | 1.7% |
| `get_branch` | 662 | 7 | 0 | 1.1% |
| `get_pr_diff` | 624 | 2 | 0 | 0.3% |
| `list` | 610 | 5 | 0 | 0.8% |
| `request_close_issue` | 589 | 6 | 0 | 1% |
| `glob` | 585 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 397 | 0 | 2 | 0% |
| `search_issues` | 383 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 231 | 45 | 9 | 19.5% |
| `launch_sub_agent` | 189 | 14 | 1 | 7.4% |
| `delegate` | 156 | 3 | 0 | 1.9% |
| `list_prs` | 138 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 84 | 3 | 0 | 3.6% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 1 | 0 | 1.4% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 20 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,297 | 72.7% |
| `edit` | 3,754 | 11.2% |
| `search` | 2,768 | 8.3% |
| `open` | 1,451 | 4.3% |
| `verify` | 1,133 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 52.6% |
| `japanese` | 624 | 42.7% |
| `invariant-shape` | 23 | 1.6% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 10 | 0.7% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,077 sessions.

**Ran to an end without a report:** 530 of 2,022 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 85 | 239 | 402 | 731 | 231,983 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 754 | 36.3% |
| `engineer` | 693 | 33.4% |
| `atomaton` | 548 | 26.4% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,813 | 1,016 | 631 | 2.4% |
| `read` | 26,175 | 259 | 19 | 1% |
| `grep` | 15,105 | 361 | 45 | 2.4% |
| `edit` | 7,974 | 176 | 1 | 2.2% |
| `fetch` | 2,461 | 198 | 1 | 8% |
| `load_skill` | 1,554 | 15 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,519 | 8 | 13 | 0.5% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,472 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,374 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,328 | 87 | 2 | 6.6% |
| `create_pr` | 1,098 | 236 | 3 | 21.5% |
| `list` | 997 | 10 | 0 | 1% |
| `write` | 960 | 15 | 0 | 1.6% |
| `glob` | 909 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 764 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 515 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 215 | 16 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 205 | 0 | 4 | 0% |
| `delegate` | 185 | 3 | 0 | 1.6% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `create_root_issue` | 103 | 2 | 0 | 1.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 21 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,005 | 74.2% |
| `edit` | 4,410 | 10.5% |
| `search` | 3,301 | 7.9% |
| `open` | 1,719 | 4.1% |
| `verify` | 1,378 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 43.6% |
| `japanese` | 624 | 35.4% |
| `project/conventions` | 241 | 13.7% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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

2,198 sessions.

**Ran to an end without a report:** 530 of 2,022 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 121 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 79 | 235 | 401 | 731 | 232,489 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 780 | 35.5% |
| `reviewer` | 763 | 34.7% |
| `atomaton` | 572 | 26% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,813 | 1,016 | 631 | 2.4% |
| `read` | 26,175 | 259 | 19 | 1% |
| `grep` | 15,105 | 361 | 45 | 2.4% |
| `edit` | 7,974 | 176 | 1 | 2.2% |
| `fetch` | 2,461 | 198 | 1 | 8% |
| `load_skill` | 1,554 | 15 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,519 | 8 | 13 | 0.5% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,472 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,374 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,328 | 87 | 2 | 6.6% |
| `create_pr` | 1,098 | 236 | 3 | 21.5% |
| `list` | 997 | 10 | 0 | 1% |
| `write` | 960 | 15 | 0 | 1.6% |
| `glob` | 909 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 764 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 515 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 215 | 16 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 205 | 0 | 4 | 0% |
| `delegate` | 185 | 3 | 0 | 1.6% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 123 | 7 | 1 | 5.7% |
| `get_workflow_run` | 115 | 1 | 3 | 0.9% |
| `create_root_issue` | 103 | 2 | 0 | 1.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 21 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,005 | 74.2% |
| `edit` | 4,410 | 10.5% |
| `search` | 3,301 | 7.9% |
| `open` | 1,719 | 4.1% |
| `verify` | 1,378 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 769 | 43.6% |
| `japanese` | 624 | 35.4% |
| `project/conventions` | 241 | 13.7% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-22 | `github` | 1 | 1 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 1 | 1 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
- `screenshot`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2773 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 1953 |
| Atomaton Runner | `api graphql` | 441 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 75 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 74 |
| Atomaton Runner | `run list` | 64 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 25 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/commits/981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 5 |
| Atomaton Runner | `pr list` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/collaborators` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2078` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Entry** | (all) | 2259 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 1543 |
| Atomaton Entry | `api graphql` | 421 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 85 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 77 |
| Atomaton Entry | `run list` | 44 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 20 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Entry | `api rate_limit` | 8 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Entry | `label create` | 8 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Entry | `api repos/:repo/collaborators` | 4 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 4 |
| Atomaton Entry | `pr list` | 4 |
| Atomaton Entry | `workflow run` | 3 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2077` | 1 |
| **Atomaton Check** | (all) | 2034 |
| Atomaton Check | `run list` | 732 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 534 |
| Atomaton Check | `api graphql` | 162 |
| Atomaton Check | `issue list` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 108 |
| Atomaton Check | `api repos/:repo/issues/:n` | 108 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 48 |
| Atomaton Check | `pr list` | 48 |
| Atomaton Check | `api repos/:repo/collaborators` | 42 |
| Atomaton Check | `issue create` | 42 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 6 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Check | `api repos/:repo/releases/latest` | 6 |
| Atomaton Check | `issue close` | 6 |
| Atomaton Check | `issue comment` | 6 |
| **Atomaton Manual Comment** | (all) | 1403 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 818 |
| Atomaton Manual Comment | `api graphql` | 220 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Manual Comment | `run list` | 71 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 59 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 46 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 30 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Manual Comment | `issue comment` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Manual Comment | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Validate PR** | (all) | 1268 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1146 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 31 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api graphql` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `issue comment` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/757e6759f94336b741210d5c38b493368f2843d1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/83d2d861ebcc89bc1ba977a1d864a9b045edeb6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9ef5c88c9964329b08c1320267e073ec3888482b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fa335cf8b2a69fe881d31cdeb177650a30e177f3/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 287 |
| Atomaton Run Watch | `run list` | 66 |
| Atomaton Run Watch | `api graphql` | 50 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 45 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Run Watch | `pr view` | 3 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 64 |
| Atomaton Sub-Issue Closed | `api graphql` | 50 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2086` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2090` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 10099 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 13:00 | 17 | 3653 | Atomaton Validate PR: 181, Atomaton Runner: 2244, Atomaton Check: 673, Atomaton Deploy: 0, Atomaton Patrol: 555 |
| 2026-12-22 14:00 | 64 | 10664 | Atomaton Runner: 5480, Atomaton Validate PR: 830, Atomaton Check: 2375, Atomaton Run Watch: 141, Atomaton Manual Comment: 691, Atomaton Patrol: 6, Atomaton Entry: 1139, Atomaton New Release: 2 |
| 2026-12-22 15:00 | 65 | 11198 | Atomaton Check: 1014, Atomaton Run Watch: 448, Atomaton Entry: 441, Atomaton Manual Comment: 3113, Atomaton Runner: 4915, Atomaton Validate PR: 453, Atomaton Sub-Issue Closed: 146, Atomaton Patrol: 663, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-22 16:00 | 41 | 5076 | Atomaton Run Watch: 117, Atomaton Manual Comment: 75, Atomaton Entry: 1663, Atomaton Check: 1691, Atomaton Runner: 1370, Atomaton Validate PR: 142, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-22 17:00 | 52 | 5361 | Atomaton Sub-Issue Closed: 64, Atomaton Run Watch: 186, Atomaton Manual Comment: 1328, Atomaton Check: 343, Atomaton Validate PR: 1126, Atomaton New Release: 2, Atomaton Entry: 597, Atomaton Runner: 1713, Atomaton Patrol: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51077415765#1** |  |  | 0 |  |
| **51075879111#1** |  |  | 337 |  |
| 51075879111 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51075879111 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51075879111 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51076921301#1** |  |  | 46 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51076921301 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51076921301 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| **51073026232#1** |  |  | 291 | -1568 |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 144 |  |
| 51073026232 | Atomaton Runner / run | `api graphql` | 97 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |
| 51073026232 | Atomaton Runner / run | `run list` | 8 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51073026232 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51073026232 | Atomaton Runner / run | `label create` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2046` | 1 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51073026232 | Atomaton Runner / run | `pr list` | 1 |  |
| **51074484749#1** |  |  | 103 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 79 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51074484749 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e5e42faf590a8b872777e17cb02f39fcf081416/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51070374374#1** |  |  | 336 |  |
| 51070374374 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51070374374 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51070432062#1** |  |  | 95 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 75 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51070432062 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51070432062 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51078256596#1** |  |  | 2 |  |
| 51078256596 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51078256596 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51076866846#1** |  |  | 2 | -2342 |
| 51076866846 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51071455059#1** |  |  | 0 |  |
| **51073898034#1** |  |  | 353 | 589 |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 137 |  |
| 51073898034 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51073898034 | Atomaton Runner / run | `run list` | 12 |  |
| 51073898034 | Atomaton Runner / run | `pr view` | 11 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 5 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51073898034 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/compare/main...8b2b7c439eb82ac2468540924612b64bbd3277fc` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51073898034 | Atomaton Runner / run | `label create` | 2 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51073898034 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51073898034 | Atomaton Runner / run | `pr list` | 1 |  |
| 51073898034 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51069673520#1** |  |  | 337 |  |
| 51069673520 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51069673520 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51069673520 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51069673520 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51069673520 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51069673520 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51065510459#1** |  |  | 293 | 1477 |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 130 |  |
| 51065510459 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51065510459 | Atomaton Runner / run | `run list` | 8 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51065510459 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51065510459 | Atomaton Runner / run | `label create` | 2 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 1 |  |
| 51065510459 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51065510459 | Atomaton Runner / run | `pr list` | 1 |  |
| **51070516493#1** |  |  | 86 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 58 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51070516493 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51070516493 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51070516493 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 1 |  |
| 51070516493 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51070516493 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51073319778#1** |  |  | 353 | 466 |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 137 |  |
| 51073319778 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51073319778 | Atomaton Runner / run | `run list` | 12 |  |
| 51073319778 | Atomaton Runner / run | `pr view` | 11 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 5 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51073319778 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/compare/main...cb95d442d6ea5828af4cb8181ad421147a72bb0a` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51073319778 | Atomaton Runner / run | `label create` | 2 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51073319778 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51073319778 | Atomaton Runner / run | `pr list` | 1 |  |
| 51073319778 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51071476990#1** |  |  | 303 | 819 |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 132 |  |
| 51071476990 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51071476990 | Atomaton Runner / run | `run list` | 8 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51071476990 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51071476990 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51071476990 | Atomaton Runner / run | `label create` | 1 |  |
| 51071476990 | Atomaton Runner / run | `pr list` | 1 |  |
| **51071664260#1** |  |  | 302 | 980 |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 140 |  |
| 51071664260 | Atomaton Runner / run | `api graphql` | 107 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51071664260 | Atomaton Runner / run | `run list` | 8 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51071664260 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51071664260 | Atomaton Runner / run | `label create` | 2 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 1 |  |
| 51071664260 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51071664260 | Atomaton Runner / run | `pr list` | 1 |  |
| **51066316347#1** |  |  | 340 | 648 |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 129 |  |
| 51066316347 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51066316347 | Atomaton Runner / run | `run list` | 14 |  |
| 51066316347 | Atomaton Runner / run | `pr view` | 11 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 4 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51066316347 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/compare/main...cb95d442d6ea5828af4cb8181ad421147a72bb0a` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51066316347 | Atomaton Runner / run | `label create` | 2 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51066316347 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51066316347 | Atomaton Runner / run | `pr list` | 1 |  |
| 51066316347 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51065779708#1** |  |  | 299 | 815 |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 134 |  |
| 51065779708 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51065779708 | Atomaton Runner / run | `run list` | 8 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51065779708 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51065779708 | Atomaton Runner / run | `label create` | 2 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2043` | 1 |  |
| 51065779708 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51065779708 | Atomaton Runner / run | `pr list` | 1 |  |
| **51070284097#1** |  |  | 555 | 229 |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 249 |  |
| 51070284097 | Atomaton Patrol / patrol | `api graphql` | 205 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 37 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |
| 51070284097 | Atomaton Patrol / patrol | `run list` | 7 |  |
| 51070284097 | Atomaton Patrol / patrol | `pr view` | 6 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 4 |  |
| 51070284097 | Atomaton Patrol / patrol | `label create` | 4 |  |
| 51070284097 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 3 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51070284097 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...3cd75a6f5631359c9c320dbc708ff5eefc5d2467` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51070284097 | Atomaton Patrol / patrol | `workflow run` | 1 |  |
