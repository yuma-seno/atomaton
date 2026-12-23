# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,798 | 0.8% | 37 | 4,724 | 6 | 7.3 |
| Last 30 days | 4,283 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,111 | 3.9% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,111 | 3.9% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,913 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

772 sessions.

**Ran to an end without a report:** 164 of 769 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**573,669,191 tokens** over 1,028 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the 1,005 of 1,028 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 308,292 | 1,264,097 | 3,909,043 | 9,592,390 | 573,669,191 |
| messages per session | 44 | 125 | 247 | 345 | 46,055 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 257 | 33.3% |
| `reviewer` | 253 | 32.8% |
| `atomaton` | 198 | 25.6% |
| `architect` | 64 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,433 | 300 | 114 | 4.7% |
| `read` | 3,098 | 99 | 4 | 3.2% |
| `grep` | 2,078 | 192 | 7 | 9.2% |
| `edit` | 729 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 592 | 34 | 1 | 5.7% |
| `commit_and_push` | 478 | 54 | 1 | 11.3% |
| `create_pr` | 452 | 137 | 2 | 30.3% |
| `load_skill` | 365 | 16 | 2 | 4.4% |
| `get_issue_comments` | 320 | 14 | 1 | 4.4% |
| `get_issue` | 256 | 4 | 0 | 1.6% |
| `merge_base_into_branch` | 240 | 87 | 9 | 36.3% |
| `list_workflow_runs` | 228 | 10 | 0 | 4.4% |
| `request_close_issue` | 227 | 4 | 0 | 1.8% |
| `get_pr` | 225 | 10 | 1 | 4.4% |
| `delegate` | 213 | 1 | 0 | 0.5% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `get_workflow_run` | 188 | 7 | 3 | 3.7% |
| `get_pr_diff` | 185 | 2 | 0 | 1.1% |
| `search_issues` | 184 | 1 | 0 | 0.5% |
| `fetch` | 166 | 6 | 0 | 3.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `get_branch` | 149 | 7 | 0 | 4.7% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_check_runs` | 136 | 10 | 0 | 7.4% |
| `write` | 134 | 3 | 0 | 2.2% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 102 | 3 | 0 | 2.9% |
| `update_pr` | 93 | 6 | 0 | 6.5% |
| `delegate_large` | 69 | 0 | 0 | 0% |
| `list` | 63 | 3 | 0 | 4.8% |
| `create_root_issue` | 61 | 1 | 0 | 1.6% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `get_pr_reviews` | 23 | 1 | 0 | 4.3% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,456 | 69.3% |
| `edit` | 982 | 15.3% |
| `open` | 491 | 7.6% |
| `search` | 349 | 5.4% |
| `verify` | 155 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 211 | 57.8% |
| `conventions` | 137 | 37.5% |
| `invariant-shape` | 12 | 3.3% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,868 sessions.

**Ran to an end without a report:** 488 of 1,826 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,797,668,382 tokens** over 2,108 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,084 of 2,108 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,115,372 | 9,592,390 | 35,882,108 | 2,797,668,382 |
| messages per session | 78 | 223 | 340 | 598 | 189,886 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 654 | 35% |
| `engineer` | 629 | 33.7% |
| `atomaton` | 499 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,829 | 934 | 531 | 2.7% |
| `read` | 20,618 | 240 | 19 | 1.2% |
| `grep` | 10,693 | 294 | 26 | 2.7% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,616 | 17 | 3 | 1.1% |
| `fetch` | 1,458 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,415 | 44 | 1 | 3.1% |
| `get_issue_comments` | 1,327 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,233 | 108 | 2 | 8.8% |
| `get_pr` | 1,215 | 16 | 4 | 1.3% |
| `get_check_runs` | 1,150 | 49 | 0 | 4.3% |
| `get_issue` | 1,093 | 5 | 2 | 0.5% |
| `create_pr` | 973 | 193 | 3 | 19.8% |
| `write` | 787 | 13 | 0 | 1.7% |
| `get_branch` | 700 | 11 | 0 | 1.6% |
| `get_pr_diff` | 687 | 3 | 0 | 0.4% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 612 | 3 | 1 | 0.5% |
| `request_close_issue` | 595 | 8 | 0 | 1.3% |
| `merge_pr` | 520 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 473 | 2 | 0 | 0.4% |
| `search_issues` | 451 | 1 | 0 | 0.2% |
| `search_code` | 409 | 0 | 2 | 0% |
| `merge_base_into_branch` | 325 | 95 | 9 | 29.2% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `delegate` | 275 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `list_workflow_runs` | 228 | 10 | 0 | 4.4% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 188 | 7 | 3 | 3.7% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 108 | 2 | 0 | 1.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_large` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 87 | 0 | 0 | 0% |
| `sync_branch` | 63 | 23 | 0 | 36.5% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,257 | 72.5% |
| `edit` | 3,922 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,627 | 4.7% |
| `verify` | 1,155 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 50.3% |
| `japanese` | 736 | 45.5% |
| `invariant-shape` | 28 | 1.7% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,188 sessions.

**Ran to an end without a report:** 548 of 2,133 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,931,910,847 tokens** over 2,516 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,490 of 2,516 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 658,861 | 3,561,766 | 11,776,383 | 73,718,100 | 3,931,910,847 |
| messages per session | 85 | 237 | 401 | 731 | 243,093 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 788 | 36% |
| `engineer` | 734 | 33.5% |
| `atomaton` | 579 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,302 | 1,105 | 653 | 2.6% |
| `read` | 27,082 | 274 | 19 | 1% |
| `grep` | 15,663 | 406 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,715 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,688 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,636 | 44 | 1 | 2.7% |
| `get_pr` | 1,578 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,504 | 62 | 0 | 4.1% |
| `get_issue` | 1,458 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,439 | 118 | 2 | 8.2% |
| `create_pr` | 1,152 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 913 | 11 | 0 | 1.2% |
| `get_pr_diff` | 830 | 6 | 0 | 0.7% |
| `request_close_issue` | 705 | 9 | 0 | 1.3% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 583 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 330 | 95 | 9 | 28.8% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `list_workflow_runs` | 228 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 188 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 33 | 5 | 0 | 15.2% |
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
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 32,009 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.2% |
| `japanese` | 736 | 38.2% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.8% |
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

2,311 sessions.

**Ran to an end without a report:** 548 of 2,133 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,931,910,847 tokens** over 2,516 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,490 of 2,516 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 658,861 | 3,561,766 | 11,776,383 | 73,718,100 | 3,931,910,847 |
| messages per session | 79 | 234 | 398 | 731 | 243,605 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 823 | 35.6% |
| `reviewer` | 797 | 34.5% |
| `atomaton` | 603 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,302 | 1,105 | 653 | 2.6% |
| `read` | 27,082 | 274 | 19 | 1% |
| `grep` | 15,663 | 406 | 46 | 2.6% |
| `edit` | 8,037 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,715 | 26 | 3 | 1.5% |
| `get_issue_comments` | 1,688 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,636 | 44 | 1 | 2.7% |
| `get_pr` | 1,578 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,504 | 62 | 0 | 4.1% |
| `get_issue` | 1,458 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,439 | 118 | 2 | 8.2% |
| `create_pr` | 1,152 | 250 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 990 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 913 | 11 | 0 | 1.2% |
| `get_pr_diff` | 830 | 6 | 0 | 0.7% |
| `request_close_issue` | 705 | 9 | 0 | 1.3% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 583 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 564 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 330 | 95 | 9 | 28.8% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 315 | 26 | 0 | 8.3% |
| `delegate` | 304 | 3 | 0 | 1% |
| `list_workflow_runs` | 228 | 10 | 0 | 4.4% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `get_job_log` | 212 | 10 | 1 | 4.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 188 | 7 | 3 | 3.7% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 142 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 94 | 0 | 3 | 0% |
| `sync_branch` | 79 | 30 | 0 | 38% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `reload_environment` | 33 | 5 | 0 | 15.2% |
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
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 32,009 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 813 | 42.2% |
| `japanese` | 736 | 38.2% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.8% |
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
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Check** | (all) | 5457 |
| Atomaton Check | `run list` | 1965 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1436 |
| Atomaton Check | `api graphql` | 443 |
| Atomaton Check | `issue list` | 336 |
| Atomaton Check | `api repos/:repo/issues/:n` | 296 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 289 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 128 |
| Atomaton Check | `pr list` | 128 |
| Atomaton Check | `api repos/:repo/collaborators` | 112 |
| Atomaton Check | `issue create` | 112 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 32 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 32 |
| Atomaton Check | `workflow run` | 32 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 16 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Check | `issue close` | 16 |
| Atomaton Check | `issue comment` | 16 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Validate PR** | (all) | 2324 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1850 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 112 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 79 |
| Atomaton Validate PR | `pr view` | 57 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Validate PR | `workflow run` | 23 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `issue comment` | 5 |
| Atomaton Validate PR | `release download` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/1813474e0ff59fa544281cf99677b070b26bd433/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e2053371511915ff27da308feb120219ede5d12e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/48ebe2155ed61bc74ab9913332a96669dce2dc28/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a0e7d2087b270aa8a6258a200556ff1af49b53ce/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ce1827afafb9a54f41783de03e949adfe286fad8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Runner** | (all) | 1440 |
| Atomaton Runner | `api graphql` | 294 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 283 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 237 |
| Atomaton Runner | `run list` | 129 |
| Atomaton Runner | `pr view` | 85 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 51 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 37 |
| Atomaton Runner | `api rate_limit` | 30 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 24 |
| Atomaton Runner | `label create` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 19 |
| Atomaton Runner | `api repos/:repo/collaborators` | 15 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 15 |
| Atomaton Runner | `pr list` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 12 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 11 |
| Atomaton Runner | `workflow run` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f4a3ff291084092c98412080b7278ce4882b2d60/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27469adbb99667c1b924e15cc9f36d188755f4b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4c592431527c9b6780fdda7f5cfbef151f38feb4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a62042d34930f4c3435fbfd41b7ff7561f450fa7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f4a3ff291084092c98412080b7278ce4882b2d60` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 412 |
| Atomaton Manual Comment | `api graphql` | 108 |
| Atomaton Manual Comment | `run list` | 78 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 61 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 53 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `issue comment` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Manual Comment | `api repos/:repo/merges` | 1 |
| **Atomaton Run Watch** | (all) | 384 |
| Atomaton Run Watch | `run list` | 121 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 63 |
| Atomaton Run Watch | `api graphql` | 54 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 49 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 13 |
| Atomaton Run Watch | `label create` | 13 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Run Watch | `pr view` | 7 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 242 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 155 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Sub-Issue Closed** | (all) | 66 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 17 |
| Atomaton Sub-Issue Closed | `api graphql` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2185` | 2 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2181` | 1 |
| **Atomaton PR Closed** | (all) | 60 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 15 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 5 |
| Atomaton PR Closed | `pr view` | 5 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 19 |
| Atomaton Deploy | `run view` | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...764b7dace2187b283a107d72986538330f2ce831` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 10 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 10416 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 54 | 3052 | Atomaton Validate PR: 914, Atomaton Run Watch: 296, Atomaton Manual Comment: 242, Atomaton Sub-Issue Closed: 42, Atomaton PR Closed: 28, Atomaton Deploy: 16, Atomaton Check: 1352, Atomaton Deploy Entry: 1, Atomaton Patrol: 161 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51318999554#1** |  |  | 25 | 17 |
| 51318999554 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51318999554 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51318999554 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51318999554 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51318999554 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51318999554 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51319485408#1** |  |  | 25 | 17 |
| 51319485408 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51319485408 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51319485408 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51319485408 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51319485408 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51319485408 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51319453817#1** |  |  | 18 |  |
| 51319453817 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51319453817 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51319453817 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51319453817 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51319453817 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51318937836#1** |  |  | 17 |  |
| 51318937836 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51318937836 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51318937836 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51318937836 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51318937836 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51318937836 | Atomaton Validate PR / validate | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 1 |  |
| 51318937836 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51318937836 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51319541542#1** |  |  | 17 | 3 |
| 51319541542 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319541542 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51319541542 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51319541542 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319541542 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51319541542 | Atomaton Run Watch / watch | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |  |
| 51319541542 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51319541542 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51319509254#1** |  |  | 26 | 7 |
| 51319509254 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51319509254 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51319509254 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319509254 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51319509254 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319509254 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51319509254 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51319509254 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51319589698#1** |  |  | 16 | 4 |
| 51319589698 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51319589698 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319589698 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51319589698 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319589698 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51319742038#1** |  |  | 13 |  |
| 51319742038 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |
| 51319742038 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |
| 51319742038 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51319742038 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51319742038 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51319742038 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| 51319742038 | Atomaton Manual Comment / parse | `pr list` | 1 |  |
| **51319779795#1** |  |  | 23 | 5 |
| 51319779795 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51319779795 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51319779795 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319779795 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51319779795 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319779795 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51319779795 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51319419816#1** |  |  | 24 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51319419816 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51319419816 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51319419816 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |  |
| 51319419816 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51319419816 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51319987488#1** |  |  | 26 | 5 |
| 51319987488 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51319987488 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51319987488 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51319987488 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51319987488 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51319987488 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51319987488 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51319987488 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51320204550#1** |  |  | 16 |  |
| 51320204550 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51320204550 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51320211268#1** |  |  | 18 |  |
| 51320211268 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51320211268 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51320214781#1** |  |  | 18 |  |
| 51320214781 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51320214781 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51317303137#1** |  |  | 100 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 76 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51317303137 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51317303137 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51317303137 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/commits/a7ca75fdad029491a43c4639d849843ddbbea81e/check-runs` | 1 |  |
| 51317303137 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51317303137 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51320458214#1** |  |  | 25 | 8 |
| 51320458214 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51320458214 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51320458214 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51320458214 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51320458214 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51320458214 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51320562817#1** |  |  | 25 | 11 |
| 51320562817 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51320562817 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51320562817 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51320562817 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51320562817 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51320562817 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51320477073#1** |  |  | 30 | 21 |
| 51320477073 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51320477073 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51320477073 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| 51320477073 | Atomaton Run Watch / watch | `workflow run` | 1 |  |
| **51317933458#1** |  |  | 0 |  |
| **51320398840#1** |  |  | 25 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51320398840 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51320398840 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51320398840 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51320398840 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
