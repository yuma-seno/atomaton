# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,743 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,207 | 3.1% | 91 | 5,108 | 9 | 10.0 |
| Last year | 5,032 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,032 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,834 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

758 sessions.

**Ran to an end without a report:** 169 of 755 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**538,826,509 tokens** over 992 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 970 of 992 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 295,622 | 1,211,457 | 3,909,043 | 9,592,390 | 538,826,509 |
| messages per session | 44 | 124 | 245 | 345 | 44,514 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 253 | 33.4% |
| `reviewer` | 245 | 32.3% |
| `atomaton` | 195 | 25.7% |
| `architect` | 65 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,339 | 285 | 117 | 4.5% |
| `read` | 2,992 | 100 | 4 | 3.3% |
| `grep` | 1,994 | 184 | 7 | 9.2% |
| `edit` | 733 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 532 | 28 | 1 | 5.3% |
| `commit_and_push` | 463 | 49 | 1 | 10.6% |
| `create_pr` | 449 | 137 | 2 | 30.5% |
| `load_skill` | 343 | 11 | 2 | 3.2% |
| `get_issue_comments` | 290 | 12 | 1 | 4.1% |
| `get_issue` | 247 | 3 | 0 | 1.2% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 213 | 10 | 2 | 4.7% |
| `delegate` | 203 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 200 | 62 | 9 | 31% |
| `get_job_log` | 199 | 11 | 1 | 5.5% |
| `list_workflow_runs` | 191 | 9 | 0 | 4.7% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `get_workflow_run` | 174 | 7 | 3 | 4% |
| `search_issues` | 173 | 1 | 0 | 0.6% |
| `get_pr_diff` | 166 | 4 | 0 | 2.4% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `fetch` | 161 | 6 | 0 | 3.7% |
| `write` | 150 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 145 | 7 | 0 | 4.8% |
| `get_check_runs` | 121 | 9 | 0 | 7.4% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 97 | 3 | 0 | 3.1% |
| `update_pr` | 86 | 4 | 0 | 4.7% |
| `delegate_large` | 63 | 0 | 0 | 0% |
| `list` | 62 | 2 | 0 | 3.2% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 23 | 8 | 0 | 34.8% |
| `get_pr_reviews` | 21 | 2 | 0 | 9.5% |
| `search_remote_code` | 14 | 5 | 0 | 35.7% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,381 | 69.1% |
| `edit` | 983 | 15.5% |
| `open` | 474 | 7.5% |
| `search` | 352 | 5.6% |
| `verify` | 149 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 190 | 55.4% |
| `conventions` | 134 | 39.1% |
| `invariant-shape` | 13 | 3.8% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,850 sessions.

**Ran to an end without a report:** 490 of 1,808 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,757,539,583 tokens** over 2,065 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,042 of 2,065 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,131,587 | 9,765,436 | 35,882,108 | 2,757,539,583 |
| messages per session | 78 | 222 | 340 | 598 | 187,675 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 646 | 34.9% |
| `engineer` | 622 | 33.6% |
| `atomaton` | 496 | 26.8% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,572 | 903 | 532 | 2.6% |
| `read` | 20,487 | 240 | 19 | 1.2% |
| `grep` | 10,594 | 284 | 26 | 2.7% |
| `edit` | 5,813 | 140 | 1 | 2.4% |
| `load_skill` | 1,588 | 12 | 3 | 0.8% |
| `fetch` | 1,447 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,355 | 38 | 1 | 2.8% |
| `get_issue_comments` | 1,292 | 13 | 3 | 1% |
| `commit_and_push` | 1,209 | 103 | 2 | 8.5% |
| `get_pr` | 1,198 | 15 | 4 | 1.3% |
| `get_check_runs` | 1,130 | 46 | 0 | 4.1% |
| `get_issue` | 1,082 | 4 | 2 | 0.4% |
| `create_pr` | 966 | 192 | 3 | 19.9% |
| `write` | 783 | 13 | 0 | 1.7% |
| `get_branch` | 692 | 11 | 0 | 1.6% |
| `get_pr_diff` | 668 | 5 | 0 | 0.7% |
| `list` | 622 | 6 | 0 | 1% |
| `glob` | 607 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 517 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 471 | 2 | 0 | 0.4% |
| `search_issues` | 439 | 1 | 0 | 0.2% |
| `search_code` | 407 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 305 | 24 | 0 | 7.9% |
| `merge_base_into_branch` | 284 | 70 | 9 | 24.6% |
| `delegate` | 263 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 199 | 11 | 1 | 5.5% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 191 | 9 | 0 | 4.7% |
| `get_workflow_run` | 174 | 7 | 3 | 4% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 102 | 2 | 0 | 2% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 82 | 0 | 0 | 0% |
| `sync_branch` | 62 | 23 | 0 | 37.1% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `reload_environment` | 30 | 5 | 0 | 16.7% |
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
| `other` | 25,102 | 72.6% |
| `edit` | 3,901 | 11.3% |
| `search` | 2,839 | 8.2% |
| `open` | 1,583 | 4.6% |
| `verify` | 1,147 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 50.8% |
| `japanese` | 714 | 45% |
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

2,169 sessions.

**Ran to an end without a report:** 550 of 2,114 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,891,633,625 tokens** over 2,472 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,447 of 2,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,567,922 | 11,979,849 | 73,718,100 | 3,891,633,625 |
| messages per session | 85 | 237 | 401 | 731 | 240,841 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 779 | 35.9% |
| `engineer` | 727 | 33.5% |
| `atomaton` | 576 | 26.6% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,045 | 1,074 | 654 | 2.5% |
| `read` | 26,944 | 274 | 19 | 1% |
| `grep` | 15,558 | 396 | 46 | 2.5% |
| `edit` | 8,027 | 178 | 1 | 2.2% |
| `fetch` | 2,501 | 200 | 1 | 8% |
| `load_skill` | 1,687 | 21 | 3 | 1.2% |
| `get_issue_comments` | 1,653 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,575 | 38 | 1 | 2.4% |
| `get_pr` | 1,560 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,484 | 59 | 0 | 4% |
| `get_issue` | 1,447 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,415 | 113 | 2 | 8% |
| `create_pr` | 1,145 | 249 | 3 | 21.7% |
| `list` | 1,012 | 11 | 0 | 1.1% |
| `write` | 986 | 15 | 0 | 1.5% |
| `glob` | 935 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 810 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 571 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 561 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 305 | 24 | 0 | 7.9% |
| `delegate` | 292 | 3 | 0 | 1% |
| `merge_base_into_branch` | 289 | 70 | 9 | 24.2% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 199 | 11 | 1 | 5.5% |
| `list_workflow_runs` | 191 | 9 | 0 | 4.7% |
| `get_workflow_run` | 174 | 7 | 3 | 4% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 136 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 89 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 57 | 2 | 0 | 3.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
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
| `other` | 31,854 | 74% |
| `edit` | 4,567 | 10.6% |
| `search` | 3,375 | 7.8% |
| `open` | 1,855 | 4.3% |
| `verify` | 1,394 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 42.5% |
| `japanese` | 714 | 37.6% |
| `project/conventions` | 241 | 12.7% |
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

2,292 sessions.

**Ran to an end without a report:** 550 of 2,114 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,891,633,625 tokens** over 2,472 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,447 of 2,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,567,922 | 11,979,849 | 73,718,100 | 3,891,633,625 |
| messages per session | 79 | 234 | 400 | 731 | 241,353 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 816 | 35.6% |
| `reviewer` | 788 | 34.4% |
| `atomaton` | 600 | 26.2% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,045 | 1,074 | 654 | 2.5% |
| `read` | 26,944 | 274 | 19 | 1% |
| `grep` | 15,558 | 396 | 46 | 2.5% |
| `edit` | 8,027 | 178 | 1 | 2.2% |
| `fetch` | 2,501 | 200 | 1 | 8% |
| `load_skill` | 1,687 | 21 | 3 | 1.2% |
| `get_issue_comments` | 1,653 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,575 | 38 | 1 | 2.4% |
| `get_pr` | 1,560 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,484 | 59 | 0 | 4% |
| `get_issue` | 1,447 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,415 | 113 | 2 | 8% |
| `create_pr` | 1,145 | 249 | 3 | 21.7% |
| `list` | 1,012 | 11 | 0 | 1.1% |
| `write` | 986 | 15 | 0 | 1.5% |
| `glob` | 935 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 810 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 571 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 561 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 305 | 24 | 0 | 7.9% |
| `delegate` | 292 | 3 | 0 | 1% |
| `merge_base_into_branch` | 289 | 70 | 9 | 24.2% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 199 | 11 | 1 | 5.5% |
| `list_workflow_runs` | 191 | 9 | 0 | 4.7% |
| `get_workflow_run` | 174 | 7 | 3 | 4% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 136 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 89 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 57 | 2 | 0 | 3.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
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
| `other` | 31,854 | 74% |
| `edit` | 4,567 | 10.6% |
| `search` | 3,375 | 7.8% |
| `open` | 1,855 | 4.3% |
| `verify` | 1,394 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 807 | 42.5% |
| `japanese` | 714 | 37.6% |
| `project/conventions` | 241 | 12.7% |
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
| **Atomaton Runner** | (all) | 3075 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 566 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 554 |
| Atomaton Runner | `api graphql` | 531 |
| Atomaton Runner | `run list` | 314 |
| Atomaton Runner | `pr view` | 215 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 108 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 87 |
| Atomaton Runner | `api rate_limit` | 76 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 51 |
| Atomaton Runner | `label create` | 51 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 50 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 40 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 39 |
| Atomaton Runner | `pr list` | 35 |
| Atomaton Runner | `api repos/:repo/collaborators` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 32 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 25 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 25 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Runner | `workflow run` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 15 |
| Atomaton Runner | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...255b95a0f1291fb0277bbda9e14ce38379b75996` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...62a27777119de4184fd4e18bd2eeb380905f6045` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...07fd4947dda44ebdd00ea98a018b5106f37a338a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e18093f84569a96ac473b3a89d97d4a07c73aca5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f3631e89f80b4173322ce466744887ff293c62ab` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 2 |
| Atomaton Runner | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2080` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2160` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2161` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| **Atomaton Check** | (all) | 3049 |
| Atomaton Check | `run list` | 1098 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 801 |
| Atomaton Check | `api graphql` | 243 |
| Atomaton Check | `issue list` | 189 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 162 |
| Atomaton Check | `api repos/:repo/issues/:n` | 162 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 72 |
| Atomaton Check | `pr list` | 72 |
| Atomaton Check | `api repos/:repo/collaborators` | 63 |
| Atomaton Check | `issue create` | 63 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 18 |
| Atomaton Check | `workflow run` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 9 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Check | `issue close` | 9 |
| Atomaton Check | `issue comment` | 9 |
| Atomaton Check | `api repos/:repo/releases/latest` | 7 |
| **Atomaton Validate PR** | (all) | 1228 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 864 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 89 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 63 |
| Atomaton Validate PR | `pr view` | 55 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api graphql` | 27 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `workflow run` | 19 |
| Atomaton Validate PR | `release download` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...bb5646f72a65f5419bb522bb36dbf0f1e77a7e14` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...d5adc09b6a319701a8c4feb144de6c7b3936ff61` | 1 |
| **Atomaton Manual Comment** | (all) | 614 |
| Atomaton Manual Comment | `run list` | 127 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 110 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 101 |
| Atomaton Manual Comment | `api graphql` | 88 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 74 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 30 |
| Atomaton Manual Comment | `api rate_limit` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Manual Comment | `workflow run` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2078` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| **Atomaton Run Watch** | (all) | 520 |
| Atomaton Run Watch | `run list` | 124 |
| Atomaton Run Watch | `api graphql` | 110 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 97 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Run Watch | `api rate_limit` | 60 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Run Watch | `label create` | 9 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Run Watch | `pr view` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 302 |
| Atomaton Sub-Issue Closed | `api graphql` | 71 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 70 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 15 |
| Atomaton Sub-Issue Closed | `issue comment` | 11 |
| Atomaton Sub-Issue Closed | `pr list` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2066` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2136` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2137` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2138` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2160` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2161` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2170` | 1 |
| **Atomaton Patrol** | (all) | 152 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 136 |
| Atomaton Patrol | `api rate_limit` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |

Total: 8943 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 04:00 | 8 | 583 | Atomaton Deploy: 3, Atomaton Validate PR: 348, Atomaton Sub-Issue Closed: 13, Atomaton Runner: 196, Atomaton New Release: 2, Atomaton Run Watch: 16, Atomaton Manual Comment: 5 |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 22 | 2281 | Atomaton Validate PR: 641, Atomaton Check: 1016, Atomaton Runner: 544, Atomaton Patrol: 80 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51291075783#1** |  |  | 5 |  |
| 51291075783 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51291075783 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51291075783 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |  |
| 51291075783 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51291103520#1** |  |  | 24 |  |
| 51291103520 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2066` | 1 |  |
| 51291103520 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51291103520 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51291103520 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 5 |  |
| 51291103520 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51291103520 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51291103520 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51291103520 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51291103520 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51291103520 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 1 |  |
| **51291096717#1** |  |  | 5 |  |
| 51291096717 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51291096717 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51291096717 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2068` | 1 |  |
| 51291096717 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51291734686#1** |  |  | 4 | 0 |
| 51291734686 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51291734686 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51291734686 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51291087431#1** |  |  | 5 |  |
| 51291087431 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51291087431 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51291087431 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |  |
| 51291087431 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51292932840#1** |  |  | 0 |  |
| **51288219689#1** |  |  | 69 | 648 |
| 51288219689 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51288219689 | Atomaton Runner / run | `run list` | 8 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51288219689 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51288219689 | Atomaton Runner / run | `label create` | 2 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51288219689 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |  |
| 51288219689 | Atomaton Runner / run | `pr list` | 1 |  |
| **51293276131#1** |  |  | 0 |  |
| **51293404259#1** |  |  | 0 |  |
| **51285295409#1** |  |  | 69 | 1306 |
| 51285295409 | Atomaton Runner / run | `api graphql` | 18 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51285295409 | Atomaton Runner / run | `run list` | 8 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51285295409 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51285295409 | Atomaton Runner / run | `label create` | 2 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |  |
| 51285295409 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51285295409 | Atomaton Runner / run | `pr list` | 1 |  |
| **51293751164#1** |  |  | 0 |  |
| **51292863403#1** |  |  | 113 | 176 |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51292863403 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51292863403 | Atomaton Runner / run | `run list` | 12 |  |
| 51292863403 | Atomaton Runner / run | `pr view` | 11 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 5 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51292863403 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/compare/main...e18093f84569a96ac473b3a89d97d4a07c73aca5` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51292863403 | Atomaton Runner / run | `label create` | 2 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51292863403 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51292863403 | Atomaton Runner / run | `pr list` | 1 |  |
| 51292863403 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51293823517#1** |  |  | 0 |  |
| **51287931936#1** |  |  | 67 | 1051 |
| 51287931936 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51287931936 | Atomaton Runner / run | `run list` | 8 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51287931936 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51287931936 | Atomaton Runner / run | `label create` | 2 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51287931936 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 1 |  |
| 51287931936 | Atomaton Runner / run | `pr list` | 1 |  |
| **51294059107#1** |  |  | 2 |  |
| 51294059107 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 1 |  |
| 51294059107 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51294203081#1** |  |  | 0 |  |
| **51294367700#1** |  |  | 0 |  |
| **51293360243#1** |  |  | 115 | 171 |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51293360243 | Atomaton Runner / run | `api graphql` | 15 |  |
| 51293360243 | Atomaton Runner / run | `run list` | 12 |  |
| 51293360243 | Atomaton Runner / run | `pr view` | 11 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 5 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51293360243 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51293360243 | Atomaton Runner / run | `label create` | 2 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51293360243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51293360243 | Atomaton Runner / run | `pr list` | 1 |  |
| 51293360243 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51292861352#1** |  |  | 111 | 250 |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51292861352 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51292861352 | Atomaton Runner / run | `run list` | 12 |  |
| 51292861352 | Atomaton Runner / run | `pr view` | 11 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 5 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51292861352 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/compare/main...20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51292861352 | Atomaton Runner / run | `label create` | 2 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51292861352 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51292861352 | Atomaton Runner / run | `pr list` | 1 |  |
| 51292861352 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51294433400#1** |  |  | 80 | -1613 |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 74 |  |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51294433400 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51294433400 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
