# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,634 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,070 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,875 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,875 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,678 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

712 sessions.

**Ran to an end without a report:** 159 of 709 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**476,383,263 tokens** over 923 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 902 of 923 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 273,391 | 1,139,255 | 3,909,043 | 9,592,390 | 476,383,263 |
| messages per session | 43 | 117 | 237 | 345 | 39,652 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 237 | 33.3% |
| `engineer` | 236 | 33.1% |
| `atomaton` | 176 | 24.7% |
| `architect` | 62 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,774 | 255 | 108 | 4.4% |
| `read` | 2,589 | 91 | 6 | 3.5% |
| `grep` | 1,733 | 159 | 8 | 9.2% |
| `edit` | 729 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 461 | 10 | 2 | 2.2% |
| `create_pr` | 430 | 130 | 3 | 30.2% |
| `commit_and_push` | 413 | 28 | 2 | 6.8% |
| `load_skill` | 260 | 6 | 3 | 2.3% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_issue_comments` | 195 | 7 | 2 | 3.6% |
| `get_issue` | 192 | 2 | 0 | 1% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `get_pr` | 188 | 7 | 2 | 3.7% |
| `write` | 159 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 156 | 44 | 10 | 28.2% |
| `search_code` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 136 | 4 | 0 | 2.9% |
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
| `delegate_readonly` | 44 | 0 | 0 | 0% |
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
| `japanese` | 128 | 49.2% |
| `conventions` | 115 | 44.2% |
| `invariant-shape` | 9 | 3.5% |
| `reference-repos` | 3 | 1.2% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,792 sessions.

**Ran to an end without a report:** 481 of 1,750 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,688,352,386 tokens** over 1,980 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,958 of 1,980 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,185,897 | 10,378,153 | 35,882,108 | 2,688,352,386 |
| messages per session | 77 | 223 | 342 | 598 | 182,011 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 634 | 35.4% |
| `engineer` | 603 | 33.6% |
| `atomaton` | 474 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,813 | 863 | 517 | 2.6% |
| `read` | 20,107 | 228 | 20 | 1.1% |
| `grep` | 10,350 | 258 | 27 | 2.5% |
| `edit` | 5,804 | 141 | 1 | 2.4% |
| `load_skill` | 1,502 | 6 | 3 | 0.4% |
| `fetch` | 1,414 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,281 | 20 | 2 | 1.6% |
| `get_issue_comments` | 1,187 | 8 | 3 | 0.7% |
| `get_pr` | 1,169 | 12 | 4 | 1% |
| `commit_and_push` | 1,155 | 81 | 2 | 7% |
| `get_check_runs` | 1,111 | 40 | 0 | 3.6% |
| `get_issue` | 1,023 | 3 | 2 | 0.3% |
| `create_pr` | 942 | 185 | 3 | 19.6% |
| `write` | 767 | 13 | 0 | 1.7% |
| `get_branch` | 665 | 7 | 0 | 1.1% |
| `get_pr_diff` | 634 | 5 | 0 | 0.8% |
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
| `delegate_readonly` | 97 | 0 | 0 | 0% |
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
| `conventions` | 781 | 52% |
| `japanese` | 650 | 43.3% |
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

2,103 sessions.

**Ran to an end without a report:** 537 of 2,048 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,817,195,263 tokens** over 2,379 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,355 of 2,379 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,669,687 | 12,553,063 | 73,718,100 | 3,817,195,263 |
| messages per session | 85 | 238 | 401 | 731 | 234,580 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 763 | 36.3% |
| `engineer` | 704 | 33.5% |
| `atomaton` | 554 | 26.3% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,223 | 1,034 | 639 | 2.4% |
| `read` | 26,467 | 262 | 20 | 1% |
| `grep` | 15,259 | 370 | 47 | 2.4% |
| `edit` | 7,999 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,593 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,545 | 8 | 13 | 0.5% |
| `get_pr` | 1,525 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,494 | 20 | 2 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,388 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 917 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 774 | 8 | 0 | 1% |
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
| `delegate_readonly` | 126 | 0 | 0 | 0% |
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
| `conventions` | 781 | 43.3% |
| `japanese` | 650 | 36.1% |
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

2,225 sessions.

**Ran to an end without a report:** 537 of 2,048 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,817,195,263 tokens** over 2,379 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,355 of 2,379 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,669,687 | 12,553,063 | 73,718,100 | 3,817,195,263 |
| messages per session | 79 | 234 | 400 | 731 | 235,089 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 792 | 35.6% |
| `reviewer` | 772 | 34.7% |
| `atomaton` | 578 | 26% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,223 | 1,034 | 639 | 2.4% |
| `read` | 26,467 | 262 | 20 | 1% |
| `grep` | 15,259 | 370 | 47 | 2.4% |
| `edit` | 7,999 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,593 | 15 | 3 | 0.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,545 | 8 | 13 | 0.5% |
| `get_pr` | 1,525 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,494 | 20 | 2 | 1.3% |
| `get_check_runs` | 1,459 | 53 | 0 | 3.6% |
| `get_issue` | 1,388 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,355 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 967 | 15 | 0 | 1.6% |
| `glob` | 917 | 4 | 2 | 0.4% |
| `get_branch` | 875 | 7 | 0 | 0.8% |
| `get_pr_diff` | 774 | 8 | 0 | 1% |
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
| `delegate_readonly` | 126 | 0 | 0 | 0% |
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
| `conventions` | 781 | 43.3% |
| `japanese` | 650 | 36.1% |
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
| 2026-12-22 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 5 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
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
| **Atomaton Runner** | (all) | 6444 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 4727 |
| Atomaton Runner | `api graphql` | 910 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 150 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 148 |
| Atomaton Runner | `run list` | 126 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 55 |
| Atomaton Runner | `pr view` | 54 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 31 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Runner | `api rate_limit` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 18 |
| Atomaton Runner | `label create` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 10 |
| Atomaton Runner | `pr list` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |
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
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Check** | (all) | 2372 |
| Atomaton Check | `run list` | 854 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 622 |
| Atomaton Check | `api graphql` | 189 |
| Atomaton Check | `issue list` | 147 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 126 |
| Atomaton Check | `api repos/:repo/issues/:n` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 56 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 49 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `workflow run` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `api repos/:repo/releases/latest` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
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
| **Atomaton Validate PR** | (all) | 491 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 347 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 26 |
| Atomaton Validate PR | `pr view` | 15 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `api graphql` | 11 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `workflow run` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/940f8b2c7c3595375226196f93c3c7bb92935cc7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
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
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 10576 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 16:00 | 41 | 5076 | Atomaton Run Watch: 117, Atomaton Manual Comment: 75, Atomaton Entry: 1663, Atomaton Check: 1691, Atomaton Runner: 1370, Atomaton Validate PR: 142, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-22 17:00 | 88 | 11736 | Atomaton Runner: 6732, Atomaton Run Watch: 222, Atomaton Entry: 1258, Atomaton Validate PR: 1140, Atomaton Manual Comment: 1921, Atomaton Patrol: 6, Atomaton Check: 343, Atomaton Sub-Issue Closed: 112, Atomaton New Release: 2 |
| 2026-12-22 18:00 | 70 | 10996 | Atomaton Check: 1693, Atomaton Sub-Issue Closed: 195, Atomaton Manual Comment: 699, Atomaton Run Watch: 264, Atomaton PR Closed: 5, Atomaton Runner: 6963, Atomaton Validate PR: 507, Atomaton Entry: 657, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 19:00 | 43 | 10596 | Atomaton Deploy: 3, Atomaton Check: 2715, Atomaton Runner: 6015, Atomaton Validate PR: 1081, Atomaton Manual Comment: 728, Atomaton Run Watch: 38, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2 |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 28 | 4827 | Atomaton Runner: 3559, Atomaton Check: 678, Atomaton Sub-Issue Closed: 69, Atomaton Validate PR: 179, Atomaton Manual Comment: 242, Atomaton Run Watch: 96, Atomaton Patrol: 2, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51094700222#1** |  |  | 107 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 92 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 3 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51094700222 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/commits/f62fbd1a1e12aeb7b9bb5083fa2acdeac8c7c529/check-runs` | 1 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51094700222 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51094700222 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51094700222 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51094700222 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51094077613#1** |  |  | 23 | 44 |
| 51094077613 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51094077613 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51094077613 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51094077613 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51094077613 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51094077613 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51094077613 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51093931725#1** |  |  | 11 |  |
| 51093931725 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51093931725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51093931725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51093931725 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51093931725 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51098986299#1** |  |  | 22 | 0 |
| 51098986299 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51098986299 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51098986299 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51098986299 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51098986299 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51098986299 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51098986299 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51095122748#1** |  |  | 23 | 10 |
| 51095122748 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51095122748 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51095122748 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51095122748 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51095122748 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51095122748 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51095122748 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51093914832#1** |  |  | 70 |  |
| 51093914832 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 42 |  |
| 51093914832 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1785` | 1 |  |
| 51093914832 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |
| 51093914832 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51093914832 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 3 |  |
| 51093914832 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51093914832 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51093914832 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| 51093914832 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| **51096843748#1** |  |  | 661 | 877 |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 314 |  |
| 51096843748 | Atomaton Patrol / patrol | `api graphql` | 237 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 48 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 21 |  |
| 51096843748 | Atomaton Patrol / patrol | `pr view` | 5 |  |
| 51096843748 | Atomaton Patrol / patrol | `run list` | 5 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51096843748 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 3 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51096843748 | Atomaton Patrol / patrol | `label create` | 3 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 2 |  |
| 51096843748 | Atomaton Patrol / patrol | `workflow run` | 2 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51096843748 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| **51091350397#1** |  |  | 462 | 1189 |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 268 |  |
| 51091350397 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51091350397 | Atomaton Runner / run | `run list` | 15 |  |
| 51091350397 | Atomaton Runner / run | `pr view` | 11 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 4 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 3 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51091350397 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/compare/main...42e40f4ed350ea6d77342fcce266ebfc682d3bdf` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51091350397 | Atomaton Runner / run | `label create` | 2 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/commits/823816fd89a52c361686941ff6a14e6923c3b8e1/check-runs` | 1 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51091350397 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51091350397 | Atomaton Runner / run | `pr list` | 1 |  |
| 51091350397 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51095619130#1** |  |  | 528 | 2086 |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 313 |  |
| 51095619130 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |
| 51095619130 | Atomaton Runner / run | `run list` | 12 |  |
| 51095619130 | Atomaton Runner / run | `pr view` | 11 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 5 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51095619130 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/compare/main...6fad205d11aa0f865101ffd66c06bd13a996c45a` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51095619130 | Atomaton Runner / run | `label create` | 2 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51095619130 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51095619130 | Atomaton Runner / run | `pr list` | 1 |  |
| 51095619130 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51099538868#1** |  |  | 17 | 0 |
| 51099538868 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51099538868 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51099538868 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51099538868 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51099538868 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51099538868 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51099538868 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51099961854#1** |  |  | 16 | 0 |
| 51099961854 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51099961854 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51099961854 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51099961854 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51099961854 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51099383448#1** |  |  | 20 | 0 |
| 51099383448 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51099383448 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |
| 51099383448 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51099383448 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51099383448 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51099383448 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51099383448 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51099152794#1** |  |  | 1 |  |
| 51099152794 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51096697016#1** |  |  | 23 | 48 |
| 51096697016 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51096697016 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51096697016 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51096697016 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51096697016 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51096697016 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51096697016 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51095005316#1** |  |  | 1 |  |
| 51095005316 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |
| **51092786165#1** |  |  | 0 |  |
| **51094015785#1** |  |  | 40 | 68 |
| 51094015785 | Atomaton Run Watch / watch | `api graphql` | 18 |  |
| 51094015785 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 10 |  |
| 51094015785 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51094015785 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51094015785 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51094015785 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51094015785 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51090888502#1** |  |  | 336 |  |
| 51090888502 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51090888502 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51090888502 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51090888502 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51090888502 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51090888502 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51095034238#1** |  |  | 23 | 33 |
| 51095034238 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51095034238 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51095034238 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51095034238 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51095034238 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51095034238 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51095034238 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51093926607#1** |  |  | 5 |  |
| 51093926607 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51093926607 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51093926607 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
