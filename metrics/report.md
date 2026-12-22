# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,635 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,071 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,876 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,876 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,679 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

713 sessions.

**Ran to an end without a report:** 159 of 710 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 43 | 117 | 237 | 345 | 39,696 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 238 | 33.4% |
| `engineer` | 236 | 33.1% |
| `atomaton` | 176 | 24.7% |
| `architect` | 62 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,774 | 255 | 108 | 4.4% |
| `read` | 2,596 | 91 | 6 | 3.5% |
| `grep` | 1,739 | 160 | 8 | 9.2% |
| `edit` | 729 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 462 | 10 | 2 | 2.2% |
| `create_pr` | 430 | 130 | 3 | 30.2% |
| `commit_and_push` | 413 | 28 | 2 | 6.8% |
| `load_skill` | 262 | 6 | 3 | 2.3% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_issue_comments` | 195 | 7 | 2 | 3.6% |
| `get_issue` | 192 | 2 | 0 | 1% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `get_pr` | 188 | 7 | 2 | 3.7% |
| `write` | 159 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 156 | 44 | 10 | 28.2% |
| `search_code` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 137 | 4 | 0 | 2.9% |
| `fetch` | 135 | 4 | 0 | 3% |
| `delegate` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `search_issues` | 127 | 1 | 0 | 0.8% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `get_branch` | 119 | 3 | 0 | 2.5% |
| `list_workflow_runs` | 116 | 1 | 0 | 0.9% |
| `get_check_runs` | 105 | 3 | 0 | 2.9% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `glob` | 85 | 3 | 0 | 3.5% |
| `update_pr` | 71 | 3 | 0 | 4.2% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 21 | 1 | 0 | 4.8% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 12 | 1 | 0 | 8.3% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,029 | 69.8% |
| `edit` | 899 | 15.6% |
| `open` | 384 | 6.7% |
| `search` | 324 | 5.6% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 129 | 49.2% |
| `conventions` | 116 | 44.3% |
| `invariant-shape` | 9 | 3.4% |
| `reference-repos` | 3 | 1.1% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,793 sessions.

**Ran to an end without a report:** 481 of 1,751 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 77 | 223 | 342 | 598 | 182,055 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 635 | 35.4% |
| `engineer` | 603 | 33.6% |
| `atomaton` | 474 | 26.4% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,813 | 863 | 517 | 2.6% |
| `read` | 20,114 | 228 | 20 | 1.1% |
| `grep` | 10,356 | 259 | 27 | 2.5% |
| `edit` | 5,804 | 141 | 1 | 2.4% |
| `load_skill` | 1,504 | 6 | 3 | 0.4% |
| `fetch` | 1,414 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,282 | 20 | 2 | 1.6% |
| `get_issue_comments` | 1,187 | 8 | 3 | 0.7% |
| `get_pr` | 1,169 | 12 | 4 | 1% |
| `commit_and_push` | 1,155 | 81 | 2 | 7% |
| `get_check_runs` | 1,111 | 40 | 0 | 3.6% |
| `get_issue` | 1,023 | 3 | 2 | 0.3% |
| `create_pr` | 942 | 185 | 3 | 19.6% |
| `write` | 767 | 13 | 0 | 1.7% |
| `get_branch` | 665 | 7 | 0 | 1.1% |
| `get_pr_diff` | 635 | 5 | 0 | 0.8% |
| `list` | 613 | 6 | 0 | 1% |
| `glob` | 593 | 3 | 1 | 0.5% |
| `request_close_issue` | 590 | 6 | 0 | 1% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 467 | 1 | 0 | 0.2% |
| `search_code` | 398 | 0 | 2 | 0% |
| `search_issues` | 391 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 286 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `merge_base_into_branch` | 238 | 49 | 10 | 20.6% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `delegate` | 188 | 3 | 0 | 1.6% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `list_workflow_runs` | 116 | 1 | 0 | 0.9% |
| `delegate_readonly` | 98 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 76 | 1 | 0 | 1.3% |
| `delegate_readonly_large` | 76 | 0 | 0 | 0% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 36 | 2 | 0 | 5.6% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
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
| `other` | 24,599 | 72.8% |
| `edit` | 3,803 | 11.2% |
| `search` | 2,789 | 8.2% |
| `open` | 1,485 | 4.4% |
| `verify` | 1,137 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 52% |
| `japanese` | 651 | 43.3% |
| `invariant-shape` | 24 | 1.6% |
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

2,104 sessions.

**Ran to an end without a report:** 537 of 2,049 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 85 | 238 | 401 | 731 | 234,624 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 764 | 36.3% |
| `engineer` | 704 | 33.5% |
| `atomaton` | 554 | 26.3% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,223 | 1,034 | 639 | 2.4% |
| `read` | 26,474 | 262 | 20 | 1% |
| `grep` | 15,265 | 371 | 47 | 2.4% |
| `edit` | 7,999 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,595 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,545 | 8 | 13 | 0.5% |
| `get_pr` | 1,525 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,495 | 20 | 2 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,388 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 917 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 775 | 8 | 0 | 1% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 552 | 1 | 0 | 0.2% |
| `search_issues` | 523 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 286 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 242 | 49 | 10 | 20.2% |
| `delegate` | 217 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `delegate_readonly` | 127 | 0 | 0 | 0% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 116 | 1 | 0 | 0.9% |
| `create_root_issue` | 110 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 83 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 24 | 1 | 0 | 4.2% |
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
| `other` | 31,307 | 74.1% |
| `edit` | 4,459 | 10.6% |
| `search` | 3,322 | 7.9% |
| `open` | 1,753 | 4.2% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 43.3% |
| `japanese` | 651 | 36.1% |
| `project/conventions` | 241 | 13.4% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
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

2,226 sessions.

**Ran to an end without a report:** 537 of 2,049 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 79 | 234 | 400 | 731 | 235,133 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 792 | 35.6% |
| `reviewer` | 773 | 34.7% |
| `atomaton` | 578 | 26% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,223 | 1,034 | 639 | 2.4% |
| `read` | 26,474 | 262 | 20 | 1% |
| `grep` | 15,265 | 371 | 47 | 2.4% |
| `edit` | 7,999 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,595 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,545 | 8 | 13 | 0.5% |
| `get_pr` | 1,525 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,495 | 20 | 2 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,388 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 917 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 775 | 8 | 0 | 1% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 552 | 1 | 0 | 0.2% |
| `search_issues` | 523 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 286 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 242 | 49 | 10 | 20.2% |
| `delegate` | 217 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 132 | 7 | 1 | 5.3% |
| `delegate_readonly` | 127 | 0 | 0 | 0% |
| `get_workflow_run` | 123 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 116 | 1 | 0 | 0.9% |
| `create_root_issue` | 110 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 83 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 24 | 1 | 0 | 4.2% |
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
| `other` | 31,307 | 74.1% |
| `edit` | 4,459 | 10.6% |
| `search` | 3,322 | 7.9% |
| `open` | 1,753 | 4.2% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 43.3% |
| `japanese` | 651 | 36.1% |
| `project/conventions` | 241 | 13.4% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 5 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 7894 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 5826 |
| Atomaton Runner | `api graphql` | 1100 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 179 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 178 |
| Atomaton Runner | `run list` | 149 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 67 |
| Atomaton Runner | `pr view` | 65 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 38 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 29 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 22 |
| Atomaton Runner | `label create` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 12 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...42e40f4ed350ea6d77342fcce266ebfc682d3bdf` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5fcb51d5b4fe682cc88d8945bed746377af36721` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Check** | (all) | 2710 |
| Atomaton Check | `run list` | 976 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 710 |
| Atomaton Check | `api graphql` | 216 |
| Atomaton Check | `issue list` | 168 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 144 |
| Atomaton Check | `api repos/:repo/issues/:n` | 144 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 64 |
| Atomaton Check | `pr list` | 64 |
| Atomaton Check | `api repos/:repo/collaborators` | 56 |
| Atomaton Check | `issue create` | 56 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 16 |
| Atomaton Check | `workflow run` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 8 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Check | `api repos/:repo/releases/latest` | 8 |
| Atomaton Check | `issue close` | 8 |
| Atomaton Check | `issue comment` | 8 |
| **Atomaton Entry** | (all) | 697 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 524 |
| Atomaton Entry | `api graphql` | 101 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 591 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 429 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 29 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api graphql` | 11 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/b7fa4cb4f6bdb2b3fc3ba375567f7a82cbf0d7ae/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/940f8b2c7c3595375226196f93c3c7bb92935cc7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Manual Comment** | (all) | 301 |
| Atomaton Manual Comment | `api graphql` | 122 |
| Atomaton Manual Comment | `run list` | 53 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 196 |
| Atomaton Run Watch | `run list` | 77 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 28 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Run Watch | `api graphql` | 24 |
| Atomaton Run Watch | `api rate_limit` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 69 |
| Atomaton Sub-Issue Closed | `api graphql` | 50 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b7fa4cb4f6bdb2b3fc3ba375567f7a82cbf0d7ae/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...8248e8f57aa0205e055bafb0da32388ade623e4c` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...8248e8f57aa0205e055bafb0da32388ade623e4c` | 1 |
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 12480 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 16:00 | 41 | 5076 | Atomaton Run Watch: 117, Atomaton Manual Comment: 75, Atomaton Entry: 1663, Atomaton Check: 1691, Atomaton Runner: 1370, Atomaton Validate PR: 142, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-22 17:00 | 88 | 11736 | Atomaton Runner: 6732, Atomaton Run Watch: 222, Atomaton Entry: 1258, Atomaton Validate PR: 1140, Atomaton Manual Comment: 1921, Atomaton Patrol: 6, Atomaton Check: 343, Atomaton Sub-Issue Closed: 112, Atomaton New Release: 2 |
| 2026-12-22 18:00 | 70 | 10996 | Atomaton Check: 1693, Atomaton Sub-Issue Closed: 195, Atomaton Manual Comment: 699, Atomaton Run Watch: 264, Atomaton PR Closed: 5, Atomaton Runner: 6963, Atomaton Validate PR: 507, Atomaton Entry: 657, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 19:00 | 43 | 10596 | Atomaton Deploy: 3, Atomaton Check: 2715, Atomaton Runner: 6015, Atomaton Validate PR: 1081, Atomaton Manual Comment: 728, Atomaton Run Watch: 38, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2 |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 36 | 6731 | Atomaton PR Closed: 9, Atomaton Runner: 5009, Atomaton Deploy: 6, Atomaton Validate PR: 279, Atomaton Check: 1016, Atomaton Sub-Issue Closed: 69, Atomaton Manual Comment: 242, Atomaton Deploy Entry: 1, Atomaton Run Watch: 96, Atomaton Patrol: 2, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51099882168#1** |  |  | 3 |  |
| 51099882168 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51099882168 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51102336477#1** |  |  | 1 |  |
| 51102336477 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51097118734#1** |  |  | 154 | 1397 |
| 51097118734 | Atomaton Runner / run | `api graphql` | 100 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51097118734 | Atomaton Runner / run | `run list` | 12 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51097118734 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51097118734 | Atomaton Runner / run | `label create` | 2 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 1 |  |
| 51097118734 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51097118734 | Atomaton Runner / run | `pr list` | 1 |  |
| **51094490935#1** |  |  | 151 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 124 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 4 |  |
| 51094490935 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51094490935 | Atomaton Validate PR / validate | `api graphql` | 2 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51094490935 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |  |
| 51094490935 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51094490935 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| **51103889422#1** |  |  | 9 | 0 |
| 51103889422 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51103889422 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51103889422 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51103889422 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| 51103889422 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |
| **51097694511#1** |  |  | 7 |  |
| 51097694511 | Atomaton Validate PR / validate | `workflow run` | 3 |  |
| 51097694511 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51097694511 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51097694511 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51097694511 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51097108728#1** |  |  | 513 | 1401 |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 317 |  |
| 51097108728 | Atomaton Runner / run | `api graphql` | 103 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51097108728 | Atomaton Runner / run | `run list` | 12 |  |
| 51097108728 | Atomaton Runner / run | `pr view` | 10 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 4 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1991` | 4 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51097108728 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1991...86de8e883de478a8c3dbe034f11786da4d14789f` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51097108728 | Atomaton Runner / run | `label create` | 2 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51097108728 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51097108728 | Atomaton Runner / run | `pr list` | 1 |  |
| **51101157349#1** |  |  | 21 | 0 |
| 51101157349 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51101157349 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51101157349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51101157349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51101157349 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51101157349 | Atomaton Run Watch / watch | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |
| 51101157349 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51101157349 | Atomaton Run Watch / watch | `issue comment` | 1 |  |
| 51101157349 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51095859341#1** |  |  | 480 | 2510 |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 313 |  |
| 51095859341 | Atomaton Manual Comment / run | `api graphql` | 101 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 17 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51095859341 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51095859341 | Atomaton Manual Comment / run | `workflow run` | 3 |  |
| 51095859341 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51095859341 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |  |
| 51095859341 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51095859341 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51099162260#1** |  |  | 1 |  |
| 51099162260 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51094993373#1** |  |  | 456 | 1518 |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 299 |  |
| 51094993373 | Atomaton Runner / run | `api graphql` | 100 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51094993373 | Atomaton Runner / run | `run list` | 12 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51094993373 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2059` | 1 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51094993373 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51094993373 | Atomaton Runner / run | `label create` | 1 |  |
| 51094993373 | Atomaton Runner / run | `pr list` | 1 |  |
| **51102410673#1** |  |  | 30 | 0 |
| 51102410673 | Atomaton Run Watch / watch | `run list` | 12 |  |
| 51102410673 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51102410673 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51102410673 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51102410673 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51102410673 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51102410673 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51102410673 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51096808290#1** |  |  | 158 | 1550 |
| 51096808290 | Atomaton Manual Comment / run | `api graphql` | 102 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51096808290 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51096808290 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51096808290 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1866` | 1 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51096808290 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51096808290 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51096656518#1** |  |  | 166 | 1856 |
| 51096656518 | Atomaton Runner / run | `api graphql` | 100 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51096656518 | Atomaton Runner / run | `run list` | 12 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51096656518 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |
| 51096656518 | Atomaton Runner / run | `label create` | 2 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |  |
| 51096656518 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51096656518 | Atomaton Runner / run | `pr list` | 1 |  |
| **51096318614#1** |  |  | 474 | 2124 |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 317 |  |
| 51096318614 | Atomaton Manual Comment / run | `api graphql` | 100 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 14 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51096318614 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51096318614 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51096318614 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51096318614 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51082578402#2** |  |  | 483 | 4611 |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 314 |  |
| 51082578402 | Atomaton Manual Comment / run | `api graphql` | 109 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 14 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51082578402 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51082578402 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |
| 51082578402 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51082578402 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51097077078#1** |  |  | 157 | 1448 |
| 51097077078 | Atomaton Runner / run | `api graphql` | 100 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51097077078 | Atomaton Runner / run | `run list` | 12 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51097077078 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51097077078 | Atomaton Runner / run | `label create` | 2 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |  |
| 51097077078 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51097077078 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51097077078 | Atomaton Runner / run | `pr list` | 1 |  |
| **51095019848#1** |  |  | 473 | 1697 |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 307 |  |
| 51095019848 | Atomaton Manual Comment / run | `api graphql` | 101 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 17 |  |
| 51095019848 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51095019848 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51095019848 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |  |
| 51095019848 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51095019848 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51095019848 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| **51099229405#1** |  |  | 25 | 0 |
| 51099229405 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51099229405 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51099229405 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51099229405 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51099229405 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51099229405 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51099229405 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51099229405 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51096449028#1** |  |  | 18 |  |
| 51096449028 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51096449028 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
