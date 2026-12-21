# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,495 | 0.5% | 35 | 4,391 | 7 | 7.1 |
| Last 30 days | 3,682 | 3.6% | 96 | 5,108 | 10 | 10.0 |
| Last year | 4,465 | 4.2% | 135 | 10,246 | 10 | 11.2 |
| All time | 4,465 | 4.2% | 135 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,276 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

666 sessions.

**Ran to an end without a report:** 141 of 665 sessions whose last run the core recorded as `completed` — 21.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 42 | 143 | 294 | 345 | 41,300 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 34.5% |
| `engineer` | 222 | 33.3% |
| `atomaton` | 147 | 22.1% |
| `architect` | 61 | 9.2% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,818 | 256 | 111 | 3.8% |
| `read` | 3,098 | 94 | 3 | 3% |
| `grep` | 1,819 | 126 | 4 | 6.9% |
| `edit` | 976 | 26 | 1 | 2.7% |
| `create_pr` | 398 | 118 | 3 | 29.6% |
| `check_merge_readiness` | 382 | 3 | 0 | 0.8% |
| `commit_and_push` | 381 | 21 | 2 | 5.5% |
| `load_skill` | 254 | 1 | 2 | 0.4% |
| `request_close_issue` | 231 | 0 | 0 | 0% |
| `get_pr` | 216 | 3 | 3 | 1.4% |
| `write` | 209 | 3 | 0 | 1.4% |
| `get_issue` | 201 | 2 | 1 | 1% |
| `merge_pr` | 192 | 1 | 0 | 0.5% |
| `fetch` | 187 | 8 | 0 | 4.3% |
| `get_issue_comments` | 187 | 3 | 2 | 1.6% |
| `get_check_runs` | 181 | 6 | 0 | 3.3% |
| `get_pr_diff` | 146 | 0 | 0 | 0% |
| `create_sub_issue` | 143 | 5 | 2 | 3.5% |
| `search_code` | 141 | 0 | 0 | 0% |
| `get_branch` | 117 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 105 | 1 | 0 | 1% |
| `glob` | 103 | 1 | 0 | 1% |
| `launch_sub_agent` | 99 | 7 | 1 | 7.1% |
| `update_pr` | 87 | 8 | 0 | 9.2% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `delegate` | 73 | 1 | 0 | 1.4% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `list_workflow_runs` | 69 | 0 | 0 | 0% |
| `list` | 61 | 0 | 0 | 0% |
| `merge_base_into_branch` | 61 | 17 | 3 | 27.9% |
| `delegate_readonly_large` | 55 | 0 | 0 | 0% |
| `get_pr_reviews` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `delegate_large` | 34 | 1 | 0 | 2.9% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `sync_branch` | 20 | 10 | 0 | 50% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `list_pr_review_comments` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,897 | 71.8% |
| `edit` | 1,067 | 15.6% |
| `search` | 381 | 5.6% |
| `open` | 319 | 4.7% |
| `verify` | 154 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 128 | 50.4% |
| `japanese` | 106 | 41.7% |
| `invariant-shape` | 6 | 2.4% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,635 sessions.

**Ran to an end without a report:** 433 of 1,595 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 82 | 229 | 343 | 598 | 170,960 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 590 | 36.1% |
| `engineer` | 548 | 33.5% |
| `atomaton` | 419 | 25.6% |
| `architect` | 70 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,015 | 791 | 478 | 2.5% |
| `read` | 19,472 | 219 | 17 | 1.1% |
| `grep` | 9,963 | 217 | 23 | 2.2% |
| `edit` | 5,671 | 142 | 1 | 2.5% |
| `load_skill` | 1,396 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,128 | 13 | 0 | 1.2% |
| `get_pr` | 1,105 | 7 | 5 | 0.6% |
| `get_check_runs` | 1,098 | 40 | 0 | 3.6% |
| `get_issue_comments` | 1,095 | 4 | 3 | 0.4% |
| `commit_and_push` | 1,039 | 67 | 2 | 6.4% |
| `get_issue` | 939 | 3 | 3 | 0.3% |
| `create_pr` | 853 | 162 | 3 | 19% |
| `write` | 732 | 11 | 0 | 1.5% |
| `get_branch` | 633 | 5 | 0 | 0.8% |
| `list` | 613 | 4 | 0 | 0.7% |
| `get_pr_diff` | 589 | 1 | 0 | 0.2% |
| `glob` | 580 | 1 | 1 | 0.2% |
| `request_close_issue` | 549 | 4 | 0 | 0.7% |
| `merge_pr` | 494 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 386 | 0 | 2 | 0% |
| `search_issues` | 356 | 1 | 0 | 0.3% |
| `create_sub_issue` | 272 | 10 | 2 | 3.7% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 167 | 7 | 1 | 4.2% |
| `merge_base_into_branch` | 133 | 21 | 3 | 15.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 130 | 0 | 4 | 0% |
| `delegate` | 123 | 3 | 0 | 2.4% |
| `search_remote_code` | 115 | 35 | 0 | 30.4% |
| `delegate_readonly` | 92 | 0 | 0 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_readonly_large` | 72 | 0 | 0 | 0% |
| `list_workflow_runs` | 69 | 0 | 0 | 0% |
| `delegate_large` | 61 | 3 | 0 | 4.9% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,287 | 72.7% |
| `edit` | 3,561 | 11.1% |
| `search` | 2,717 | 8.5% |
| `open` | 1,344 | 4.2% |
| `verify` | 1,106 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 738 | 52.9% |
| `japanese` | 585 | 41.9% |
| `invariant-shape` | 19 | 1.4% |
| `web-search` | 16 | 1.1% |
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

1,937 sessions.

**Ran to an end without a report:** 488 of 1,884 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 89 | 244 | 403 | 731 | 222,519 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 714 | 36.9% |
| `engineer` | 645 | 33.3% |
| `atomaton` | 499 | 25.8% |
| `architect` | 71 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,291 | 959 | 599 | 2.4% |
| `read` | 25,634 | 251 | 17 | 1% |
| `grep` | 14,748 | 329 | 43 | 2.2% |
| `edit` | 7,831 | 177 | 1 | 2.3% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,480 | 10 | 2 | 0.7% |
| `get_pr` | 1,455 | 16 | 5 | 1.1% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_check_runs` | 1,437 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,335 | 13 | 0 | 1% |
| `get_issue` | 1,303 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,235 | 76 | 2 | 6.2% |
| `create_pr` | 1,023 | 217 | 3 | 21.2% |
| `list` | 983 | 9 | 0 | 0.9% |
| `write` | 931 | 13 | 0 | 1.4% |
| `glob` | 899 | 2 | 2 | 0.2% |
| `get_branch` | 838 | 5 | 0 | 0.6% |
| `get_pr_diff` | 728 | 4 | 0 | 0.5% |
| `request_close_issue` | 652 | 5 | 0 | 0.8% |
| `merge_pr` | 559 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 438 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 294 | 10 | 2 | 3.4% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 197 | 0 | 4 | 0% |
| `launch_sub_agent` | 193 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_base_into_branch` | 137 | 21 | 3 | 15.3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 79 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 69 | 3 | 0 | 4.3% |
| `list_workflow_runs` | 69 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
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
| `other` | 29,900 | 74.2% |
| `edit` | 4,193 | 10.4% |
| `search` | 3,244 | 8.1% |
| `open` | 1,607 | 4% |
| `verify` | 1,347 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 738 | 43.7% |
| `japanese` | 585 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
| `web-search` | 16 | 0.9% |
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

2,056 sessions.

**Ran to an end without a report:** 488 of 1,884 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 83 | 240 | 402 | 731 | 223,019 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 730 | 35.5% |
| `reviewer` | 723 | 35.2% |
| `atomaton` | 523 | 25.4% |
| `architect` | 71 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,291 | 959 | 599 | 2.4% |
| `read` | 25,634 | 251 | 17 | 1% |
| `grep` | 14,748 | 329 | 43 | 2.2% |
| `edit` | 7,831 | 177 | 1 | 2.3% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,480 | 10 | 2 | 0.7% |
| `get_pr` | 1,455 | 16 | 5 | 1.1% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_check_runs` | 1,437 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,335 | 13 | 0 | 1% |
| `get_issue` | 1,303 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,235 | 76 | 2 | 6.2% |
| `create_pr` | 1,023 | 217 | 3 | 21.2% |
| `list` | 983 | 9 | 0 | 0.9% |
| `write` | 931 | 13 | 0 | 1.4% |
| `glob` | 899 | 2 | 2 | 0.2% |
| `get_branch` | 838 | 5 | 0 | 0.6% |
| `get_pr_diff` | 728 | 4 | 0 | 0.5% |
| `request_close_issue` | 652 | 5 | 0 | 0.8% |
| `merge_pr` | 559 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 438 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 294 | 10 | 2 | 3.4% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 197 | 0 | 4 | 0% |
| `launch_sub_agent` | 193 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_base_into_branch` | 137 | 21 | 3 | 15.3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 79 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 69 | 3 | 0 | 4.3% |
| `list_workflow_runs` | 69 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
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
| `other` | 29,900 | 74.2% |
| `edit` | 4,193 | 10.4% |
| `search` | 3,244 | 8.1% |
| `open` | 1,607 | 4% |
| `verify` | 1,347 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 738 | 43.7% |
| `japanese` | 585 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
| `web-search` | 16 | 0.9% |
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
| 2026-12-21 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-21 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-21 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
