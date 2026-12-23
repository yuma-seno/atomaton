# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,703 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,167 | 3.1% | 91 | 5,108 | 9 | 10.0 |
| Last year | 4,992 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,992 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,794 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

739 sessions.

**Ran to an end without a report:** 162 of 736 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**515,817,447 tokens** over 966 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 944 of 966 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 287,416 | 1,190,057 | 3,909,043 | 9,592,390 | 515,817,447 |
| messages per session | 43 | 121 | 237 | 345 | 42,505 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 244 | 33% |
| `reviewer` | 243 | 32.9% |
| `atomaton` | 187 | 25.3% |
| `architect` | 65 | 8.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,954 | 265 | 114 | 4.5% |
| `read` | 2,885 | 98 | 4 | 3.4% |
| `grep` | 1,936 | 177 | 7 | 9.1% |
| `edit` | 714 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 511 | 24 | 1 | 4.7% |
| `commit_and_push` | 441 | 39 | 1 | 8.8% |
| `create_pr` | 441 | 138 | 2 | 31.3% |
| `load_skill` | 320 | 10 | 2 | 3.1% |
| `get_issue_comments` | 256 | 11 | 1 | 4.3% |
| `get_issue` | 236 | 2 | 0 | 0.8% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 205 | 8 | 2 | 3.9% |
| `merge_base_into_branch` | 189 | 55 | 9 | 29.1% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `delegate` | 177 | 1 | 0 | 0.6% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_issues` | 164 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `get_pr_diff` | 152 | 4 | 0 | 2.6% |
| `search_code` | 148 | 0 | 0 | 0% |
| `write` | 142 | 3 | 0 | 2.1% |
| `fetch` | 140 | 5 | 0 | 3.6% |
| `get_branch` | 138 | 4 | 0 | 2.9% |
| `get_check_runs` | 119 | 9 | 0 | 7.6% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 88 | 3 | 0 | 3.4% |
| `update_pr` | 82 | 2 | 0 | 2.4% |
| `list` | 61 | 2 | 0 | 3.3% |
| `delegate_large` | 58 | 0 | 0 | 0% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `reload_environment` | 24 | 5 | 0 | 20.8% |
| `sync_branch` | 22 | 7 | 0 | 31.8% |
| `get_pr_reviews` | 19 | 1 | 0 | 5.3% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,139 | 69.5% |
| `edit` | 941 | 15.8% |
| `open` | 411 | 6.9% |
| `search` | 321 | 5.4% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 175 | 54.7% |
| `conventions` | 126 | 39.4% |
| `invariant-shape` | 13 | 4.1% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,831 sessions.

**Ran to an end without a report:** 483 of 1,789 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,734,530,521 tokens** over 2,039 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,016 of 2,039 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,148,072 | 9,765,436 | 35,882,108 | 2,734,530,521 |
| messages per session | 78 | 222 | 340 | 598 | 185,666 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 644 | 35.2% |
| `engineer` | 613 | 33.5% |
| `atomaton` | 488 | 26.7% |
| `architect` | 78 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,187 | 883 | 529 | 2.6% |
| `read` | 20,380 | 238 | 19 | 1.2% |
| `grep` | 10,536 | 277 | 26 | 2.6% |
| `edit` | 5,794 | 138 | 1 | 2.4% |
| `load_skill` | 1,565 | 11 | 3 | 0.7% |
| `fetch` | 1,426 | 101 | 1 | 7.1% |
| `check_merge_readiness` | 1,334 | 34 | 1 | 2.5% |
| `get_issue_comments` | 1,258 | 12 | 3 | 1% |
| `get_pr` | 1,190 | 13 | 4 | 1.1% |
| `commit_and_push` | 1,187 | 93 | 2 | 7.8% |
| `get_check_runs` | 1,128 | 46 | 0 | 4.1% |
| `get_issue` | 1,071 | 3 | 2 | 0.3% |
| `create_pr` | 958 | 193 | 3 | 20.1% |
| `write` | 775 | 13 | 0 | 1.7% |
| `get_branch` | 685 | 8 | 0 | 1.2% |
| `get_pr_diff` | 654 | 5 | 0 | 0.8% |
| `list` | 621 | 6 | 0 | 1% |
| `glob` | 598 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_issues` | 430 | 1 | 0 | 0.2% |
| `search_code` | 406 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 273 | 63 | 9 | 23.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `delegate` | 237 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `list_prs` | 145 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `create_root_issue` | 91 | 1 | 0 | 1.1% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `sync_branch` | 61 | 22 | 0 | 36.1% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,860 | 72.7% |
| `edit` | 3,859 | 11.3% |
| `search` | 2,808 | 8.2% |
| `open` | 1,520 | 4.4% |
| `verify` | 1,140 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 51.1% |
| `japanese` | 699 | 44.7% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,150 sessions.

**Ran to an end without a report:** 543 of 2,095 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 85 | 237 | 401 | 731 | 238,832 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 777 | 36.1% |
| `engineer` | 718 | 33.4% |
| `atomaton` | 568 | 26.4% |
| `architect` | 79 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,660 | 1,054 | 651 | 2.5% |
| `read` | 26,837 | 272 | 19 | 1% |
| `grep` | 15,500 | 389 | 46 | 2.5% |
| `edit` | 8,008 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,664 | 20 | 3 | 1.2% |
| `get_issue_comments` | 1,619 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,554 | 34 | 1 | 2.2% |
| `get_pr` | 1,552 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,436 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,393 | 103 | 2 | 7.4% |
| `create_pr` | 1,137 | 250 | 3 | 22% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 926 | 4 | 2 | 0.4% |
| `get_branch` | 898 | 8 | 0 | 0.9% |
| `get_pr_diff` | 796 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 562 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 559 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 278 | 63 | 9 | 22.7% |
| `delegate` | 266 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 125 | 2 | 0 | 1.6% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,612 | 74.1% |
| `edit` | 4,525 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,792 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 42.6% |
| `japanese` | 699 | 37.3% |
| `project/conventions` | 241 | 12.9% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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

2,273 sessions.

**Ran to an end without a report:** 543 of 2,095 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 79 | 234 | 400 | 731 | 239,344 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 807 | 35.5% |
| `reviewer` | 786 | 34.6% |
| `atomaton` | 592 | 26% |
| `architect` | 79 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,660 | 1,054 | 651 | 2.5% |
| `read` | 26,837 | 272 | 19 | 1% |
| `grep` | 15,500 | 389 | 46 | 2.5% |
| `edit` | 8,008 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,664 | 20 | 3 | 1.2% |
| `get_issue_comments` | 1,619 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,554 | 34 | 1 | 2.2% |
| `get_pr` | 1,552 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,436 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,393 | 103 | 2 | 7.4% |
| `create_pr` | 1,137 | 250 | 3 | 22% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 926 | 4 | 2 | 0.4% |
| `get_branch` | 898 | 8 | 0 | 0.9% |
| `get_pr_diff` | 796 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 562 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 559 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 278 | 63 | 9 | 22.7% |
| `delegate` | 266 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 125 | 2 | 0 | 1.6% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,612 | 74.1% |
| `edit` | 4,525 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,792 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 42.6% |
| `japanese` | 699 | 37.3% |
| `project/conventions` | 241 | 12.9% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 11 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Patrol** | (all) | 18 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 6 |
| Atomaton Patrol | `api rate_limit` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| **Atomaton Run Watch** | (all) | 17 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 4 |
| Atomaton Run Watch | `run list` | 4 |
| Atomaton Run Watch | `api graphql` | 2 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton PR Closed** | (all) | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton PR Closed | `pr view` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/926302748da107171f76a67978ad4f3318dedb4d/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/e545d69393d059e127428b1a913920b20f408174...b7d2cbf80722251220481ba99505dd2e025f12b9` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 61 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 03:00 | 74 | 8999 | Atomaton Check: 3048, Atomaton Patrol: 2, Atomaton Validate PR: 1553, Atomaton Run Watch: 254, Atomaton Entry: 2, Atomaton Runner: 3870, Atomaton Manual Comment: 239, Atomaton New Release: 2, Atomaton PR Closed: 26, Atomaton Deploy: 3, Atomaton Deploy Entry: 0 |
| 2026-12-23 04:00 | 8 | 583 | Atomaton Deploy: 3, Atomaton Validate PR: 348, Atomaton Sub-Issue Closed: 13, Atomaton Runner: 196, Atomaton New Release: 2, Atomaton Run Watch: 16, Atomaton Manual Comment: 5 |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 7 | 61 | Atomaton PR Closed: 16, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 5, Atomaton Patrol: 18, Atomaton Run Watch: 17 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51238651552#1** |  |  | 179 | 190 |
| 51238651552 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51238651552 | Atomaton Runner / run | `pr view` | 8 |  |
| 51238651552 | Atomaton Runner / run | `run list` | 5 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51238651552 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/compare/main...9116a06edb20ccf103c9539f990df5413f7458d2` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51238651552 | Atomaton Runner / run | `label create` | 1 |  |
| 51238651552 | Atomaton Runner / run | `pr list` | 1 |  |
| **51238315521#1** |  |  | 179 | 212 |
| 51238315521 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51238315521 | Atomaton Runner / run | `pr view` | 8 |  |
| 51238315521 | Atomaton Runner / run | `run list` | 5 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51238315521 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/commits/6ca58029c6f31858af0c9c7c92d184195f33429b/check-runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/compare/main...adbfb3246e7011bf61385b8f3ac85af1a08ee69f` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51238315521 | Atomaton Runner / run | `label create` | 1 |  |
| 51238315521 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239637706#1** |  |  | 86 | 107 |
| 51239637706 | Atomaton Runner / run | `api graphql` | 50 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51239637706 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239637706 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239194685#1** |  |  | 153 | 150 |
| 51239194685 | Atomaton Runner / run | `api graphql` | 92 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51239194685 | Atomaton Runner / run | `pr view` | 6 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51239194685 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51239194685 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51239194685 | Atomaton Runner / run | `label create` | 1 |  |
| 51239194685 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239418847#1** |  |  | 167 | 160 |
| 51239418847 | Atomaton Runner / run | `api graphql` | 92 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |
| 51239418847 | Atomaton Runner / run | `pr view` | 6 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51239418847 | Atomaton Runner / run | `label create` | 1 |  |
| 51239418847 | Atomaton Runner / run | `pr list` | 1 |  |
| **51243698856#1** |  |  | 3 |  |
| 51243698856 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51243698856 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51243698856 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51242931713#1** |  |  | 196 | 73 |
| 51242931713 | Atomaton Runner / run | `api graphql` | 95 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51242931713 | Atomaton Runner / run | `pr view` | 12 |  |
| 51242931713 | Atomaton Runner / run | `run list` | 12 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 8 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/commits/6ed64674d661e5fa4877a229ea57e8a8697cbcbe/check-runs` | 6 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |
| 51242931713 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/compare/main...6ed64674d661e5fa4877a229ea57e8a8697cbcbe` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51242931713 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51242931713 | Atomaton Runner / run | `label create` | 1 |  |
| 51242931713 | Atomaton Runner / run | `pr list` | 1 |  |
| **51244531846#1** |  |  | 2 |  |
| 51244531846 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51244531846 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51244551450#1** |  |  | 13 |  |
| 51244551450 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2077` | 1 |  |
| 51244551450 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51244551450 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51244551450 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51244551450 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51244551450 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51244551450 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51244551450 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51244551450 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| **51244550135#1** |  |  | 5 |  |
| 51244550135 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51244550135 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51244550135 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51244603500#1** |  |  | 16 | 0 |
| 51244603500 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51244603500 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51244603500 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51244603500 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51244603500 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51267503480#1** |  |  | 0 |  |
| **51276826980#1** |  |  | 0 |  |
| **51281659621#1** |  |  | 1 |  |
| 51281659621 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51281659863#1** |  |  | 9 |  |
| 51281659863 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51281659863 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51281659863 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51281659863 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51281659863 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/926302748da107171f76a67978ad4f3318dedb4d/check-runs` | 1 |  |
| 51281659863 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51281659863 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51281659863 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51281669924#1** |  |  | 7 |  |
| 51281669924 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51281669924 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51281669924 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |  |
| 51281669924 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51281669924 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51281669924 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51281699720#1** |  |  | 4 |  |
| 51281699720 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/e545d69393d059e127428b1a913920b20f408174...b7d2cbf80722251220481ba99505dd2e025f12b9` | 1 |  |
| 51281699720 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51281699720 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51281699720 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51281668420#1** |  |  | 5 |  |
| 51281668420 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51281668420 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51281668420 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51281811423#1** |  |  | 17 | 6 |
| 51281811423 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51281811423 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51281811423 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51281811423 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51281811423 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51281811423 | Atomaton Run Watch / watch | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |  |
| 51281811423 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51281811423 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51281692709#1** |  |  | 18 | 92 |
| 51281692709 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 9 |  |
| 51281692709 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |
| 51281692709 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51281692709 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
